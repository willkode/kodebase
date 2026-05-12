# KodeBase — Content Knowledge Base

> A single reference for every piece of content KodeBase produces, where it lives, who manages it, how it's published, and how it shows up on the public site.

Last updated: 2026-05-12
Owner: Will Kode (`iamwillkode@gmail.com`)
Site: https://kodebase.us

---

## 1. Content at a Glance

| Content Type | Entity | Public Route(s) | Admin Page | Publishing Cadence |
|---|---|---|---|---|
| Blog posts | `BlogPost` | `/Resources`, `/resources/:category/:slug`, `/BlogPostDetail` | `/AdminBlogPosts` | **4 / day** (auto-scheduled at 8am, 10am, 3pm, 6pm CT) |
| Videos | `Video` | `/Videos`, `/streams` | `/AdminVideos` | Manual, as released on YouTube |
| Events / Live streams | `Event` | `/events` | `/AdminEvents` | Manual |
| Prompt library (free) | `APIPrompt` | `/PromptLibrary`, `/prompts/:slug`, `/APILibrary` | `/admin/prompt-packages` (related), Admin tools | Manual |
| Prompt packages (paid) | (static lib) | `/services/prompt-packages`, `/services/prompt-packages/:slug` | `/AdminPromptPackages` | Manual |
| Knowledge base | `KnowledgeBaseArticle` | (internal / admin) | `/admin/knowledge-base` | Generated on demand |
| Newsletter broadcasts | `NewsletterBroadcast` | (email) | `/admin/newsletter` | Manual + automated monthly recap |
| Premium apps | `PremiumApp` | `/premium-apps` | (admin) | Manual |
| Services (static) | n/a (page-based) | `/services/*` | (code) | Edited in code |
| Portfolio | (static) | `/portfolio` | (code) | Edited in code |
| Gallery | (static) | `/gallery` | (code) | Edited in code |
| Contest submissions | `AppIdeaContestSubmission` | `/contest` | `/admin/contest-submissions` | User-submitted |

---

## 2. Blog Posts

### Entity: `BlogPost`
Fields: `title`, `slug`, `categories[]`, `tags[]`, `prompt`, `content` (HTML), `excerpt`, `featured_image`, `meta_title`, `meta_description`, `og_image`, `status` (`draft` / `scheduled` / `published`), `scheduled_publish_date`, `author` (default "Will Kode"), `read_time`, `views`.

### Where it appears
- **Index**: `/Resources` — public blog index, filtered to `status === 'published'`.
- **Detail**: `/resources/:category/:slug` (canonical) and `/BlogPostDetail?slug=…` (legacy).
- **Sidebar widgets** show the most recent published posts (see `components/blog/BlogSidebarRecentPosts`).
- **Sitemap**: every published post is automatically added to `/functions/sitemap` (dynamic XML).

### Admin
- `/AdminBlogPosts` — list, create, edit, delete, schedule, batch-generate from AI ideas.
- AI generation: `generateBlogPostIdeas` → `scheduleBlogPostsBatch` (or `generateBlogPostFromIdea` for one-off).

### Scheduling & publishing
- **4 posts per day max**, slots at **8:00 AM, 10:00 AM, 3:00 PM, 6:00 PM CT** (DST-aware).
- Defined in `functions/scheduleBlogPostsBatch.js` → `SLOT_HOURS = [8, 10, 15, 18]`.
- Slots auto-fill into the next available open slot, skipping already-booked dates and past times.
- **Automation: "Auto-publish Scheduled Blog Posts"** runs every 15 minutes and flips any `status='scheduled'` post whose `scheduled_publish_date` has passed to `status='published'`.
  - Function: `publishScheduledBlogPosts`
  - Currently: **inactive/active toggle in the Automations panel** — confirm it's ON before scheduling.
- Sitemap reflects published posts on the next request (cached 1 hour).

### Categories used (most common)
Vibe Coding, AI Development, AI Tools, Software Development, Business Technology, Custom Software, Guides, Beginners, Marketing, Security.

---

## 3. Videos

### Entity: `Video`
Fields: `title`, `category`, `tags[]`, `youtube_url`, `cover_image`, `status` (`draft` / `published`).

