// Reference-only file documenting credit costs.
// The actual cost map lives inside checkAndDeductCredits.js.
// This handler exists only so the file deploys cleanly on Base44.

Deno.serve(() => {
  return Response.json({
    note: 'This is a reference file. Real cost map is in checkAndDeductCredits.js.',
    costs: {
      'mvp.create_mvp': 10,
      'mvp.generate_tasks': 5,
      'mvp.create_dev_prompt': 2,
      'mvp.create_dev_prompts_bulk': 5,
      'mvp.duplicate_project': 3,
      'mvp.refresh_stage': 2,
      'mvp.app_suggestions': 2,
      'codereview.scan_url': 5,
      'codereview.start_review': 15,
      'codereview.refactor_suggestions': 3,
      'codereview.convert_issue_to_task': 1,
      'codereview.prioritize_issues': 2,
      'codereview.generate_docs': 5,
      'prompt.engineer': 3,
      'prompt.analyze': 2,
      'prompt.improve_template': 2,
      'resources.recommend': 3,
      'mvp.plan_with_ai': 8,
    },
  });
});