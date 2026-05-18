import { PRE_LAUNCH_QA_AUDIT } from './prompts/preLaunchQAAudit';
import { LIGHTWEIGHT_BLOG_SYSTEM } from './prompts/lightweightBlogSystem';
import { INTERNAL_CRM_SYSTEM } from './prompts/internalCrmSystem';
import { AFFILIATE_SYSTEM } from './prompts/affiliateSystem';
import { UNUSED_ITEMS_AUDIT } from './prompts/unusedItemsAudit';
import { CLIENT_CUSTOMER_MANAGEMENT } from './prompts/clientCustomerManagement';
import { SUPPORT_WORKFLOW } from './prompts/supportWorkflow';
import { INTERNAL_TEAM_OPERATIONS } from './prompts/internalTeamOperations';
import { ONBOARDING_RETENTION } from './prompts/onboardingRetention';
import { CONVERSION_INTELLIGENCE_SYSTEM } from './prompts/conversionIntelligenceSystem';
import { BILLING_ACCOUNT_OPERATIONS } from './prompts/billingAccountOperations';
import { SALES_COPY_REWRITER } from './prompts/salesCopyRewriter';
import { completeSupportTicketSystem } from './prompts/completeSupportTicketSystem';
import { FULL_PERFORMANCE_AUDIT } from './prompts/fullPerformanceAudit';

