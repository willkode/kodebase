import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { validation_id, step_type, run_number = 1 } = await req.json();

    if (!validation_id || !step_type) {
      return Response.json({ error: 'validation_id and step_type are required' }, { status: 400 });
    }

    // Get the validation record
    const validations = await base44.entities.IdeaValidation.filter({ 
      id: validation_id, 
      owner_user_id: user.id 
    });
    
    if (validations.length === 0) {
      return Response.json({ error: 'Validation not found' }, { status: 404 });
    }

    const validation = validations[0];

    // Step configuration
    const stepConfig = {
      reality_check: { number: 1, next: 'assumptions_risks' },
      assumptions_risks: { number: 2, next: 'mvp_scope' },
      mvp_scope: { number: 3, next: 'validation_experiments' },
      validation_experiments: { number: 4, next: 'final_verdict' },
      final_verdict: { number: 5, next: null }
    };

    const config = stepConfig[step_type];
    if (!config) {
      return Response.json({ error: 'Invalid step_type' }, { status: 400 });
    }

    // Find or create the step record (idempotent)
    let existingSteps = await base44.entities.ValidationStep.filter({
      validation_id,
      step_type,
      run_number,
      owner_user_id: user.id
    });

    let stepRecord;
    if (existingSteps.length > 0) {
      stepRecord = existingSteps[0];
      await base44.entities.ValidationStep.update(stepRecord.id, { status: 'running' });
    } else {
      stepRecord = await base44.entities.ValidationStep.create({
        owner_user_id: user.id,
        validation_id,
        step_number: config.number,
        step_type,
        status: 'running',
        run_number,
        input_data: {
          idea_title: validation.idea_title,
          idea_text: validation.idea_text,
          target_audience: validation.target_audience,
          problem_statement: validation.problem_statement,
          existing_solutions: validation.existing_solutions,
          depth: validation.depth
        }
      });
    }

    // Update validation status
    await base44.entities.IdeaValidation.update(validation_id, { 
      status: 'validating',
      current_step: config.number
    });

    // Get previous steps data for context
    const previousSteps = await base44.entities.ValidationStep.filter({
      validation_id,
      run_number,
      status: 'completed',
      owner_user_id: user.id
    });

    const previousContext = previousSteps.reduce((acc, step) => {
      acc[step.step_type] = step.output_data;
      return acc;
    }, {});

    // Run the appropriate step
    let output;
    let score;

    try {
      switch (step_type) {
        case 'reality_check':
          ({ output, score } = await runRealityCheck(base44, validation));
          break;
        case 'assumptions_risks':
          ({ output, score } = await runAssumptionsRisks(base44, validation, previousContext));
          break;
        case 'mvp_scope':
          ({ output, score } = await runMvpScope(base44, validation, previousContext));
          break;
        case 'validation_experiments':
          ({ output, score } = await runValidationExperiments(base44, validation, previousContext));
          break;
        case 'final_verdict':
          ({ output, score } = await runFinalVerdict(base44, validation, previousContext));
          break;
      }

      // Update step with results
      await base44.entities.ValidationStep.update(stepRecord.id, {
        status: 'completed',
        output_data: output,
        score
      });

      // If final step, update validation with final results
      if (step_type === 'final_verdict') {
        await base44.entities.IdeaValidation.update(validation_id, {
          status: 'completed',
          final_score: output.overall_score,
          final_verdict: output.verdict,
          verdict_summary: output.summary
        });
      }

      return Response.json({ 
        success: true, 
        step_id: stepRecord.id,
        output,
        score,
        next_step: config.next
      });

    } catch (stepError) {
      await base44.entities.ValidationStep.update(stepRecord.id, {
        status: 'failed',
        error_message: stepError.message
      });
      
      await base44.entities.IdeaValidation.update(validation_id, {
        status: 'failed'
      });

      throw stepError;
    }

  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});

