import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// RSS 2.0 feed for kodebase.us.
// Includes published BlogPosts and Agent Skills (from lib/agentSkillsData).

const SITE_URL = 'https://kodebase.us';
const FEED_TITLE = 'KodeBase — Blog & Agent Skills';
const FEED_DESCRIPTION =
  'Latest articles from the KodeBase blog and ready-to-use Agent Skills for your Base44 apps.';

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function cdata(str) {
  // Allow HTML inside <description> without escaping by wrapping in CDATA.
  // Close any stray CDATA terminator just in case.
  const safe = String(str || '').replace(/\]\]>/g, ']]]]><![CDATA[>');
  return `<![CDATA[${safe}]]>`;
}

function toRfc822(dateStr) {
  const d = dateStr ? new Date(dateStr) : new Date();
  if (isNaN(d.getTime())) return new Date().toUTCString();
  return d.toUTCString();
}

function buildBlogPostUrl(post) {
  const cat = (post.categories?.[0] || 'guides')
    .toLowerCase()
    .replace(/\s+&\s+/g, '-and-')
    .replace(/\s+/g, '-');
  return `${SITE_URL}/resources/${cat}/${post.slug}`;
}

// Inline copy of the Agent Skills directory (name, title, description, image).
// Mirrors lib/agentSkillsData.js so the RSS function stays self-contained
// (backend functions cannot import local frontend files).
const AGENT_SKILLS = [
  {
    name: 'bug-finder',
    title: 'Bug Finder',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/5dd06e6e1_generated_image.png',
    description:
      'Scans a Base44 app for broken flows, bad routes, failed forms, missing states, interface bugs, logic issues, and user-facing problems before launch.',
  },
  {
    name: 'seo-audit',
    title: 'SEO Audit',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0bb2b2eaf_generated_image.png',
    description:
      'Reviews public pages, metadata, headings, slugs, internal links, Open Graph tags, content structure, and Base44-specific SEO limitations.',
  },
  {
    name: 'mobile-optimization',
    title: 'Mobile Optimization',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/c06424ee9_generated_image.png',
    description:
      'Audits mobile and tablet layouts for spacing, responsiveness, touch targets, navigation, modals, forms, tables, and mobile conversion issues.',
  },
  {
    name: 'data-model-review',
    title: 'Data Model Review',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/030ac2d92_generated_image.png',
    description:
      'Reviews Base44 data entities, fields, relationships, ownership logic, duplicate data, unused entities, scalability risks, and permission concerns.',
  },
  {
    name: 'backend-function-review',
    title: 'Backend Function Review',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/601850417_generated_image.png',
    description:
      'Audits backend functions for authentication, permissions, input validation, service-role safety, error handling, logging, rate limits, and reliability.',
  },
  {
    name: 'automation-builder',
    title: 'Automation Builder',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/8b0e69e0d_generated_image.png',
    description:
      'Reviews or creates automations for onboarding, alerts, reminders, follow-ups, reports, support workflows, status changes, and admin notifications.',
  },
  {
    name: 'launch-readiness',
    title: 'Launch Readiness',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/6be3726c5_generated_image.png',
    description:
      'Checks whether a Base44 app is ready for real users by reviewing security, mobile, SEO, support, analytics, admin tools, onboarding, and core flows.',
  },
  {
    name: 'client-ready-app',
    title: 'Client-Ready App',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/40032659a_generated_image.png',
    description:
      'Audits or upgrades an app so it feels complete for paying clients, including admin tools, support, onboarding, analytics, documentation, and handoff readiness.',
  },
  {
    name: 'analytics-builder',
    title: 'Analytics Builder',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/1a651e1b3_generated_image.png',
    description:
      'Plans or builds analytics tracking for user behavior, conversions, feature usage, signups, drop-offs, engagement, retention, revenue, support, and errors.',
  },
  {
    name: 'error-tracking',
    title: 'Error Tracking',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/de00d4706_generated_image.png',
    description:
      'Adds or audits error tracking for frontend errors, backend failures, failed forms, failed automations, application programming interface issues, severity, status, and admin review.',
  },
  {
    name: 'documentation-generator',
    title: 'Documentation Generator',
    image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/bfd3e4d41_generated_image.png',
    description:
      'Scans the app and creates clear user guides, admin guides, feature docs, permission notes, troubleshooting docs, maintenance checklists, and client handoff notes.',
  },
];

function buildBlogItem(post) {
  const link = buildBlogPostUrl(post);
  const pubDate = toRfc822(post.created_date || post.updated_date);
  const descHtml = post.excerpt
    ? `<p>${escapeXml(post.excerpt)}</p>`
    : (post.content || '').slice(0, 600);
  const imageEnclosure = post.featured_image
    ? `\n    <enclosure url="${escapeXml(post.featured_image)}" type="image/jpeg" />`
    : '';
  const categories = (post.categories || [])
    .map((c) => `\n    <category>${escapeXml(c)}</category>`)
    .join('');

  return `  <item>
    <title>${escapeXml(post.title)}</title>
    <link>${escapeXml(link)}</link>
    <guid isPermaLink="true">${escapeXml(link)}</guid>
    <pubDate>${pubDate}</pubDate>
    <author>noreply@kodebase.us (${escapeXml(post.author || 'Will Kode')})</author>${categories}${imageEnclosure}
    <description>${cdata(descHtml)}</description>
  </item>`;
}

function buildAgentSkillItem(skill) {
  const link = `${SITE_URL}/learn/agent-skills#${encodeURIComponent(skill.name)}`;
  const pubDate = toRfc822(null); // no per-skill timestamp; use current time
  const desc = `<p>${escapeXml(skill.description)}</p>`;
  const imageEnclosure = skill.image
    ? `\n    <enclosure url="${escapeXml(skill.image)}" type="image/png" />`
    : '';
  return `  <item>
    <title>${escapeXml('Agent Skill — ' + skill.title)}</title>
    <link>${escapeXml(link)}</link>
    <guid isPermaLink="false">kodebase-agent-skill-${escapeXml(skill.name)}</guid>
    <pubDate>${pubDate}</pubDate>
    <category>Agent Skills</category>${imageEnclosure}
    <description>${cdata(desc)}</description>
  </item>`;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const blogPosts = await base44.asServiceRole.entities.BlogPost
      .filter({ status: 'published' }, '-created_date', 50)
      .catch(() => []);

    const items = [
      ...(blogPosts || []).filter((p) => p.slug).map(buildBlogItem),
      ...AGENT_SKILLS.map(buildAgentSkillItem),
    ];

    const lastBuildDate = toRfc822(null);

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escapeXml(FEED_TITLE)}</title>
  <link>${SITE_URL}</link>
  <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
  <description>${escapeXml(FEED_DESCRIPTION)}</description>
  <language>en-us</language>
  <lastBuildDate>${lastBuildDate}</lastBuildDate>
  <generator>KodeBase RSS</generator>
${items.join('\n')}
</channel>
</rss>`;

    return new Response(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('rss error:', error.message);
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${escapeXml(
        FEED_TITLE
      )}</title><link>${SITE_URL}</link><description>${escapeXml(
        FEED_DESCRIPTION
      )}</description></channel></rss>`,
      {
        status: 200,
        headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
      }
    );
  }
});