### Where it appears
- **Index**: `/Videos` — filtered to `status === 'published'`.
- **Past streams**: `/streams` — historical live stream replays.
- **Home page**: `components/home2/v2/V2Videos` pulls the latest published videos for the homepage.

### Admin
- `/AdminVideos` — add YouTube URL + cover image, set category/tags, publish.

### Publishing
- Manual. Add the entry after the YouTube video is live.
- Categories include: `Live Build`, `Tutorial`, `Workshop`, `Q&A`.

---

## 4. Events / Live Streams

### Entity: `Event`
Fields: `title`, `subtitle`, `date` (YYYY-MM-DD), `time` (e.g. "10:00 AM CST"), `location` (default "YouTube Live"), `type` (`Live Build` / `Q&A` / `Workshop` / `Tutorial`), `image`, `featured_image`, `stream_url`, `status` (`upcoming` / `live` / `completed` / `cancelled`).

### Where it appears
- **Index**: `/events` — upcoming, live, and completed events.
- **Home page**: upcoming events featured in `components/home2/v2/V2Hero` and related sections.
- **Footer / popup**: stream reminder modal (`components/home/StreamReminderModal`).

### Admin
- `/AdminEvents` — create, edit, set status, upload artwork.

### Reminders
- Users can opt in via `EventReminder` (entity).
- **Automation: `sendEventReminders`** — sends day-before, 1-hour-before, 5-min-before, and live notifications.

---

## 5. Prompt Library (Free)

### Entity: `APIPrompt`
Fields: `title`, `slug`, `description`, `instructions`, `prompts` (the actual prompt content), `category`, `tags[]`, `featured_image_url`, `is_featured`.

### Where it appears
- **Index**: `/PromptLibrary` (primary), legacy `/APILibrary`.
- **Detail**: `/prompts/:slug`.
- **Home page**: latest prompts surfaced via `components/home2/v2/V2PromptLibrary`.
- **Sitemap**: every prompt automatically included.

### Admin
- Managed through admin tools (`/Admin`) — there's no dedicated `/AdminPrompts` page; entries are added directly via the SDK or admin UI.

### Categories
Systems, Marketing, Onboarding, CRM, Affiliate, QA, Pre-Launch, Support, Billing, etc.

### Notable big-system prompts
- `Complete Support Ticket System` — 14-prompt series
- `Lightweight Blog System`
- `Internal CRM System`
- `Affiliate System`
- `Conversion Intelligence System`
- `Pre-Launch QA Audit`
- `Sales Copy Rewriter`
- `Billing & Account Operations`
- `Onboarding & Retention`
- `Unused Items Audit`

These are also mirrored as JS modules under `lib/prompts/*.js` for use inside admin UI.

---

## 6. Prompt Packages (Paid)

Static catalog defined in `lib/promptPackages.js` with detail data in `lib/promptPackageDetails/*`.

### Where it appears
- **Index**: `/services/prompt-packages`
- **Detail**: `/services/prompt-packages/:slug`
- **Home page**: `components/prompt-packages-redesign/PPPackagesGrid`

### Current packages
- KodeBlog Engine
- KodeEmail Engine
- KodeSMS Engine
- KodeSocial Studio
- KodeMarketing Engine PRO

### Admin
- `/admin/prompt-packages` — view orders, downloads.
- `PromptPackageAsset` entity stores download bundles.
- Checkout: Stripe (`createCheckout`) → success page delivers `getPromptPackageDownload` signed URL.

---

## 7. Knowledge Base Articles

### Entity: `KnowledgeBaseArticle`
Fields: `title`, `slug`, `category`, `summary`, `content` (markdown), `source_entities[]`, `source_count`, `tags[]`, `generation_batch_id`.
RLS: admin-only.

### Where it appears
- **Admin only**: `/admin/knowledge-base`.
- Not publicly indexed.

### How it's generated
- Backend function `generateKnowledgeBase` scans the app's entities and generates summary articles in batches.

---

## 8. Newsletter

### Entities
- `NewsletterSubscriber` — synced bi-directionally with the Resend "KodeBase" audience.
- `NewsletterBroadcast` — sent email campaigns (subject, HTML body, status, counts).