// Step 1: Reality Check (simulates MCP idea_check tool)
async function runRealityCheck(base44, validation) {
  const prompt = `You are an idea validation expert. Analyze this app idea and provide a reality check.

IDEA: ${validation.idea_title}
DESCRIPTION: ${validation.idea_text}
TARGET AUDIENCE: ${validation.target_audience || 'Not specified'}
PROBLEM: ${validation.problem_statement || 'Not specified'}
EXISTING SOLUTIONS: ${validation.existing_solutions || 'Not specified'}
DEPTH: ${validation.depth}

Provide a structured analysis with:
1. reality_signal (0-100): How viable is this idea in the real market?
2. duplicate_likelihood (0-100): How likely is this already done well?
3. evidence: Array of 3-5 specific market signals or data points
4. top_similars: Array of 2-4 existing products/services that are similar
5. pivot_hints: Array of 2-3 potential pivots if the main idea struggles
6. market_size_estimate: rough estimate (small/medium/large/massive)
7. timing_assessment: Is the timing right? (too_early/good/late/saturated)`;

  const result = await base44.integrations.Core.InvokeLLM({
    prompt,
    add_context_from_internet: true,
    response_json_schema: {
      type: "object",
      properties: {
        reality_signal: { type: "number" },
        duplicate_likelihood: { type: "number" },
        evidence: { type: "array", items: { type: "string" } },
        top_similars: { 
          type: "array", 
          items: { 
            type: "object",
            properties: {
              name: { type: "string" },
              description: { type: "string" },
              differentiator: { type: "string" }
            }
          }
        },
        pivot_hints: { type: "array", items: { type: "string" } },
        market_size_estimate: { type: "string" },
        timing_assessment: { type: "string" },
        key_insight: { type: "string" }
      }
    }
  });

  const score = result.reality_signal * 0.7 + (100 - result.duplicate_likelihood) * 0.3;
  
  return { output: result, score: Math.round(score) };
}

// Step 2: Assumptions & Risks
async function runAssumptionsRisks(base44, validation, previousContext) {
  const prompt = `Based on this idea and reality check, identify key assumptions and risks.

IDEA: ${validation.idea_title}
DESCRIPTION: ${validation.idea_text}
REALITY CHECK: ${JSON.stringify(previousContext.reality_check || {})}

Identify:
1. critical_assumptions: 3-5 assumptions that MUST be true for success
2. risks: 3-5 major risks with severity (high/medium/low) and mitigation strategies
3. unknowns: 2-3 things we don't know that could change everything
4. dealbreakers: 1-2 conditions that would make this a definite no-go`;

  const result = await base44.integrations.Core.InvokeLLM({
    prompt,
    response_json_schema: {
      type: "object",
      properties: {
        critical_assumptions: {
          type: "array",
          items: {
            type: "object",
            properties: {
              assumption: { type: "string" },
              testable: { type: "boolean" },
              confidence: { type: "string" }
            }
          }
        },
        risks: {
          type: "array",
          items: {
            type: "object",
            properties: {
              risk: { type: "string" },
              severity: { type: "string" },
              likelihood: { type: "string" },
              mitigation: { type: "string" }
            }
          }
        },
        unknowns: { type: "array", items: { type: "string" } },
        dealbreakers: { type: "array", items: { type: "string" } },
        risk_score: { type: "number" }
      }
    }
  });

  const score = 100 - result.risk_score;
  return { output: result, score: Math.round(score) };
}