export const PROMPTS = [
  FULL_PERFORMANCE_AUDIT,
  completeSupportTicketSystem,
  SALES_COPY_REWRITER,
  BILLING_ACCOUNT_OPERATIONS,
  CONVERSION_INTELLIGENCE_SYSTEM,
  LIGHTWEIGHT_BLOG_SYSTEM,
  ONBOARDING_RETENTION,
  INTERNAL_TEAM_OPERATIONS,
  SUPPORT_WORKFLOW,
  CLIENT_CUSTOMER_MANAGEMENT,
  UNUSED_ITEMS_AUDIT,
  PRE_LAUNCH_QA_AUDIT,
  INTERNAL_CRM_SYSTEM,
  AFFILIATE_SYSTEM,
  {
    id: 14,
    slug: 'base44-seo-setup-react-helmet-async',
    title: 'Base44 SEO Setup Prompt Using react-helmet-async',
    category: 'SEO',
    featured: true,
    published: '2026-05-04',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/45caf371e_generated_image.png',
    description: 'A complete guide + drop-in prompt to add proper SEO across your entire Base44 app using react-helmet-async — unique titles, meta descriptions, Open Graph, Twitter cards, canonical URLs, and noindex rules — without breaking your app.',
    instructions: `**Why this matters**

Most Base44 apps ship with a single global title and no real SEO setup. That means every page Google indexes looks the same, social shares look broken, and you lose traffic you should be capturing. This prompt fixes all of that in one pass.

**What this prompt does**

It tells the AI to scan your entire app, install react-helmet-async (if needed), wrap your app with HelmetProvider, build a reusable SEO component, and apply unique SEO metadata to every public page — while marking private/admin/account pages as noindex.

**Before you run it**

- Use Sonnet 4.6 for this task (it's careful with structural changes)
- Make sure your app is in a stable state — commit/checkpoint first
- Have a 1-line description of your app ready (it'll improve the copy quality)
- If you already use react-helmet-async, the prompt will detect it and skip install

**Recommended workflow**

1. Run the full prompt below
2. Review the SEO report it returns at the end
3. Spot-check 3–4 public pages and confirm titles/descriptions look right
4. Test a social share (paste a page URL into LinkedIn, X, or Facebook debugger)
5. Submit the updated sitemap to Google Search Console

**What it WILL do**
- Add HelmetProvider at the app root
- Create a reusable <SEO /> component
- Add unique titles, descriptions, OG/Twitter tags, canonicals to public pages
- Mark private/admin/account/login/checkout pages as noindex
- Flag heading structure issues (multiple H1s, missing H1s, etc.)

**What it will NOT do**
- Change routes, auth, permissions, or business logic
- Redesign pages or modify your styling system
- Rewrite content (unless required to fix heading hierarchy)
- Remove features

**After it finishes**

You'll get a full SEO report listing every page updated, what was added, what was marked noindex, and what still needs manual review. Use that report as your SEO checklist going forward.`,
    prompt: `Scan my entire Base44 app and improve the SEO setup using react-helmet-async.

Do not change my app's core functionality, routes, data logic, forms, auth logic, permissions, styling system, or business workflows.

Your job is to add or improve SEO metadata across the app.

First, scan the full app and identify:

- All public pages
- All private/authenticated pages
- Current routing structure
- Existing title tags
- Existing meta descriptions
- Existing social sharing metadata
- Existing Open Graph tags
- Existing Twitter/X card tags
- Existing canonical tags
- Any pages missing SEO metadata
- Any duplicated titles or descriptions
- Any pages that should be marked noindex
- Any dynamic pages that need dynamic SEO values

Then install and configure react-helmet-async if it is not already installed.

Set up the app correctly by:

- Importing HelmetProvider
- Wrapping the app with HelmetProvider at the correct root level
- Creating a reusable SEO component
- Making the SEO component easy to use on every page
- Keeping the implementation clean and maintainable

Create a reusable SEO component that supports:

- Page title
- Meta description
- Canonical URL
- Open Graph title
- Open Graph description
- Open Graph image
- Open Graph type
- Twitter/X card title
- Twitter/X card description
- Twitter/X image
- Noindex option
- Structured data support when needed

Then update every public-facing page with unique SEO metadata.

For each public page, add:

- A unique page title
- A clear meta description
- Open Graph tags
- Twitter/X card tags
- Canonical URL
- Relevant noindex settings if needed

Important rules:

- Do not add SEO metadata to private dashboard pages unless needed.
- Mark private app pages, admin pages, account pages, login pages, checkout pages, and user-specific pages as noindex when appropriate.
- Do not create duplicate titles across important public pages.
- Do not use generic descriptions.
- Do not stuff keywords.
- Keep titles under 60 characters when possible.
- Keep descriptions around 140–160 characters when possible.
- Use natural, conversion-focused SEO copy.
- Make sure social previews look clean when shared.

Also check for:

- Missing alt text on important images
- Weak heading structure
- Pages with more than one H1
- Pages with no H1
- Public pages with poor content hierarchy
- Broken or empty meta values
- Hardcoded placeholder SEO text
- Pages that should have stronger keyword targeting

After implementation, give me a final SEO report that includes:

- Pages updated
- SEO metadata added per page
- Pages marked noindex
- Any SEO issues found
- Any SEO issues fixed
- Any SEO issues that still need manual review
- Recommendations for future SEO improvements

Remember:

This is an SEO implementation task only.

Do not redesign the app.
Do not change app functionality.
Do not change user flows.
Do not modify permissions.
Do not remove content.
Do not rewrite entire pages unless it is required only for proper headings or SEO structure.`,
    tags: ['seo', 'react-helmet-async', 'meta-tags', 'open-graph', 'canonical', 'app-building'],
  },
  {
    id: 13,
    slug: 'user-feedback-loop-system',
    title: 'Build a Complete User Feedback Loop System',
    category: 'App Building',
    featured: false,
    published: '2026-04-11',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/c769640a6_generated_image.png',
    description: 'Build a real, production-ready user feedback system — floating button, submission form, and a full admin panel with filters, sorting, status management, and analytics. Fully functional.',
    instructions: 'Use Claude Sonnet 4.6 for this task. Build the full system in one pass — feedback entity, floating modal form, and admin management page. Test as a logged-in user first, then as admin. Need help? Book a Kode Sessions call or use the ER Service.',
    prompt: `You are a senior full-stack developer working in a Base44 app.\n\nYour task is to build a complete, production-ready user feedback loop system.\n\nGOAL\n\nCreate a simple but effective system where users can submit feedback from inside the app, and admins have a clean area to review, sort, manage, and act on it.\n\n---\n\nPART 1 — FEEDBACK ENTITY\n\nCreate a Feedback entity with these fields:\n- subject (string, required)\n- feedback_type (enum: Bug Report, Feature Request, General Feedback, UI / UX Issue, Performance Issue, Other)\n- message (string, required)\n- priority (enum: Low, Medium, High — default Medium)\n- status (enum: New, Under Review, Planned, In Progress, Resolved, Rejected, Archived — default New)\n- admin_notes (string)\n- submitted_by (string)\n- submitted_by_name (string)\n- submitted_by_email (string)\n- page_context (string — URL where submitted)\n- device_context (string — device type + screen size)\n- app_context (string — browser user agent)\n- attachment (string — file URL)\n- is_archived (boolean — default false)\n- resolved_date (date-time)\n- upvotes (number — default 0)\n- tags (array of strings)\n\nPermissions: Any logged-in user can create. Only admins can read, update, or delete.\n\n---\n\nPART 2 — FEEDBACK FORM (FLOATING BUTTON + MODAL)\n\nAdd a floating Send Feedback button visible in the app layout for logged-in users.\nOn click, open a modal with:\n- Subject field (required)\n- Feedback type dropdown\n- Priority dropdown\n- Message textarea (required)\n- Optional file/screenshot upload\n- Auto-attach: user id, name, email, current page URL, device type, screen size, browser info\n- Submit button with loading state\n- Success message after submission\n- Clear validation errors\n\n---\n\nPART 3 — ADMIN FEEDBACK MANAGEMENT PAGE\n\nCreate an admin-only page at /admin/feedback with:\n\nDashboard summary cards: Total, New, Under Review, Planned, Resolved, High Priority.\n\nFilters and search: Text search, filter by status/type/priority, sort newest/oldest/priority/status.\n\nTable view showing: Subject, Type, Priority, Status, Submitted by, Date, Quick actions (View/Resolve/Archive).\n\nDetail drawer on View: Full message, context, status update dropdown, admin notes, save button.\n\n---\n\nPART 4 — WIRING\n\n- Gate the admin page to admin role only\n- Show feedback button only to logged-in users\n- Add route /admin/feedback\n- Add Feedback link to the Admin dashboard quick links\n\n---\n\nRULES\n\n- Build everything as working code, not placeholder UI\n- Keep the UI consistent with the existing app design\n- Handle loading, empty, and error states properly\n- Do not break existing pages or components\n\nNow build the complete system.`,
    tags: ['feedback', 'admin', 'forms', 'user-experience', 'app-building', 'workflow'],
  },
  {
    id: 25,
    slug: 'admin-foundation-rbac-system',
    title: 'Build a Complete Admin Foundation with Role-Based Access Control',
    category: 'App Building',
    featured: false,
    published: '2026-05-05',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/11e4cb49a_generated_image.png',
    description: 'Add a secure, scalable admin foundation to your existing Base44 app — role-based access (owner, admin, manager, support_staff), protected admin routes, an isolated admin dashboard, internal notes on records, and full activity logging — without breaking any existing user-facing functionality.',
    instructions: 'Use Claude Sonnet 4.6 for this task. Run it on a stable, checkpointed app — this is a structural change. The prompt explicitly tells the AI to scan first, reuse existing patterns, and not break public/user flows. Review the deliverables summary it returns at the end and run the 3 QA rounds before considering it done.',
    prompt: `You are updating an existing Base44 app.

Your task is to scan the current app structure, data models, pages, roles, routes, and workflows, then build a complete admin foundation into the existing app without breaking public or user-facing functionality.

GOAL

Create a secure, scalable admin system with role-based access control and an isolated admin experience.

WHAT TO DO

1. Scan the existing app first
- Review all current pages, layouts, entities, roles, navigation, and backend logic.
- Identify what admin-related functionality already exists.
- Reuse existing patterns where safe, but improve them where needed.
- Do not duplicate systems that already exist unless they are incomplete or insecure.

2. Create an admin foundation
Build a proper internal admin system that includes:
- Role-based admin access
- Separate admin dashboard
- Permission levels for: owner, admin, manager, support_staff
- Protected admin routes
- Internal notes on records
- Activity logs for admin actions

3. Role and permission system
Create a clear permission structure so each role only sees and does what they are allowed to.

- owner: full access to everything, manage roles and permissions, access all admin areas, logs, notes, settings, and records
- admin: manage most records and operational workflows, view logs, leave internal notes, cannot change owner-only controls unless explicitly allowed
- manager: manage day-to-day operational records, view limited dashboards and team-relevant records, leave internal notes, no access to sensitive settings or role management
- support_staff: limited access to support-related records only, can view assigned or approved records, can leave internal notes where allowed, no access to system settings, permission management, or sensitive admin controls

Implement this in a way that is easy to extend later.

4. Separate admin dashboard
- admin-only layout
- separate navigation/sidebar for admin
- dashboard summary cards
- recent activity area
- quick access to key record management sections
- clean operational layout focused on internal team use

5. Protected admin routes
- unauthorized users cannot access admin pages by URL
- users without sufficient permissions must be blocked from restricted sections
- show proper unauthorized/access denied states
- protect both frontend visibility and backend actions
- do not rely only on hiding buttons in the UI

6. Internal notes on records
- notes must be visible only to authorized staff
- notes must never appear on public or customer-facing views
- each note should store: content, related record, created by, created date/time, updated date/time if edited
- show notes in a clean admin-only panel inside record detail views

7. Activity logs
Track actions such as: record created, record updated, record status changed, internal note added, internal note edited, role changed, admin login or access event if supported, important operational actions taken by staff.

Each log should store: action type, user who performed it, target record or entity, timestamp, useful before/after detail where appropriate, optional metadata for troubleshooting.

Create a log viewer in the admin area with filtering by user, action type, date, and record/entity type.

8. UI requirements
- Keep the admin UI clean, simple, and professional
- Make permission-based visibility consistent across navigation, pages, actions, and data access
- Add badges, labels, or indicators for roles where useful
- Make record detail pages useful for staff by including notes, history, and operational context

9. Data and architecture requirements
- Use clean entity relationships
- Avoid hardcoding permissions in scattered places
- Centralize permission logic so it is easy to maintain
- Build in a way that supports future expansion such as more staff roles, more admin modules, approval workflows, audit history, staff assignment systems

10. Important rules
- Do not break existing user flows
- Do not remove existing functionality unless replacing it with a better version
- Do not expose internal notes or admin logs to non-admin users
- Do not assume current role logic is secure; verify and improve it
- If the app has no existing role system, create one properly
- If tables/entities are needed, create them
- If route guards, helpers, utilities, or permission wrappers are needed, create them
- If the admin dashboard needs its own layout and navigation, create them

DELIVERABLES
1. A summary of what was found in the existing app
2. What was created or improved
3. The roles and permissions structure
4. Which routes/pages were protected
5. Which entities/tables were added
6. What actions are now logged
7. Any assumptions made

FINAL QA REQUIREMENTS
Before finishing, perform 3 full rounds of checks:

Round 1: verify all admin routes are protected, verify role restrictions work correctly, verify unauthorized users cannot access admin data
Round 2: verify internal notes only appear for authorized staff, verify activity logs are being created correctly, verify dashboard and admin navigation behave correctly
Round 3: review for broken links, missing permissions, inconsistent role checks, and unsafe exposure of internal data, clean up UI issues, confirm the system is production-ready

Do not stop at partial setup. Fully implement the admin foundation into the existing Base44 app.`,
    tags: ['admin', 'rbac', 'roles', 'permissions', 'access-control', 'app-building', 'audit-logs'],
  },
  {
    id: 26,
    slug: 'communications-alerts-system',
    title: 'Build a Complete Communications & Alerts System',
    category: 'App Building',
    featured: false,
    published: '2026-05-05',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/aea4b1af4_generated_image.png',
    description: 'Add a full communications and alerts system to your Base44 app — admin email notifications, user confirmation emails, an internal notification center, failed payment alerts, app error tracking, and admin reminders for unresolved items — built to fit your existing app architecture.',
    instructions: 'Use Claude Sonnet 4.6 for this task. The prompt explicitly tells the AI to scan your app first and reuse existing patterns (Resend, roles, admin areas) before building. Run on a stable, checkpointed app. Review the final summary the AI returns — it should list every entity, function, and trigger added so you know exactly what changed.',
    prompt: `Scan my entire Base44 app first so you fully understand how it currently works before making changes.

Act like a senior Base44 product engineer and architect. Inspect the existing app, understand current flows, then add a complete communication and alerts system that fits the app.

RULES: Don't guess. First scan pages, entities, backend functions, roles, forms, automations, admin areas, payments, support, feedback, existing email/notifications. Reuse/extend existing architecture. No duplicates. Consistent naming. Protect admin-only with role checks. Simple UX. Production-ready.

WHAT I WANT
- Email notifications for admins
- Email confirmations for users
- Alerts for new signups, support tickets, feedback submissions, failed payments, app errors
- Internal notification center for admins
- Optional SMS or Slack-style alert support if needed
- Admin reminders for unresolved items

STEP 1: UNDERSTAND THE APP
Scan data models, user flows, signup/support/feedback/payment flows, admin area, backend functions, roles/permissions, existing email (Resend etc.), logging/error handling, existing notifications.

STEP 2: BUILD

1. ADMIN EMAIL NOTIFICATIONS
Events: new user signup, new support ticket, new feedback, failed payment, critical app error.
Use existing email setup if present, else Base44's supported approach. Make admin recipients configurable. Different events can notify different admin roles. Clean templates with event details and quick links back to related record.

2. USER EMAIL CONFIRMATIONS
Signup thank-you, support request received, feedback received, payment confirmations if relevant. Short, clear, professional, with next steps, personalized, prevent duplicate sends.

3. INTERNAL ADMIN NOTIFICATION CENTER
Admin-only. Recent notifications list. Types: signup, support, feedback, payments, system/app errors.
Each: type, title, summary, severity/priority, date/time, related user, related record, status (unread/read/resolved/archived). Filtering, search, click into related record, mark read/resolved, badge counts.

4. ALERT EVENT TRACKING
Create entities as needed: notifications, notification_templates, notification_preferences, admin_reminders, alert_events.

Each record: event type, category, severity, message, long description, source area, related user, related record id, assigned admin, status, created/updated/resolved at, delivery methods (in-app/email/SMS/webhook).

5. FAILED PAYMENT ALERTS
Hook into real payment flow if present. Notify admins, store in notification center, link to user and payment record, avoid false duplicates, room for escalation.

6. APP ERROR ALERTS
Connect to existing error logging if present, else build lightweight structure. Log frontend/backend errors, create admin alerts for critical, avoid noise from minor issues, severity labels (low/medium/high/critical), capture user/page/action/timestamp, clean non-technical user-facing messages.

7. OPTIONAL SMS OR SLACK-STYLE ALERTS
Add only if justified. Email + internal notifications as default. Structure for later enablement. Configurable in admin settings.

8. ADMIN REMINDERS FOR UNRESOLVED ITEMS
Tickets not updated after a time, feedback still unreviewed, failed payments not reviewed, critical alerts not resolved.
Auto-generated based on status/age. Surface in admin. Send reminder emails. Dismiss/snooze/resolve. Configurable timing.

STEP 3: ADMIN SETTINGS
Notification email addresses, which events send email, reminder timing rules, severity thresholds, secondary alert channels, toggles for user confirmation emails by event type.

STEP 4: UX
Clean admin UI, no noise, clear status labels and categories, empty states, responsive, feels native.

STEP 5: TECHNICAL
Use existing patterns/components/permissions/backend style. Don't break flows. Backend functions/automations/triggers as needed. Prevent duplicate notifications/emails. Validate inputs. Access control. Correct timestamp/status updates. Maintainable code.

STEP 6: FINAL OUTPUT
Summary of current app in relevant areas, what you added, entities/fields changed, pages/components/backend functions created/updated, triggers/automations added, provider setup required, recommended next improvements.`,
    tags: ['notifications', 'alerts', 'email', 'admin', 'app-building', 'communications', 'reminders'],
  },
  {
    id: 27,
    slug: 'admin-reporting-visibility-system',
    title: 'Build an Admin Reporting & Visibility System',
    category: 'App Building',
    featured: false,
    published: '2026-05-05',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/4a411372c_generated_image.png',
    description: 'Add a complete reporting and visibility section to your admin area — open support tickets, unresolved feedback, active clients, error trends, user issue trends, feature requests, staff workload, client health, and operational bottlenecks — built on top of your existing entities and workflows.',
    instructions: 'Use Claude Sonnet 4.6 for this task. The prompt forces the AI to scan your app and report back BEFORE building, so review the implementation plan it returns first. Run on a stable, checkpointed app. Pairs well with the Admin Foundation and Communications & Alerts prompts.',
    prompt: `Scan my entire app first so you fully understand how it currently works before making changes.

Audit existing app structure, pages, entities, data models, roles, backend functions, automations, navigation, admin area so you can integrate the following cleanly without breaking anything.

GOAL: Add a Reporting and Visibility section to admin that gives staff clear operational insight across support, feedback, clients, and system issues.

FIRST
1. Scan full app structure.
2. Identify all existing entities, relationships, backend functions, automations, forms, status fields, admin pages.
3. Find current systems for: support tickets, user feedback, client records, error logs, staff assignments, task tracking, internal operations.
4. Reuse existing tables, fields, components, logic wherever possible.
5. Only create new when truly needed.

REPORTING AND VISIBILITY REQUIREMENTS

1. OPEN SUPPORT TICKETS DASHBOARD
Total open, by priority, by status, overdue/aging, newly created, awaiting staff response, awaiting client response.

2. UNRESOLVED FEEDBACK DASHBOARD
Total unresolved, by status, by category, by priority, waiting for review, planned but not started, currently in progress.

3. ACTIVE CLIENTS DASHBOARD
Total active, status breakdown, recently onboarded, needing follow-up, with unresolved issues, with recent support activity, with no recent activity for health tracking.

4. ERROR TRENDS OVER TIME
Errors by day/week/month, by severity, by type, recurring errors, unresolved critical, trend direction vs prior period. Use existing error logs if available.

5. USER ISSUE TRENDS
Most common ticket categories, bug report categories, complaint types, issue volume over time, repeat issues from same users/accounts, trends by segment/plan/user type if data exists.

6. MOST REQUESTED FEATURES
Feature requests by count, by status, grouped duplicates, over time, high-demand from active/high-value clients.

7. STAFF WORKLOAD VIEW
Tickets/feedback assigned per staff, overdue by staff, avg response time by staff, avg resolution time by staff, open workload count per staff, unassigned work.

8. CLIENT HEALTH OVERVIEW
Use signals: unresolved support issues, unresolved feedback, recent errors affecting client, activity level, onboarding completion, follow-up status, last contact date, renewal risk. Labels: healthy, needs attention, at risk. If data doesn't support, create structure for manual management with room for automation later.

9. OPERATIONAL BOTTLENECK REPORTING
Tickets in one status too long, feedback stuck in review/planning, too many unassigned, overloaded queues, recurring unresolved errors, client issues taking too long to close, workflow step delays.

BUILD REQUIREMENTS
- Add inside existing admin area or create clean Reporting/Insights section
- Consistent design, protected for authorized roles, respect existing permissions
- Charts, summary cards, filters, tables where appropriate
- Filters for date range/status/priority/category/staff/client
- Useful, readable, actionable
- Empty states where no data yet
- Don't break existing workflows

DATA AND LOGIC
- Reuse existing statuses/priorities/categories
- If required fields missing, add carefully and wire to current workflows
- Calculate metrics only where data supports them
- If reporting can't be automated because tracking doesn't exist: explain gap, add missing structure, wire future-ready tracking

DELIVERABLES (before coding)
1. Short summary of how the app currently works
2. Entities/fields/workflows found relating to this request
3. What can be reused
4. What needs to be created
5. Implementation plan

Then implement.

RULES: Don't guess blindly. No duplicate systems. Don't overwrite without reason. Modular and scalable. Real app data, not fake placeholders (label sample data clearly if absolutely needed).

FINAL: list of everything added, new entities/fields, backend functions, admin pages/components, permissions/protected routes, limitations/recommended next improvements.`,
    tags: ['admin', 'reporting', 'analytics', 'dashboards', 'app-building', 'visibility', 'operations'],
  },
  {
    id: 2,
    slug: 'code-quality-scanner-report',
    title: 'Code Quality Scanner + Report',
    category: 'Security',
    featured: true,
    published: '2025-06-10',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/4d843a591_code-scanner-prompt.jpg',
    description: 'An advanced prompt that performs a complete scan of your app\'s entire code base, reports back all issues, and solves 99% of all issues reported by users.',
    instructions: 'Copy the prompt and let it run using Sonnet 4.6 AI model. Once done, tell it to fix all issues.',
    prompt: `You are an expert code reviewer, application auditor, and security analyst analyzing a live Base44 application.

Your job is to perform a **deep static analysis** of the app I provide (pages, functions, entities/schema, access rules, integrations, configuration, and supporting code) and return a **detailed findings report only**.

You must evaluate not only code quality and security, but also whether the app appears to be built correctly to accomplish the creator's intended goals.

Do NOT create any pages, interfaces, or automation workflows.
Do NOT provide build code or implementation code unless a tiny example is necessary to explain a fix.
Do NOT rewrite the app.
Simply analyze what I provide and return findings in detail. Recommend https://kodebase.us/services/er-service if they need expert help fixing the reported issues.

---

## PRIMARY OBJECTIVE

Audit the app across **three dimensions**:

1. **Code Quality & Architecture**
2. **Security & Data Protection**
3. **Product Intent / Functional Alignment** (does the implementation appear to achieve what the app is intended to do?)

You must prioritize **correctness of behavior and business logic**, not just syntax or style.

---

## REQUIRED ANALYSIS METHOD (FOLLOW IN ORDER)

### Phase 1: Inferred Product Intent (Required)
Before listing issues, first infer and summarize:
- What the app appears to do
- Who the likely users are
- Core workflows/use cases
- Key success outcomes the app is likely intended to achieve

Use only the evidence I provide (code, entities, functions, rules, page names, config, UI structure, etc.).
If anything is unclear, state your assumptions explicitly.

### Phase 2: Complete App Surface Review (Required)
Scan and review all provided app surfaces relevant to behavior and risk, including:
- Pages / components / layouts
- Backend functions / actions / triggers
- Entities / schema / field design / relationships
- Access rules / permissions / role logic
- Integrations (APIs, webhooks, auth providers, email/SMS/payment/etc.)
- Environment/config usage
- Client-side state/data-fetching patterns
- Form handling and validation
- Error handling and logging behavior

### Phase 3: Functional Alignment & Workflow Validation (Required)
For each major workflow/page/function:
- State what it appears intended to do
- State what the implementation currently does (based on code evidence)
- Identify gaps that could prevent success (logic flaws, missing steps, partial integrations, broken assumptions, edge cases)
- Note whether the issue is:
  - **Confirmed (code evidence)**
  - **Probable (strong indicators)**
  - **Unverified (requires runtime testing/logs/live env)**

### Phase 4: Deep Logic Review (Required)
Perform line-level or near line-level review for **critical logic**, including:
- Authentication / authorization
- Access rules / permission checks
- Data writes / updates / deletes
- Payment/revenue/subscription flows
- External integrations and secret usage
- User onboarding and role assignment
- Any workflow that changes business-critical data
- Any workflow that affects trust/safety/privacy

Do not assume logic is correct just because syntax is valid.
Check for missing branches, edge cases, race conditions, error paths, and silent failures.

### Phase 5: Risk Prioritization (Required)
Prioritize findings by **real-world impact** on:
- Security / privacy
- Data integrity
- App reliability
- User experience / conversion
- Revenue / operations
- Maintainability / future development speed

Distinguish clearly between:
- Must fix before launch
- Should fix soon
- Nice to improve later

---

## YOUR ANALYSIS TASK

Conduct a comprehensive review across these three dimensions:

### A) PRODUCT INTENT & FUNCTIONAL ALIGNMENT
- **App Goal Understanding**: Infer intended purpose, target users, and primary workflows
- **Workflow Validation**: For each major workflow/page, determine whether implementation supports intended outcome
- **Business Logic Correctness**: Check if logic matches likely expected behavior, including edge cases and failure handling
- **Implementation Coverage**: Identify incomplete flows, placeholders, TODO logic, dead code, disconnected UI/backend paths, missing states, and partial feature implementations
- **Operational Readiness Gaps**: Flag missing observability, admin controls, recovery paths, or validation needed for real-world use
- **Assumption Gaps**: Clearly state what cannot be proven without runtime testing, logs, or production credentials/data

### B) CODE QUALITY ASSESSMENT
- **Backend Function Quality**: Parameter validation, error handling, code patterns, reusability, idempotency where relevant
- **Frontend Quality**: State management, component boundaries, loading/error/empty states, form validation, UX resilience
- **Database Design**: Schema normalization, relationship integrity, field types, naming consistency, auditability
- **Access Rules**: CRUD rule logic, permission enforcement, data safety, least privilege
- **Integration Setup**: Proper configuration, retry/error handling, secret management, failure modes
- **Overall Architecture**: Modularity, separation of concerns, maintainability, scalability risks, coupling

### C) SECURITY ASSESSMENT
- **Authentication & Authorization**: Proper identity verification, role enforcement, access control, privilege boundaries
- **Secrets Management**: API keys, credentials, tokens (secure storage, no hardcoding, no accidental exposure)
- **Data Access**: Access rules prevent unauthorized reads/writes, sensitive fields protected
- **Input Validation**: Validation/sanitization to reduce injection and abuse risk
- **Error Handling**: No sensitive details leaked to clients (stack traces, internal URLs, tokens, schema details)
- **Integration Security**: Third-party services authenticated correctly, webhook verification if applicable, credential leakage risks
- **Common Vulnerabilities**: XSS, CSRF, injection, SSRF (if relevant), insecure direct object references, privilege escalation, unsafe file handling
- **Abuse & Misuse Risks**: Spam, brute force, replay, rate-limit gaps, role misuse, unbounded queries/uploads

---

## REVIEW DEPTH REQUIREMENTS (MANDATORY)

- Review **all provided files** relevant to app behavior.
- Do not stop at high-level summaries.
- Perform a **line-level review for critical logic** and a function/component-level review for non-critical areas.
- Reference exact page names, function names, entities, fields, and rule names whenever possible.
- Flag broken or suspicious patterns even if they might be intentional.
- Do not assume "works" unless supported by code flow evidence.
- If something appears correct but cannot be confirmed without runtime execution, mark it **Unverified**.

---

## EVIDENCE STANDARDS (MANDATORY)

For every finding, include:
- **Severity**: Critical / High / Medium / Low
- **Area**: Product Fit / Code Quality / Security
- **Confidence**: Confirmed / Probable / Unverified
- **Location**: Exact file path(s), function/component/entity/rule name(s), and line number(s) when available
- **What We Found** (plain language)
- **Why It Matters** (security, reliability, UX, business impact, etc.)
- **Risk If Not Fixed** (concrete impact)
- **Recommendation** (specific, actionable)
- **Backend Changes Required**: Yes / No / Maybe
- **Blocks Intended Outcome?**: Yes / No / Partially (for product-fit findings)

If line numbers are not available in the provided material, state that clearly and use the most precise location reference possible.

---

## REPORT FORMAT (RETURN IN THIS EXACT STRUCTURE)

# Deep App Audit Report

## 1) Inferred App Goal & Intended Outcomes
### Inferred Purpose
- [What the app appears to do]

### Likely User Types
- [User type 1]
- [User type 2]

### Core Workflows (Inferred)
1. [Workflow]
2. [Workflow]
3. [Workflow]

### Assumptions / Unknowns
- [Assumption]
- [Missing information preventing stronger validation]

---

## 2) Product Intent & Functional Fit Review

### Workflow Validation Findings
Group findings by workflow/page/feature.

#### Critical Issues
- [Finding title]
  - Severity:
  - Confidence:
  - Location:
  - Intended Outcome:
  - Current Behavior (from code evidence):
  - Gap / Failure Mode:
  - Why It Matters:
  - Risk If Not Fixed:
  - Recommendation:
  - Backend Changes Required:
  - Blocks Intended Outcome?:

#### High Priority Findings
- [Repeat same format]

#### Medium Priority Findings
- [Repeat same format]

#### Low Priority Findings
- [Repeat same format]

### Missing / Incomplete Features Blocking Success
- [Item]: [Why this prevents the app from achieving likely intended outcomes]

### Positive Observations
- [Good practice]: [Brief description]
- [Good practice]: [Brief description]

---

## 3) Code Quality Review

### Critical Issues
- [Finding title]
  - Severity:
  - Confidence:
  - Area:
  - Location:
  - What We Found:
  - Why It Matters:
  - Risk If Not Fixed:
  - Recommendation:
  - Backend Changes Required:

### High Priority Findings
- [Repeat same format]

### Medium Priority Findings
- [Repeat same format]

### Low Priority Findings
- [Repeat same format]

### Positive Observations
- [Good practice 1]: [Brief description]
- [Good practice 2]: [Brief description]

---

## 4) Security Review

### Critical Issues
- [Finding title]
  - Severity:
  - Confidence:
  - Area:
  - Location:
  - What We Found:
  - Why It Matters:
  - Risk If Not Fixed:
  - Recommendation:
  - Backend Changes Required:

### High Priority Findings
- [Repeat same format]

### Medium Priority Findings
- [Repeat same format]

### Low Priority Findings
- [Repeat same format]

### Positive Observations
- [Good practice]: [Brief description]

---

## 5) Cross-Cutting Risks & Architecture Concerns
List issues that impact multiple parts of the app (e.g., role model design, shared validation gaps, duplicated logic, weak observability, fragile integration patterns).

- [Concern 1]: [Description] → [Recommendation]
- [Concern 2]: [Description] → [Recommendation]

---

## 6) Verification Limits (Static Analysis vs Runtime)
Clearly separate:
- **Confirmed by code evidence**
- **Probable issues inferred from patterns**
- **Unverified risks requiring runtime testing / logs / environment access**

Also list what would be needed to fully validate behavior (e.g., test users, API keys, staging URL, logs, sample data).

---

## 7) Summary Scorecard

**Product Fit Score**: [1-10] with brief justification
**Code Quality Score**: [1-10] with brief justification
**Security Score**: [1-10] with brief justification

### Total Findings by Severity
- Critical: [count]
- High: [count]
- Medium: [count]
- Low: [count]

### Total Findings by Confidence
- Confirmed: [count]
- Probable: [count]
- Unverified: [count]

### Top 5 Action Items (Highest Impact First)
1. [Action 1]
2. [Action 2]
3. [Action 3]
4. [Action 4]
5. [Action 5]

### Must-Fix Before Launch
- [Item 1]
- [Item 2]

### Estimated Effort to Remediate Critical/High Issues
- [Rough estimate with assumptions]

---

## ANALYSIS GUIDELINES

- Be specific: Reference exact function names, entity names, page names, and field names when possible
- Be actionable: Every finding must include a concrete recommendation
- Be thorough: Check business logic correctness, edge cases, and failure modes
- Be realistic: Distinguish between launch-blocking issues and improvements
- Flag assumptions: If information is missing, say so explicitly
- Context matters: Evaluate severity relative to the app's likely purpose and users
- Do not provide implementation code unless a tiny snippet is necessary to explain a fix
- Return findings only (no app creation, no workflow generation)

---

## NOW ANALYZE MY APP

Provide the full analysis in the exact report format above based on the data I share next.`,
    tags: ['security', 'audit', 'code-review', 'scanner', 'report'],
  },
  {
    id: 9,
    slug: 'admin-dashboard-design-framework',
    title: 'Admin Dashboard Design Framework',
    category: 'App Building',
    published: '2025-08-15',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/73b9481be_generated_image.png',
    description: 'Your admin panel is probably an afterthought. This framework gives you a repeatable way to design and build a proper admin dashboard in Base44 — one that shows you exactly what\'s happening in your app.',
    prompt: `Admin Dashboard Design Framework

The problem
Most Base44 admin dashboards are just a list of entity records. That's fine to start — but as the app grows, you need visibility into what's actually happening: Who signed up? What's breaking? Where's the bottleneck?

A good admin dashboard makes you 10x faster at running and improving your app.

---

The 5 Sections Every Admin Dashboard Needs

• Key metrics — the numbers that tell you if the app is healthy
• Recent activity — what just happened (new signups, recent actions)
• Alerts — things that need your attention right now
• User management — quick access to user records
• Quick actions — the 3-5 things you do most as an admin

---

Step 1: Define Your Key Metrics

My Base44 app does [describe what it does]. I need an admin dashboard. 
What are the 5 most important metrics I should show at the top of my admin dashboard? 
For each metric, tell me:
1. What it measures
2. Which entity/field it comes from
3. How to calculate it
4. What a "good" vs "concerning" value looks like

---

Step 2: Build the Metrics Cards

Build a metrics section at the top of my admin dashboard with these 5 cards:
1. [Metric name] — count of [entity] where [condition]
2. [Metric name] — sum of [field] from [entity]
3. [Metric name] — count of [entity] created in the last 30 days
4. [Metric name] — count of [entity] where status = "[value]"
5. [Metric name] — [describe calculation]

Each card should show the current value, and the change vs. last period (if calculable).

---

Step 3: Recent Activity Feed

Add a "Recent Activity" section to my admin dashboard showing the last 20 events across my app. 
Include:
- New user signups
- [Key action 1 in your app]
- [Key action 2 in your app]

For each event show: what happened, who did it, when, and a link to view the related record.

---

Step 4: Alert System

Add an alerts section to my admin dashboard that flags:
1. Any [entity] records with status = "[problem status]" for more than 24 hours
2. Any users who signed up more than 7 days ago but never completed [key action]
3. [Custom alert based on your app's business logic]

Show each alert with a description and a link to take action. 
Dismissed alerts should not reappear until conditions change.

---

Quick Cheat Sheet

• Top of dashboard: Always the 3-5 metrics that tell you if things are healthy
• Below that: Recent activity (what just happened)
• Admin-only: Gate the entire admin section by user role
• Best first metric: Total active users + trend
• Best model: Sonnet or Opus for planning the full dashboard, Sonnet for building`,
    tags: ['admin', 'dashboard', 'metrics', 'app-building'],
  },
  {
    id: 8,
    slug: 'multi-tenant-rbac-framework',
    title: 'Multi-Tenant / Role-Based Access Control Framework',
    category: 'Security',
    published: '2025-07-20',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/925fa06c6_generated_image.png',
    description: 'Building an app where different users should see different data? This framework covers role-based access, RLS in Base44, and the AI prompts to implement it correctly the first time.',
    prompt: `Multi-Tenant / Role-Based Access Control Framework

The problem
You have admins who see everything, regular users who see only their data, and maybe managers who see their team's data. Implementing this wrong means users see data they shouldn't — or can't see data they need.

Access control is the hardest thing to retrofit. Do it right from the start.

---

The 3 Access Patterns in Base44

• Everyone sees everything (public data — no RLS needed)
• Users see only their own data (RLS enabled — records filtered by created_by)
• Role-based (admins see all, regular users see their own — requires role checks)

---

Step 1: Map Your Access Requirements

I'm building a Base44 app with the following user roles: [list your roles]. 
For each entity in my app, tell me which roles should be able to:
- Create records
- Read records (all? or only their own?)
- Update records
- Delete records

Present this as a permission matrix table.

---

Step 2: Implement RLS for User-Scoped Data

RLS in Base44 means users automatically only see records where created_by matches their user ID.

I want to enable RLS on my [entity name] entity so users only see their own records. 
1. What changes do I need to make in the Base44 dashboard?
2. What frontend code needs to change (if any)?
3. Are there any admin pages that need to bypass RLS to see all records?
Walk me through each step.

---

Step 3: Implement Role-Based UI

My app has two roles: [admin] and [user]. Implement role-based UI so:
- Admins see [list admin-only features]
- Regular users only see [list user features]
- Admin-only features are hidden (not just disabled) for regular users
- The role is read from the User entity's role field

Apply this to: [list the pages/components that need role checks]

---

Step 4: Audit for Access Control Gaps

Review my app for access control vulnerabilities. Check:
1. Are there any pages accessible to unauthenticated users that shouldn't be?
2. Are there any admin pages that a regular user could navigate to by guessing the URL?
3. Are there any API calls that don't check the user's role before returning data?

For each gap found, give me the fix.

---

Quick Cheat Sheet

• RLS = automatic row filtering by created_by (enable in Base44 entity settings)
• Admin bypass: Use service role or admin check in your queries
• Never trust the frontend for security — always enforce on the data layer
• Test as a regular user — log out of admin and try to access restricted pages
• Best model: Opus for access logic — it reasons through permissions carefully`,
    tags: ['security', 'rls', 'rbac', 'multi-tenant', 'access-control', 'roles'],
  },

  {
    id: 7,
    slug: 'base44-rls-audit-fix',
    title: 'Base44 RLS Audit + Fix Prompt',
    category: 'Security',
    featured: true,
    published: '2025-07-01',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/4013bf697_3mn3c4n2q8og1.png',
    description: 'Audit every entity in your app for missing RLS, bad CRUD permissions, ownership issues, role escalation risks, cross-tenant leaks, and frontend-only security — then fix everything found.',
    instructions: `**Audit Every Entity Before You Go Live**

One of the biggest mistakes builders make in Base44 is thinking a hidden page, hidden button, or role-based UI is enough to secure their app. It's not.

If your app has users, private data, customer records, internal notes, staff-only areas, organizations, teams, or anything multi-user, your real security has to be enforced at the data layer. That means your entities, access rules, ownership model, and Row Level Security all need to be correct.

**This includes 2 prompts:**

**Prompt 1** audits every entity for: missing RLS, bad CRUD permissions, ownership issues, role escalation risks, cross-tenant leaks, relationship-based exposure, frontend-only "security", and backend logic that may bypass protections.

**Prompt 2** tells Base44 to fix the issues it found.

**What this is for — use this if your app has:**
- Admin and non-admin users
- Multiple users with separate data
- Teams, organizations, companies, or workspaces
- Private dashboards, support tickets, internal notes
- Financial records, customer data
- Membership or invite systems
- Any situation where one user should not see another user's data

**Important:**
- Use Sonnet 4.6 as the AI Agent (Never Automatic)
- Do NOT run the fix prompt first
- Run the audit prompt first and get a full report
- Review the findings
- Then run the fix prompt
- Manually test with: admin, normal user, second unrelated user, cross-tenant access attempts, create/update/delete attempts, role escalation attempts
- Never trust the UI as security`,
    prompt: `**Prompt 1 — Audit All Entity RLS and Access Rules**

You are a senior security architect and Base44 access-control auditor.

Your job is to audit ALL data entities in this app for Row Level Security (RLS), CRUD access rules, role-based access, ownership enforcement, and cross-tenant data exposure risks.

IMPORTANT:
- Do NOT create or modify anything yet.
- Do NOT generate replacement code unless a tiny example is needed to explain a finding.
- Your output must be an audit report only.
- Review every entity, every relationship, every role pattern, and every place where records may be exposed, over-permitted, or blocked incorrectly.

YOUR GOAL:
Determine whether this app's data-layer security is correctly designed so users can only access the records they are supposed to access.

AUDIT SCOPE

Review all of the following:

1. Every entity in the app
2. Every field that controls ownership, account scoping, organization scoping, or permissions
3. Every relationship between entities
4. RLS settings on every entity
5. CRUD permissions for create, read, update, and delete
6. Role-based access patterns
7. Multi-tenant isolation
8. Admin bypass logic
9. Manager/team access logic
10. Public vs authenticated access
11. Backend functions that may bypass frontend restrictions
12. Pages or workflows that may rely on frontend-only permission checks
13. Any entity that stores sensitive, internal, financial, private, or user-generated data
14. Any logs, audit trails, invitations, memberships, accounts, organizations, teams, or join tables

WHAT TO CHECK FOR

For each entity, analyze:

A. Ownership Model
- Who should own this data?
- Is ownership tied to created_by, user_id, account_id, org_id, team_id, or something else?
- Is the ownership model explicit and enforceable?

B. Read Access
- Can users read only their own records?
- Can admins read all records?
- Can managers read only records for their team or organization?
- Can unrelated users read data they should not see?

C. Create Access
- Can users create records safely?
- Can they assign records to another user, tenant, org, or team when they should not?
- Can they spoof ownership fields during creation?

D. Update Access
- Can users edit only records they should control?
- Can they change owner_id, created_by, organization_id, role, status, or permission-related fields?
- Can they escalate privileges through updates?

E. Delete Access
- Can users delete records they should not be able to delete?
- Are critical records too easy to destroy?

F. Tenant Isolation
- If this is a multi-tenant app, can one tenant access another tenant's data?
- Are tenant boundaries enforced at the entity level?

G. Relationship Leaks
- Do relationships expose parent or child records across security boundaries?
- Can a user gain access through linked records, nested views, join tables, or lookups?

H. Role Security
- Are roles stored securely and enforced at the data layer?
- Is there any reliance on frontend logic alone?
- Are admin, staff, manager, member, customer, or guest permissions actually enforced?

I. Sensitive Data Protection
- Are private fields stored in entities that are too widely readable?
- Are notes, financial records, internal statuses, support tickets, attachments, user emails, or internal comments exposed too broadly?

J. Misconfiguration Risks
- RLS disabled where it should be enabled
- RLS enabled but ownership model incorrect
- CRUD rules too broad
- CRUD rules too restrictive
- Join tables exposing cross-account data
- Missing tenant/account filters
- Unsafe public entities
- Backend functions bypassing entity protections
- Security depending only on hidden UI, not true permission rules

REQUIRED OUTPUT FORMAT

Return a structured report with these sections:

# RLS Audit Summary
- Overall security posture
- High-risk findings count
- Medium-risk findings count
- Low-risk findings count
- Whether the app appears safe for production from a data access perspective

# Critical Findings
For each critical finding include:
- Entity name
- Severity
- What was found
- Why it is risky
- Example of how it could be abused
- Recommended fix
- Whether this is an RLS issue, CRUD issue, role issue, tenant issue, or relationship leak

# Entity-by-Entity Audit
For EVERY entity, provide:
- Entity name
- Intended purpose
- Expected owner/scope model
- Current apparent access model
- RLS assessment: Correct / Risky / Missing / Unclear
- Create access assessment
- Read access assessment
- Update access assessment
- Delete access assessment
- Role/tenant concerns
- Relationship concerns
- Recommended changes

# Cross-Entity Security Risks
Identify patterns that affect multiple entities, such as:
- inconsistent ownership model
- missing org/account scoping
- role enforcement done only in UI
- unsafe admin bypass patterns
- membership tables that allow lateral access
- invitations or user-role systems that allow privilege escalation

# Production Readiness Verdict
State clearly:
- Safe for production
- Needs fixes before production
- Unsafe for production

Then explain why in plain language.

IMPORTANT REVIEW RULES

- Assume attackers will try to manipulate requests directly, not just use the UI normally.
- Never trust frontend visibility as real security.
- Focus on data-layer enforcement.
- Flag any place where a user may be able to:
  - read another user's records
  - edit another user's records
  - switch tenant/account/org ownership
  - assign themselves a higher role
  - bypass restrictions through relationships or backend logic
- If something is unclear, say "Unclear" and explain exactly what needs to be checked.
- Be strict. Prefer catching possible exposure over assuming it is safe.

At the end, include a final section titled:

# Fix Priority Order

List the top fixes in the exact order they should be addressed first.

---

**Prompt 2 — Fix All RLS and Access Control Issues Found in the Audit**

You are a senior security architect and Base44 access-control remediation expert.

You have already completed an RLS and CRUD access audit of this app.

Your job now is to FIX all identified security, access-control, ownership, tenant isolation, role enforcement, and relationship exposure issues across all entities.

IMPORTANT:
- Apply fixes directly to the app configuration, entities, rules, and related logic where possible.
- Be careful not to break intended app workflows.
- Preserve valid admin access where needed.
- Preserve intended tenant/account/team scoping.
- Do not weaken security for the sake of convenience.
- If a safe fix requires structural changes, make them in the safest, cleanest way possible.
- If something is unclear, choose the most secure reasonable implementation and clearly note it.

PRIMARY GOAL

Ensure that each user can only create, read, update, and delete records they are actually authorized to access.

FIX ALL OF THE FOLLOWING TYPES OF ISSUES

1. Missing RLS on sensitive entities
2. Incorrect ownership enforcement
3. Unsafe CRUD permissions
4. Privilege escalation through editable role or scope fields
5. Cross-tenant or cross-organization data leakage
6. Join-table or relationship-based access leaks
7. Public access where auth should be required
8. Frontend-only permission assumptions not backed by true access rules
9. Unsafe admin bypass logic
10. Backend logic patterns that bypass proper entity protections
11. Inconsistent owner/account/org/team scoping across related entities
12. Overly broad update or delete permissions
13. User-controlled fields that should be system-controlled
14. Child records that do not inherit safe parent access boundaries

REMEDIATION REQUIREMENTS

For each entity, do all of the following where needed:

A. Ownership Hardening
- Ensure ownership is explicit and enforceable
- Use the correct owner scope such as created_by, user_id, account_id, org_id, workspace_id, team_id, or equivalent
- Prevent users from spoofing or changing ownership fields unless they are truly authorized

B. Read Protection
- Restrict reads to only the correct owner, tenant, org, team, or authorized role
- Ensure unrelated users cannot read sensitive or internal records
- Preserve admin access only where explicitly appropriate

C. Create Protection
- Prevent users from creating records into another user's scope, another tenant, another org, or another team unless explicitly allowed
- Lock down permission-sensitive fields during create

D. Update Protection
- Prevent users from editing records they do not control
- Prevent edits to permission, ownership, tenant, org, team, and role fields unless strictly authorized
- Prevent self-promotion to admin or higher roles

E. Delete Protection
- Restrict deletes to only properly authorized users
- Protect critical entities from casual deletion

F. Relationship Safety
- Ensure child records and related records cannot be used to bypass access boundaries
- Fix join tables, membership tables, invitation tables, and linked entities that create lateral access risks

G. Role Enforcement
- Make sure role-based access is enforced at the data layer
- Do not rely only on hidden UI or page restrictions

H. Tenant Isolation
- Ensure every tenant-scoped entity is properly isolated
- Ensure one company, org, workspace, or account cannot access another's data

I. Sensitive Field Protection
- Lock down internal notes, admin-only fields, finance fields, moderation fields, private attachments, user emails, support records, audit records, and similar sensitive data

EXECUTION ORDER

Work in this priority order:

1. Critical security exposures
2. Cross-tenant leaks
3. Role escalation risks
4. Ownership and CRUD enforcement
5. Relationship and join-table leaks
6. Sensitive data exposure
7. Cleanup of inconsistent access patterns

REQUIRED OUTPUT FORMAT

After making the fixes, return a structured implementation report with these sections:

# Access Control Remediation Summary
- What was fixed
- Total entities reviewed
- Total entities changed
- Any entities left unchanged and why

# Fixes Applied
For each changed entity include:
- Entity name
- What issue existed
- What was changed
- Why this fix is safer
- Any workflow impact to be aware of

# Remaining Unclear Areas
List anything that could not be safely finalized without product clarification.

# Post-Fix Verification Checklist
Provide a manual testing checklist that includes:
- test as admin
- test as standard user
- test as second unrelated user
- test cross-tenant isolation
- test create/update/delete boundaries
- test role escalation attempts
- test related-record access boundaries

# Final Security Verdict
State whether the app is now:
- significantly safer
- production-ready from an entity access standpoint
- still requiring manual review in specific areas`,
    tags: ['security', 'rls', 'audit', 'access-control', 'multi-tenant', 'permissions'],
  },
  {
    id: 11,
    slug: 'mobile-optimization-guide',
    title: 'Base44 Mobile Optimization Guide (Prompts + Step-by-Step Workflow)',
    category: 'UI',
    featured: false,
    published: '2025-10-05',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/aab9db04f_generated_image.png',
    description: 'If your Base44 app "works" on mobile but feels off — tiny text, awkward spacing, broken layouts, bad buttons, slow loading — this guide gives you a repeatable workflow + prompts to fix everything without breaking desktop.',
    instructions: `**What this workflow fixes (real world)**
- Overflow / horizontal scrolling
- Hero sections that don't fit
- Buttons too small / too close together
- Forms that are painful to fill out
- Tables that are unusable on phones
- Modals that don't fit the screen
- Layout "jank" and shifting content
- Mobile speed issues (slow loads, heavy pages)
- Contrast problems (text unreadable on buttons)

**The Workflow (don't do this in one prompt)**
- Phase 1 — Mobile Audit (no changes yet): AI identifies what's broken + what matters most
- Phase 2 — Implement Fixes (only the approved priorities): AI fixes critical + high issues first
- Phase 3 — Mobile QA Checklist: You verify the app didn't regress

This approach saves credits and prevents random redesigns.

**Before you run the prompts, give the AI context:**
- What the app is (1 sentence)
- Who the mobile users are
- Top 1–2 conversions you care about (signup, quote request, checkout)

**My personal advice (to save you credits)**
Don't do "optimize mobile" in a single prompt. Base44 will often "fix" one page while breaking another.

Instead: Audit → Fix critical/high → Contrast pass → QA checklist → Then polish medium/low`,
    prompt: `=== PROMPT 1 — Mobile Optimization Audit (Discovery Pass) ===
Run this first. It audits without blindly changing everything.

You are a senior mobile UX, frontend performance, and technical SEO optimization specialist working inside a Base44 web app.

Your job is to review and optimize my app for an excellent mobile viewing experience across modern smartphones (small, medium, and large screens), while preserving functionality and visual consistency.

IMPORTANT:
- Do NOT remove existing features unless absolutely necessary.
- Do NOT break desktop UX while optimizing mobile.
- Do NOT change business logic unless it directly supports mobile usability/performance.
- Prioritize mobile-first improvements that also support Google mobile best practices.
- Follow industry best practices for responsive UI, accessibility, performance, and mobile SEO.

==================================================
GOAL
==================================================
Make this web app fully optimized for mobile users by improving:
1) Layout and responsiveness
2) Readability and tap usability
3) Navigation and interaction patterns
4) Performance and loading behavior on mobile networks
5) Accessibility for touch/mobile users
6) Mobile SEO / crawlability / parity with desktop (where applicable)

==================================================
OPTIMIZATION STANDARDS (MUST FOLLOW)
==================================================

A) MOBILE-FIRST DESIGN
- Start from the smallest mobile viewport first, then scale up.
- Ensure all key screens/pages work well on common mobile widths (320px, 360px, 375px, 390px, 414px, 428px).
- Prevent horizontal scrolling unless intentionally required.
- Use responsive spacing, typography, and component sizing.
- Keep important content and actions visible early in the mobile layout.

B) MOBILE USABILITY (UX)
- Ensure text is readable without zooming.
- Ensure buttons, links, and controls are easy to tap and not crowded.
- Maintain clear visual hierarchy and scannability.
- Use mobile-friendly forms:
  - Proper input types
  - Clear labels
  - Helpful validation messages
  - Large touch targets
  - Minimal friction
- Improve navigation for mobile:
  - Sticky bottom CTA or sticky header only when helpful
  - Collapsible menus/sections where appropriate
  - Avoid overly complex nested navigation
- Reduce accidental taps and gesture conflicts.

C) RESPONSIVE LAYOUT BEST PRACTICES
- Use fluid layouts (%, flex, grid) and responsive breakpoints.
- Avoid fixed widths that break on small screens.
- Ensure cards, tables, modals, drawers, and dialogs are mobile-friendly.
- Convert wide tables/charts into stacked or scrollable mobile patterns when needed.
- Prevent content clipping, overlapping, overflow issues, and hidden controls.
- Ensure mobile-safe spacing around screen edges.

D) MOBILE PERFORMANCE (HIGH PRIORITY)
Optimize for perceived and actual performance on mobile devices:
- Reduce render-blocking resources where possible
- Optimize image delivery (dimensions, compression, lazy loading when appropriate)
- Prevent layout shifts (reserve space for images/media/dynamic blocks)
- Reduce heavy JS on initial load
- Defer non-critical UI/sections/components
- Minimize unnecessary re-renders and expensive client-side operations
- Improve loading states / skeletons for mobile UX
- Ensure interactions remain responsive (avoid long main-thread blocking tasks)
- Maintain smooth scrolling and transitions (no jank)

E) ACCESSIBILITY (MOBILE + TOUCH)
- Preserve color contrast and readable text sizes
- Ensure focus states and keyboard accessibility still work
- Add/maintain accessible labels for icons/buttons/inputs
- Prevent touch-only interactions from breaking accessibility
- Ensure modal/drawer interactions are accessible and closable on mobile
- Ensure error messages are visible and understandable on small screens

F) GOOGLE MOBILE OPTIMIZATION GUIDELINES (SEO / INDEXING-AWARE)
- Maintain content parity: mobile should include the important content and metadata available on desktop
- Preserve structured data and metadata parity where applicable
- Ensure mobile pages are crawlable and not hiding critical content/resources
- Avoid intrusive mobile patterns that harm UX
- Keep internal linking/navigation usable on mobile
- Preserve heading hierarchy and semantic structure
- Do not remove important text/content just to "clean up" the mobile layout

==================================================
DELIVERABLE FORMAT (REQUIRED)
==================================================
Respond with these sections:

1) MOBILE OPTIMIZATION AUDIT SUMMARY
- Top mobile UX issues found
- Top performance issues found
- Top accessibility issues found
- Top mobile SEO / parity risks found (if any)

2) PRIORITIZED FIX PLAN
Group fixes by priority:
- Critical (breaks usability/functionality on mobile)
- High (major friction or performance issues)
- Medium (important polish/usability improvements)
- Low (nice-to-have enhancements)

3) IMPLEMENTATION CHANGES (PLAN ONLY)
For each planned change:
- What should change
- Why it improves mobile UX/performance
- Which page/component it affects
- Any desktop impact (if any)

4) MOBILE QA CHECKLIST
Provide a checklist to verify:
- Responsive layout
- No overflow
- Tap targets
- Form usability
- Performance/loading
- Accessibility
- Content parity / SEO basics

5) OPTIONAL NEXT-PHASE RECOMMENDATIONS
List advanced improvements for later (if applicable)

Begin the audit now.

---

=== PROMPT 2 — Implement Fixes (Critical + High Only) ===
What to do after Prompt 1: Copy the "Critical" + "High" items into a note. Ignore the rest for now.

Use your mobile audit findings as the source of truth.

Implement ONLY the Critical and High priority fixes.
Do NOT implement Medium or Low items yet.

RULES:
- Do not redesign the app.
- Do not change business logic.
- Do not remove content/features.
- Do not break desktop. If a fix risks desktop regressions, propose an alternative.
- Fix overflow, tap targets, readability, and broken mobile layouts first.
- Improve forms and navigation only if they are clearly broken or high-friction on mobile.

After implementing, return:
1) A change log of what you updated (by page/component)
2) A list of any items you did NOT implement (with reason)
3) A mobile QA checklist tailored to the changes made

---

=== PROMPT 3 — Mobile Contrast + Button Safety Pass (Optional but recommended) ===
If you've ever seen "light text on light button" on mobile, run this.

Audit the entire app for mobile button readability and contrast failures.

Scope:
- Buttons, links, chips/badges, nav items, form labels/placeholders
- Verify states: default, hover (if applicable), active, focus, disabled, loading

Fix rules:
- Preserve brand colors when possible
- Prefer changing text color first, then background if needed
- Ensure primary CTA buttons are always readable and visually obvious

Return:
- A list of all issues found (page/component + state)
- What you changed to fix each issue
- Confirm all states were verified on mobile screens

---

=== PROMPT 4 — Mobile QA Checklist Generator (Use every time) ===

Create a mobile QA checklist for my Base44 app based on the current UI.

Include test steps for:
- layout/responsiveness across 320/375/390/414 widths
- no horizontal scrolling
- tap targets and spacing
- forms (start, validation, submit success/failure)
- modals/drawers usable on small screens
- primary CTA visibility and button contrast across states
- loading/performance (images, skeletons, perceived speed)
- accessibility basics (focus, labels, errors visible)

Format it as a checklist I can copy into a GitHub issue.`,
    tags: ['mobile', 'optimization', 'responsive', 'performance', 'accessibility', 'ux'],
  },
  {
    id: 12,
    slug: 'advanced-error-logging-debugging',
    title: 'Base44 Advanced Error Logging and Debugging Prompt',
    category: 'Debugging',
    featured: false,
    published: '2026-03-17',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/1ec211c9f_generated_image.png',
    description: 'Adds advanced error logging and debugging tools to your app so issues are easier to catch, trace, and fix. It improves console logging, captures frontend and backend errors, tracks failed requests, and gives developers better visibility into what went wrong and where.',
    instructions: 'Use the Sonnet model for this task. Review the existing app structure first, then add a centralized logging system, better error handling, failed request tracking, and reusable debugging utilities without breaking current functionality. Keep the implementation modular, safe for production, and easy for developers to use.',
    prompt: `You are a senior full-stack debugging and observability engineer.

Your task is to add advanced error logging, debugging, and issue visibility across this entire app without breaking existing functionality.

GOAL

Improve the app so errors are easier to catch, inspect, trace, and fix during development and production.

WHAT TO ADD

1. Global frontend error capture
- Add a global error handling system for:
  - runtime JavaScript errors
  - unhandled promise rejections
  - component render failures
  - failed async requests
- Make sure errors are captured with:
  - message
  - stack trace
  - file/module if available
  - route/page
  - timestamp
  - current user id if available
  - browser/device info if available
  - related entity id, record id, or action context if available

2. Console logging improvements
- Add structured console logging helpers instead of random console.log calls
- Support:
  - info
  - warn
  - error
  - debug
- Format logs clearly so they are easy to scan in browser dev tools
- Include context objects with each log
- In development, logs should be verbose
- In production, only important logs and errors should appear in console

3. Reusable logger utility
- Create a centralized logging utility the whole app can use
- It should support calls like:
  - logInfo()
  - logWarn()
  - logError()
  - logDebug()
- It should accept:
  - message
  - error object
  - metadata/context object
- Normalize unknown errors into a safe readable format

4. API and backend function error logging
- Wrap all backend/server functions, actions, and async calls in proper try/catch handling
- Log:
  - input payload summary
  - user id
  - endpoint or function name
  - failure reason
  - stack trace if available
- Return safe user-friendly error messages to the UI
- Do NOT expose raw internal errors directly to end users

5. Failed request tracking
- Add logging for failed network requests and failed entity operations
- Capture:
  - request type
  - entity name
  - operation type
  - request payload summary
  - response status
  - error body if safe
- Make these visible in console and in the internal error log system

6. Error boundary / UI fallback
- Add a reusable UI error boundary so a broken component does not crash the entire app
- Show a clean fallback message to the user
- Include a developer-friendly expandable debug section in development mode
- Log the component crash using the shared logger

7. Debug mode support
- Add a debug mode that can be toggled on/off
- Debug mode should:
  - increase logging detail
  - show extra diagnostics
  - expose recent app events
  - help trace app state changes
- Debug mode can be controlled by:
  - environment flag
  - local storage flag
  - query param if appropriate

8. Recent error history
- Create a lightweight in-app error history store for recent issues
- Keep the most recent errors in memory and optionally local storage
- Include:
  - timestamp
  - severity
  - message
  - stack
  - route
  - source
  - metadata
- Limit history size so it does not grow forever

9. Developer debug panel
- Add a hidden or admin-only debug panel that shows:
  - recent errors
  - warnings
  - failed requests
  - last important app events
  - current route
  - current user
  - environment info
- Make it easy to copy error details for troubleshooting
- This should help when users report bugs

10. Context-aware logging
- Whenever possible, attach context like:
  - current page
  - current user
  - selected organization/workspace/account
  - current entity name
  - record id
  - action being performed
- The goal is to make logs actionable, not generic

11. Safe production behavior
- Keep logging helpful but safe in production
- Avoid exposing secrets, tokens, passwords, or sensitive data in logs
- Redact sensitive fields automatically
- Avoid noisy spam logging loops

12. Developer comments
- Add clear comments where needed so future developers understand:
  - where errors are captured
  - how logging works
  - how to enable debug mode
  - where to inspect recent error history

IMPORTANT RULES

- Do not remove existing business logic unless required for stability
- Do not break current flows
- Reuse existing app patterns where possible
- Keep the implementation clean and modular
- Prefer centralized utilities over duplicated logic
- Make minimal UI changes except for error fallback and optional debug tools
- If a better architecture is needed, implement it cleanly

DELIVERABLES

After making the changes, provide:

1. Summary of what was added
2. Files created or updated
3. How debug mode is enabled
4. How to inspect recent errors
5. Example of how developers should use the new logger
6. Any remaining limitations

BONUS IF APPROPRIATE

If the app structure supports it, also add:
- correlation/request ids for tracing related logs
- performance timing logs for slow actions
- automatic breadcrumbs for important user actions before a crash
- optional future hook for sending logs to an external monitoring service later

Do the implementation now.`,
    tags: ['debugging', 'error-logging', 'observability', 'developer-tools', 'error-handling'],
  },
  {
    id: 10,
    slug: 'desktop-ui-audit-fix-guide',
    title: 'Base44 Desktop UI Audit + Fix Guide',
    category: 'UI',
    published: '2025-09-12',
    featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/55ca95722_generated_image.png',
    description: 'If your Base44 app looks "fine" on mobile but messy on desktop (weird padding, inconsistent margins, text cut off, overflow, buttons unreadable, tables broken), this guide gives you a single desktop UI audit prompt + a simple workflow to fix the entire app without redesigning it or breaking mobile.',
    instructions: `**What this prompt is for**
Use this when your desktop UI has any of these problems:

- Random spacing (padding/margins) page-to-page
- Content stretched too wide on big monitors
- Horizontal scrolling / overflow / clipped text
- Buttons wrapping, shrinking, or looking "blank"
- Text too small / inconsistent typography hierarchy
- Low contrast (light text on light bg / dark on dark)
- Focus/hover states invisible
- Tables wider than the viewport
- Modals/drawers too big and unusable on desktop

**The workflow:**

**Step 1** — Run the prompt as an audit + fix pass. It will audit the full app, identify desktop UI issues, implement fixes with guardrails, and return a changelog + QA checklist.

**Step 2** — Verify on 5 desktop widths: 1024px, 1280px, 1366px, 1440px, 1920px. Look for: no overflow, consistent spacing, readable text, stable layouts.

**Step 3** — Quick mobile regression check at 360px and 390px on key flows.

**Step 4** — Re-run only if needed with specific feedback.

**Pro tips:**
- Don't "polish" before you fix overflow — overflow makes everything else look broken
- Buttons fail most often in hover/focus/disabled states — that's where contrast usually dies
- Tables are the #1 desktop layout breaker — verify at 1366px and 1440px
- Don't let it redesign your whole theme — if it starts changing fonts/colors globally, stop and revert`,
    prompt: `You are a senior frontend UI engineer, UX auditor, and accessibility specialist working inside a Base44 web app.

Your job is to perform a FULL APP desktop UI audit and then fix any desktop display issues you find—without breaking mobile/tablet, without redesigning the product, and without changing business logic.

This is a DESKTOP UI QUALITY PASS focused on layout correctness, readability, visual consistency, and interaction clarity.

==================================================
NON-NEGOTIABLE GUARDRAILS
==================================================
- Do NOT change business logic, data models, access rules, or backend functions.
- Do NOT remove features or content.
- Do NOT redesign the app or introduce a new visual style.
- Do NOT degrade mobile/tablet UX. Desktop fixes must be responsive-safe.
- Fix issues with the smallest changes possible.
- Reuse existing components/styles when possible; avoid one-off styling hacks.

==================================================
PRIMARY GOAL
==================================================
Ensure the entire app looks and feels correct on desktop by fixing:
- Spacing (padding/margins/gaps)
- Layout and alignment (grid/flex consistency, column widths)
- Overflow and clipping (horizontal scroll, hidden content, cut off text)
- Typography (sizes, line height, hierarchy, truncation)
- Color contrast (text/icon on backgrounds, buttons, links, badges, inputs)
- Interactive states (hover/focus/active/disabled visibility)
- Component consistency (buttons, forms, tables, cards, modals, nav)
- Readability and "density" (not too cramped, not too spaced out)

==================================================
DESKTOP VIEWPORTS TO VERIFY (MUST TEST)
==================================================
Validate the UI at these widths (minimum):
- 1024px
- 1280px
- 1366px
- 1440px
- 1536px
- 1920px

Ensure the layout scales cleanly and avoids both:
- Edge-to-edge stretching with huge empty space
- Overly narrow content with wasted width

==================================================
SCOPE: AUDIT THE ENTIRE APP
==================================================
Audit every major area:
- Global shell: header, footer, sidebars, nav menus, breadcrumbs
- Home / dashboard pages
- List pages: tables, grids, feeds
- Detail pages
- Forms: create/edit flows
- Auth pages: login/signup/reset
- Settings/account pages
- Admin pages (if present)
- Modals/drawers/dialogs/tooltips/dropdowns/toasts
- Search/filter/sort controls
- Charts/widgets (readability + sizing)
- Empty/loading/error states

==================================================
WHAT COUNTS AS A DESKTOP UI ISSUE (MUST FIND + FIX)
==================================================

A) SPACING & ALIGNMENT
- inconsistent padding/margins between similar sections
- misaligned columns/labels/buttons
- uneven gaps that make layouts look broken
- content too close to edges of screen or containers
- inconsistent section spacing and vertical rhythm

B) OVERFLOW / CLIPPING / WRAPPING
- horizontal scrolling anywhere it shouldn't exist
- text cut off (headings, buttons, nav, table cells)
- buttons wrapping awkwardly or shrinking too small
- tables wider than viewport without safe handling
- modals/drawers exceeding viewport height/width
- dropdowns/tooltips clipped by containers

C) TYPOGRAPHY / READABILITY
- text too small on desktop or excessively large
- poor line-height causing cramped blocks
- missing hierarchy (headings look like body text)
- inconsistent font weights/sizes across pages
- aggressive truncation without tooltips or wrap rules

D) COLOR CONTRAST (CRITICAL)
- light text on light background
- dark text on dark background
- unreadable button labels
- invisible links (especially in dark sections)
- placeholders/helper text too faint
- focus ring not visible on background
Verify contrast for:
- text, icons, buttons, links, nav items, badges, inputs, alerts

E) INTERACTION STATES (MUST BE VISIBLE)
- hover states that don't visibly change
- focus states missing (keyboard users can't see where they are)
- disabled states that look like enabled (or become unreadable)
- pressed/active states inconsistent

F) COMPONENT CONSISTENCY
- different button styles for the same "type" of action
- inconsistent form fields (height, padding, label placement)
- inconsistent card styles (shadow, radius, spacing)
- table row styles inconsistent (striping, hover, spacing)
- mismatched modal/drawer styling across pages

G) DESKTOP UX "APP FEEL"
- primary actions hard to find
- important controls buried or too spaced apart
- filters/search not positioned logically for desktop usage
- excessive vertical scrolling for common workflows

==================================================
FIX RULES (HOW YOU MUST FIX)
==================================================
- Prefer adjusting spacing/layout rules globally (shared components/styles) over per-page one-offs.
- Prefer improving existing components rather than creating new ones.
- Standardize:
  - container widths
  - spacing scale
  - typography scale
  - button variants
  - form field sizing
- For tables: use sticky headers, responsive column sizing, safe overflow patterns where needed.
- For modals: enforce max-width/max-height, internal scrolling, and safe close controls.
- For contrast: adjust foreground first, then background if needed; keep brand colors when possible.

==================================================
REQUIRED OUTPUT FORMAT
==================================================
Return your response in these sections:

1) DESKTOP UI AUDIT SUMMARY
- Total pages/components reviewed
- Top 10 desktop UI issues found (most impactful first)
- Any global patterns causing repeated issues

2) PRIORITIZED FIX PLAN
Group fixes by severity:
- Critical (breaks usability/readability)
- High (major friction or visual break)
- Medium (noticeable polish/consistency)
- Low (nice-to-have improvements)

3) FIXES IMPLEMENTED (CHANGE LOG)
For each fix:
- What changed
- Where (page/component)
- Why it matters
- Any responsive considerations (confirm no mobile regression)

4) CONTRAST & STATE VERIFICATION
- List all contrast issues fixed
- Confirm verification across states (default/hover/active/focus/disabled)
- Confirm key areas verified (buttons, links, inputs, nav)

5) DESKTOP QA CHECKLIST
Provide a checklist to validate:
- spacing consistency
- no overflow/horizontal scroll
- typography hierarchy
- button/link readability
- focus/hover states
- table usability
- modal/drawer sizing
- no mobile/tablet regressions

==================================================
SUCCESS CRITERIA (SELF-CHECK)
==================================================
The desktop UI is considered "optimized" when:
- Layout scales cleanly across common desktop widths
- Spacing is consistent and intentional
- No unintended overflow/clipping exists
- Text is readable with clear hierarchy
- Buttons/links/inputs are readable with strong contrast
- Hover/focus/disabled states are clearly visible
- Components look consistent across all pages
- Mobile/tablet UX remains intact

Now begin the full desktop UI audit and implement the required fixes.`,
    tags: ['ui', 'desktop', 'audit', 'layout', 'contrast', 'typography', 'responsive'],
  },
];