### Where it appears
- **Signup**: footer (`components/FooterSubscribe`), popup (`components/NewsletterPopup`), blog sidebar (`components/blog/BlogSidebarNewsletter`).
- **Admin**: `/admin/newsletter` — compose, preview, send broadcasts.
- **Popup preview**: `/admin/newsletter-popup-preview`.

### Cadence
- **Monthly "What's New" recap** — automated, sent on the 2nd of each month at 9:35 AM CT via `sendMonthlyUpdateNewsletter`.
- Ad-hoc broadcasts via admin.
- Abandoned-cart reminders: `sendAbandonedCartReminders` (currently inactive; runs hourly when on).

### Sync
- Entity automation **"Sync NewsletterSubscriber → Resend KodeBase Audience"** — every create/update/delete is mirrored to Resend via `syncSubscriberToResend`.
- Users joining the app are auto-synced via `UserNewsletterSync` (frontend mount) → `syncUserToNewsletter`.

---

## 9. Premium Apps

### Entity: `PremiumApp`
Production-ready apps for sale.

### Where it appears
- `/premium-apps` (public catalog).
- Linked from Products dropdown in the nav.

### Checkout
- Stripe (`createCheckout` / `createProSubscription` for Pro membership).

---

## 10. Services (Static Pages)

Services live as React pages, not entities. The catalog is also reflected in the nav and `/services` hub.

| Service | Route | Notes |
|---|---|---|
| Kode Sessions | `/services/kode-sessions` | 1-on-1 expert sessions |
| ER Service | `/services/er-service` | Emergency app repair |
| Security Audit + Fix | `/services/security-audit` | Full security review |
| SEO Audit | `/services/seo-audit` | SEO review |
| Sentinel Pro | `/services/sentinel-pro` | Premium monitoring |
| KodeCare | `/services/kodecare` | Monthly retainer |
| Hire Me | `/services/hire-me` | Custom project work |
| Go To Market | `/services/go-to-market` | Launch package |
| Social Media Command Center | `/services/social-media-command-center` | AI social media |
| Prompt Packages | `/services/prompt-packages` | Paid prompt bundles |

Service orders saved to `ServiceOrder` entity. Payment via Stripe Checkout (`createCheckout`) or Square (`createSquareCheckout`).

---

## 11. Portfolio & Gallery

Static React pages:
- `/portfolio` — past client work
- `/gallery` — visual showcase

Content lives in code under `components/gallery/*` and `pages/Portfolio.jsx`. Updates require a code change.

---

## 12. Pro Membership & Specials

- `/pro-membership` — Pro tier landing page.
- `/specials` — time-limited promo offers.
- Pro tier tracked on `UserCredits` (`plan`, `subscription_status`, `lifetime`).
- Checkout: `createProSubscriptionPublic`, `createProLifetimeCheckoutPublic`, `claimProMembership`.

---

## 13. CRM Content (Internal)

Not public-facing, but worth knowing:
- `CRMContact`, `CRMCompany`, `CRMLead`, `CRMOrder`, `CRMInteraction`
- Admin routes under `/crm/*`
- Order payment status synced from Stripe/Square webhooks.

---

## 14. Conversion Intelligence (Internal)

- Tracks page views, sessions, funnels, goals.
- Entities: `UserEvent`, `UserSession`, `PagePerformance`, `ConversionGoal`, `FunnelDefinition`, `CIRecommendation`, `CISettings`.
- Admin: `/admin/conversion-intelligence/*`
- **Automation: Weekly Conversion Intelligence Analysis** — Mondays 7am CT, function `generateConversionRecommendations`.

---

## 15. Sitemap & SEO

### Sitemap
- **Live dynamic XML**: `/functions/sitemap` — combines static routes + every published `BlogPost` + every `APIPrompt`.
- Cached 1 hour (`Cache-Control: max-age=3600`).
- New posts/prompts appear automatically on the next request.

### Static fallback
- `public/sitemap.xml` — manual snapshot used only if the dynamic endpoint isn't hit.

### Audit
- **Automation: "Daily Sitemap Audit (4am CT)"** — compares live vs. static and emails `will@kodebase.us` a drift report. Does **not** auto-update the static file.

