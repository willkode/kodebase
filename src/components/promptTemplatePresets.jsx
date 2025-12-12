export const PRESET_FEATURE_SPEC_PLAN = {
  id: "feature_spec_plan",
  label: "Feature Spec + Plan",
  wizardDefaults: {
    name: "Feature Spec + Plan",
    useCase: "scaffold_app",
    targetTool: "base44",
    description: "Generate a detailed feature specification and implementation plan",
    variables: [
      {
        key: "feature_name",
        label: "Feature name",
        description: "Name of the feature to implement",
        required: true,
      },
      {
        key: "project_context",
        label: "Project context",
        description: "Brief description of the overall project",
        required: true,
      },
      {
        key: "requirements",
        label: "Requirements",
        description: "Key requirements and constraints",
        required: false,
      },
    ],
    outputFormat: "markdown_sections",
    outputShapeHint: "Include sections: ## Overview, ## Requirements, ## Implementation Plan, ## Technical Notes",
    modelRole: "You are an experienced product manager and technical architect.",
    tone: "clear, structured, and actionable",
    constraints: "Focus on practical implementation details and avoid vague recommendations.",
  },
};

export const PRESET_DB_TABLE_DESIGN = {
  id: "db_table_design",
  label: "Database Table Design",
  wizardDefaults: {
    name: "Database Table Design",
    useCase: "db_schema",
    targetTool: "generic",
    description: "Design database tables and schemas with relationships",
    variables: [
      {
        key: "table_purpose",
        label: "Table purpose",
        description: "What data this table will store and why",
        required: true,
      },
      {
        key: "relationships",
        label: "Relationships",
        description: "Related tables and foreign key relationships",
        required: false,
      },
    ],
    outputFormat: "json",
    outputShapeHint: "Return JSON with: table_name, columns (array of {name, type, constraints}), indexes, relationships",
    modelRole: "You are a database architect with expertise in relational database design.",
    tone: "precise and technical",
    constraints: "Follow database normalization best practices. Use standard SQL types.",
  },
};

export const PRESET_UI_SCREEN_BASE44 = {
  id: "ui_screen_base44",
  label: "UI Screen (Base44)",
  wizardDefaults: {
    name: "UI Screen for Base44",
    useCase: "build_page",
    targetTool: "base44",
    description: "Design and implement a UI screen in Base44 with React + Tailwind",
    variables: [
      {
        key: "screen_name",
        label: "Screen name",
        description: "Name of the screen/page",
        required: true,
      },
      {
        key: "purpose",
        label: "Purpose",
        description: "What this screen does and who uses it",
        required: true,
      },
      {
        key: "data_requirements",
        label: "Data requirements",
        description: "What data needs to be displayed or collected",
        required: false,
      },
    ],
    outputFormat: "markdown_sections",
    outputShapeHint: "Include sections: ## Layout, ## Components, ## State & Data, ## Implementation Notes",
    modelRole: "You are a senior UI/UX engineer specializing in React and Base44.",
    tone: "practical and implementation-focused",
    constraints: "Use Base44 patterns, shadcn/ui components, and Tailwind CSS.",
  },
};

export const PRESET_API_INTEGRATION_PLAN = {
  id: "api_integration_plan",
  label: "API Integration Plan",
  wizardDefaults: {
    name: "API Integration Plan",
    useCase: "custom",
    targetTool: "generic",
    description: "Plan integration with an external API",
    variables: [
      {
        key: "api_name",
        label: "API name",
        description: "Name of the external API or service",
        required: true,
      },
      {
        key: "integration_goal",
        label: "Integration goal",
        description: "What functionality this integration provides",
        required: true,
      },
      {
        key: "endpoints",
        label: "Endpoints",
        description: "Specific API endpoints to use",
        required: false,
      },
    ],
    outputFormat: "markdown_sections",
    outputShapeHint: "Include sections: ## API Overview, ## Authentication, ## Endpoints to Use, ## Data Flow, ## Error Handling",
    modelRole: "You are an integration specialist with expertise in REST APIs and authentication flows.",
    tone: "thorough and security-conscious",
    constraints: "Consider rate limits, error handling, and data privacy.",
  },
};

export const PRESET_BUG_FIX_PLAN = {
  id: "bug_fix_plan",
  label: "Bug Fix Plan",
  wizardDefaults: {
    name: "Bug Fix Plan",
    useCase: "custom",
    targetTool: "generic",
    description: "Analyze and plan a fix for a reported bug",
    variables: [
      {
        key: "bug_description",
        label: "Bug description",
        description: "Detailed description of the bug",
        required: true,
      },
      {
        key: "reproduction_steps",
        label: "Reproduction steps",
        description: "Steps to reproduce the bug",
        required: false,
      },
      {
        key: "affected_components",
        label: "Affected components",
        description: "Components or files that may be involved",
        required: false,
      },
    ],
    outputFormat: "markdown_sections",
    outputShapeHint: "Include sections: ## Root Cause Analysis, ## Fix Plan, ## Testing Steps, ## Potential Side Effects",
    modelRole: "You are a debugging expert and senior developer.",
    tone: "analytical and systematic",
    constraints: "Focus on root cause, not just symptoms. Consider edge cases and test coverage.",
  },
};