// Step 3: MVP Scope
async function runMvpScope(base44, validation, previousContext) {
  const prompt = `Define MVP scope for this idea based on the analysis so far.

IDEA: ${validation.idea_title}
DESCRIPTION: ${validation.idea_text}
REALITY CHECK: ${JSON.stringify(previousContext.reality_check || {})}
RISKS: ${JSON.stringify(previousContext.assumptions_risks || {})}

Define:
1. core_features: 3-5 must-have features for MVP (prioritized)
2. out_of_scope: Features to explicitly exclude from MVP
3. success_metrics: 3-4 measurable KPIs for MVP success
4. time_estimate: Realistic time to build MVP (in weeks)
5. complexity_score: 1-10 how complex is this to build
6. tech_stack_suggestions: Recommended technologies`;

  const result = await base44.integrations.Core.InvokeLLM({
    prompt,
    response_json_schema: {
      type: "object",
      properties: {
        core_features: {
          type: "array",
          items: {
            type: "object",
            properties: {
              feature: { type: "string" },
              priority: { type: "number" },
              effort: { type: "string" },
              rationale: { type: "string" }
            }
          }
        },
        out_of_scope: { type: "array", items: { type: "string" } },
        success_metrics: {
          type: "array",
          items: {
            type: "object",
            properties: {
              metric: { type: "string" },
              target: { type: "string" },
              measurement: { type: "string" }
            }
          }
        },
        time_estimate_weeks: { type: "number" },
        complexity_score: { type: "number" },
        tech_stack_suggestions: { type: "array", items: { type: "string" } },
        mvp_summary: { type: "string" }
      }
    }
  });

  const score = Math.max(0, 100 - (result.complexity_score * 5) - (result.time_estimate_weeks * 2));
  return { output: result, score: Math.round(score) };
}

// Step 4: Validation Experiments
async function runValidationExperiments(base44, validation, previousContext) {
  const prompt = `Design validation experiments to test this idea before building.

IDEA: ${validation.idea_title}
ASSUMPTIONS: ${JSON.stringify(previousContext.assumptions_risks?.critical_assumptions || [])}
MVP SCOPE: ${JSON.stringify(previousContext.mvp_scope || {})}

Design:
1. experiments: 3-4 specific experiments to validate assumptions
2. Each experiment needs: name, hypothesis, method, success_criteria, time_cost, money_cost
3. recommended_order: Which experiments to run first
4. minimum_viable_test: The absolute simplest test to run TODAY`;

  const result = await base44.integrations.Core.InvokeLLM({
    prompt,
    response_json_schema: {
      type: "object",
      properties: {
        experiments: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              hypothesis: { type: "string" },
              method: { type: "string" },
              success_criteria: { type: "string" },
              time_cost: { type: "string" },
              money_cost: { type: "string" },
              priority: { type: "number" }
            }
          }
        },
        recommended_order: { type: "array", items: { type: "string" } },
        minimum_viable_test: {
          type: "object",
          properties: {
            description: { type: "string" },
            steps: { type: "array", items: { type: "string" } },
            time_needed: { type: "string" }
          }
        },
        validation_score: { type: "number" }
      }
    }
  });

  return { output: result, score: result.validation_score || 70 };
}

// Step 5: Final Verdict
async function runFinalVerdict(base44, validation, previousContext) {
  const prompt = `Provide final verdict on this idea based on all analysis.

IDEA: ${validation.idea_title}
REALITY CHECK: ${JSON.stringify(previousContext.reality_check || {})}
RISKS: ${JSON.stringify(previousContext.assumptions_risks || {})}
MVP SCOPE: ${JSON.stringify(previousContext.mvp_scope || {})}
EXPERIMENTS: ${JSON.stringify(previousContext.validation_experiments || {})}

Provide:
1. verdict: One of: strong_go, conditional_go, pivot_recommended, no_go
2. overall_score: 0-100 composite score
3. summary: 2-3 sentence executive summary
4. strengths: Top 3 strengths
5. weaknesses: Top 3 weaknesses  
6. next_steps: Specific 3-5 actions to take based on verdict
7. confidence_level: How confident are you in this assessment (low/medium/high)`;

  const result = await base44.integrations.Core.InvokeLLM({
    prompt,
    response_json_schema: {
      type: "object",
      properties: {
        verdict: { type: "string" },
        overall_score: { type: "number" },
        summary: { type: "string" },
        strengths: { type: "array", items: { type: "string" } },
        weaknesses: { type: "array", items: { type: "string" } },
        next_steps: { type: "array", items: { type: "string" } },
        confidence_level: { type: "string" },
        final_recommendation: { type: "string" }
      }
    }
  });

  return { output: result, score: result.overall_score };
}