### SEO config
- Page-level metadata: `PageSEO` entity (per-page overrides).
- Defaults & route registry: `components/seo/seoConfig.js`.
- Global SEO component: `components/SEO.jsx` (uses react-helmet-async).
- Schema markup: `components/SchemaMarkup` + `components/seo/*Schema` (Organization, Article, Event, Product, FAQ, Software App, Service, Video, Breadcrumb).

---

## 16. Affiliate Content

- Public pages: `/affiliate`, `/affiliate/signup`, `/affiliate/dashboard` (auth-gated)
- Admin: `/admin/affiliates`, `/admin/affiliates/:id`, `/admin/affiliates/payouts`
- Entities: `Affiliate`, `AffiliateClick`, `AffiliateReferral`, `AffiliateConversion`, `AffiliatePayout`, `AffiliateSettings`
- Tracking: `lib/affiliateTracking.js`, function `trackAffiliateClick`
- Monthly payouts: `generateMonthlyAffiliatePayouts`

---

## 17. Reports & Automations Summary

| Automation | Cadence | Function |
|---|---|---|
| Auto-publish Scheduled Blog Posts | Every 15 min | `publishScheduledBlogPosts` |
| Daily Sitemap Audit | Daily 4am CT | `auditSitemap` |
| Daily KodeBase Business Summary | Daily 6am CT | `sendDailyBusinessSummary` |
| Weekly Conversion Intelligence | Mondays 7am CT | `generateConversionRecommendations` |
| Monthly "What's New" Newsletter | 2nd of month, 9:35am CT | `sendMonthlyUpdateNewsletter` |
| Sync Subscriber → Resend | On `NewsletterSubscriber` create/update/delete | `syncSubscriberToResend` |
| Abandoned Cart Reminders | Hourly (when active) | `sendAbandonedCartReminders` |
| Event Reminders | (triggered) | `sendEventReminders` |
| Publish Scheduled Social Posts | Every 5 min (when active) | `publishScheduledPosts` |

---

## 18. Content Creation Checklist (Blog example)

1. Open `/AdminBlogPosts`.
2. Use **"Generate Ideas with AI"** → produces a list of title + description + category + tags.
3. Use **"Schedule Batch"** → calls `scheduleBlogPostsBatch`, which:
   - Reserves the next 4-per-day open slots (8am / 10am / 3pm / 6pm CT)
   - Generates HTML content via LLM
   - Generates a featured image
   - Creates the post with `status='scheduled'`
4. Every 15 min, `publishScheduledBlogPosts` flips due posts to `published`.
5. Within ~1 hour, the post appears in `/functions/sitemap`.
6. The next monthly recap newsletter (2nd of the month) automatically includes new posts from the prior 30 days.

---

## 19. Quick File Map

- Blog: `functions/scheduleBlogPostsBatch.js`, `functions/publishScheduledBlogPosts.js`, `functions/generateBlogPostIdeas.js`, `functions/generateBlogPostFromIdea.js`, `pages/AdminBlogPosts.jsx`, `pages/Resources.jsx`, `pages/BlogPostDetail.jsx`
- Videos: `pages/AdminVideos.jsx`, `pages/Videos.jsx`, `pages/Streams.jsx`
- Events: `pages/AdminEvents.jsx`, `pages/Events.jsx`, `functions/sendEventReminders.js`
- Prompts: `pages/PromptLibrary.jsx`, `pages/PromptDetail.jsx`, `lib/promptData.js`, `lib/prompts/*.js`
- Prompt packages: `lib/promptPackages.js`, `lib/promptPackageDetails/*`, `pages/services/PromptPackagesPage.jsx`, `pages/services/PromptPackageDetail.jsx`
- Newsletter: `pages/AdminNewsletter.jsx`, `functions/sendNewsletterBroadcast.js`, `functions/sendMonthlyUpdateNewsletter.js`, `functions/syncSubscriberToResend.js`
- Sitemap: `functions/sitemap.js`, `functions/auditSitemap.js`, `public/sitemap.xml`
- SEO: `components/SEO.jsx`, `components/seo/seoConfig.js`, `components/SchemaMarkup.jsx`

---

End of document.