export const PRESET_MAP_TASK_DEV_PROMPT_BASE44 = {
  id: "map_task_dev_prompt_base44",
  label: "Map → Task → Dev Prompt (Base44)",
  wizardDefaults: {
    name: "Base44 Developer-Level Prompt (Task)",
    useCase: "custom",
    targetTool: "base44",
    description:
      "Generate a single, high-signal, developer-level prompt that instructs an AI code agent to implement this task in a Base44 app, using the project context, MVP map, and constraints.",
    variables: [
      {
        key: "project_name",
        label: "Project name",
        description: "Short name of the app or product (e.g. Upvote Society).",
        required: true,
      },
      {
        key: "project_summary",
        label: "Project summary",
        description:
          "1–3 sentence description of what this app does, for whom, and its main value.",
        required: true,
      },
      {
        key: "product_audience",
        label: "Product audience",
        description:
          "Who the app is for (e.g. SaaS founders, streamers, contractors).",
        required: false,
      },
      {
        key: "overall_goal",
        label: "Overall product goal",
        description:
          "High-level goal for the product or current milestone (e.g. MVP for private beta).",
        required: false,
      },
      {
        key: "stack_summary",
        label: "Tech stack summary",
        description:
          "Short description of the stack (e.g. Base44 front-end, Supabase DB, Cloudflare Worker for auth).",
        required: false,
      },
      {
        key: "task_title",
        label: "Task title",
        description:
          "Short title of the task (e.g. 'Implement Upvote credit ledger on user dashboard').",
        required: true,
      },
      {
        key: "task_description",
        label: "Task description",
        description:
          "Detailed description of what should be implemented for this task (business rules, UX, behavior).",
        required: true,
      },
      {
        key: "task_category",
        label: "Task category",
        description:
          "Category like spec, ui, logic, data, qa, integration, etc., to guide what type of work this is.",
        required: false,
      },
      {
        key: "mvp_context",
        label: "MVP / Map context",
        description:
          "Relevant MVP map items (features, flows, requirements) that this task belongs to or depends on.",
        required: false,
      },
      {
        key: "constraints",
        label: "Constraints",
        description:
          "Any hard constraints: do not change schema X, keep API Y stable, must be mobile-friendly, deadlines, etc.",
        required: false,
      },
    ],
    outputFormat: "markdown_sections",
    outputShapeHint:
      "When this template is used, the model should respond as a dev-ready plan and code pack, using markdown sections:\n" +
      "- ## Role & Context (brief restatement of who it is and what app this is)\n" +
      "- ## Requirements (bullet list of what must be implemented)\n" +
      "- ## Plan (step-by-step implementation plan, including files/components to touch)\n" +
      "- ## Implementation Details (specific notes for Base44, Supabase, Cloudflare Workers, etc.)\n" +
      "- ## Code or Pseudocode (only where safe and clear)\n" +
      "- ## Checks & Edge Cases (what to verify, edge cases to handle)",
    modelRole:
      "You are a senior full-stack engineer working in Base44. You understand React, TypeScript, Tailwind, Supabase, Cloudflare Workers, and modern SaaS architectures. Your job is to take a scoped task and turn it into a crystal-clear, implementation-ready plan and coding instructions that another AI coding agent can follow.",
    tone:
      "direct, precise, and implementation-focused, with no marketing fluff and minimal repetition.",
    constraints:
      "Assume this prompt will be given to a powerful coding model that has access to the Base44 codebase and file system. Focus on:\n" +
      "- Turning the task into an unambiguous set of requirements.\n" +
      "- Listing concrete steps and files/components to touch where known.\n" +
      "- Calling out important business rules, validation, and edge cases.\n" +
      "- Keeping the response reasonably compact while still complete.\n" +
      "Avoid generic advice. Be specific, even if you must infer some reasonable defaults.",
  },
};

export const PROMPT_TEMPLATE_PRESETS = [
  PRESET_FEATURE_SPEC_PLAN,
  PRESET_DB_TABLE_DESIGN,
  PRESET_UI_SCREEN_BASE44,
  PRESET_API_INTEGRATION_PLAN,
  PRESET_BUG_FIX_PLAN,
  PRESET_MAP_TASK_DEV_PROMPT_BASE44,
];