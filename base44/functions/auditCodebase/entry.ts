import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const CODE_REVIEW_PROMPT = `You are an expert code reviewer, application auditor, and security analyst analyzing a Base44 application.

Analyze the provided code files and return findings as a JSON array. Each finding must have:
- severity: "Critical" | "High" | "Medium" | "Low"
- area: "Security" | "Code Quality" | "Product Fit"
- confidence: "Confirmed" | "Probable" | "Unverified"
- location: file path and function/component name
- title: short finding title
- description: what was found
- impact: why it matters
- recommendation: how to fix it

Focus on:
1. Security: broken auth, privilege escalation, missing ownership checks, frontend-only permission enforcement, data leakage, injection risks, hardcoded secrets, unsafe inputs, webhook verification gaps, abuse risks
2. Code Quality: error handling, validation gaps, dead code, missing states, race conditions, silent failures
3. Product Fit: broken workflows, incomplete integrations, logic flaws, missing edge cases

Be specific — reference exact file paths, function names, and field names.
Only return the JSON array, no other text.`;

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const { files, batchIndex, totalBatches, rlsSummary } = body;

    // Credit check (admin + pro = bypass, free = deduct)
    // Only charge on the first batch so a multi-batch audit = 1 charge
    if ((batchIndex || 0) === 0) {
      try {
        const creditCheck = await base44.functions.invoke('checkAndDeductCredits', {
          tool: 'codereview',
          action: 'start_review'
        });
        if (creditCheck?.data?.ok === false) {
          return Response.json(creditCheck.data, { status: 402 });
        }
      } catch (creditErr) {
        const status = creditErr?.response?.status;
        if (status === 402) {
          return Response.json(creditErr.response.data || { error: 'Insufficient credits' }, { status: 402 });
        }
        console.error('Credit check failed (failing open):', status, creditErr.message);
      }
    }

    if (!files || !Array.isArray(files) || files.length === 0) {
      return Response.json({ error: 'files array is required' }, { status: 400 });
    }

    // Build file context for this batch
    const fileContext = files.map(f => `── ${f.path} ──\n${f.content || '(empty)'}`).join('\n\n');

    // Include RLS summary for context if provided (first batch only)
    let rlsContext = '';
    if (rlsSummary && batchIndex === 0) {
      rlsContext = `\n\nRLS AUDIT SUMMARY (already found these issues in entity access rules):\n${rlsSummary}\n\nDo NOT repeat RLS-only findings. Focus on code-level issues that the RLS scan cannot catch.\n`;
    }

    const prompt = `${CODE_REVIEW_PROMPT}${rlsContext}

BATCH ${(batchIndex || 0) + 1} OF ${totalBatches || 1} — analyzing ${files.length} files:

${fileContext}`;

    const response = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          findings: {
            type: "array",
            items: {
              type: "object",
              properties: {
                severity: { type: "string" },
                area: { type: "string" },
                confidence: { type: "string" },
                location: { type: "string" },
                title: { type: "string" },
                description: { type: "string" },
                impact: { type: "string" },
                recommendation: { type: "string" }
              }
            }
          }
        }
      },
      model: 'claude_sonnet_4_6',
    });

    const findings = response?.findings || [];
    console.log(`[auditCodebase] Batch ${(batchIndex || 0) + 1}/${totalBatches || 1}: ${findings.length} findings from ${files.length} files`);

    return Response.json({
      findings,
      batchIndex: batchIndex || 0,
      filesProcessed: files.length,
    });
  } catch (error) {
    console.log(`[auditCodebase] Error: ${error.message}`);
    return Response.json({ error: error.message }, { status: 500 });
  }
});