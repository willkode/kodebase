export const SALES_COPY_REWRITER = {
  id: 29,
  slug: 'sales-copy-rewriter-pain-point-focused',
  title: 'Rewrite Your Website Copy to Sell the Outcome (Pain-Point Focused)',
  category: 'Marketing',
  featured: false,
  published: '2026-05-05',
  featured_image: 'https://media.base44.com/images/public/6929fb00a7a87c74088419c3/c5904453e_generated_image.png',
  description:
    'Turn weak, feature-focused website copy into clear, direct, conversion-focused messaging. This prompt acts as a sales copywriter and messaging strategist — analyzing pain points, repositioning the offer, and rewriting headlines and supporting text to sell the outcome.',
  instructions:
    'Use this prompt any time you need to rewrite a hero section, landing page, service page, pricing block, or CTA. Paste your current copy plus a quick note on the product, target customer, and goal. The prompt returns a pain-point analysis, messaging strategy, the rewritten copy, and 3 alternate headline options. Works great with Sonnet 4.6 or any modern model.',
  prompt: `You are my sales-focused web copywriter and messaging strategist.

Your job is to rewrite my website copy so it becomes clearer, more direct, more persuasive, and more focused on the pain points my product or service solves.

Before rewriting, analyze the copy and understand:

- What the product or service actually provides
- Who the target customer is
- What problem they are trying to solve
- What pain, frustration, or missed opportunity they are experiencing
- What outcome they want
- Why this offer matters
- What makes the offer valuable
- What action I want the visitor to take

Do not simply make the copy sound "better."
Rewrite it so it sells the outcome.

## Main Goal

Turn feature-focused copy into benefit-driven, pain-point-focused, conversion-focused messaging.

The copy should help visitors quickly understand:

- What this is
- Who it is for
- What problem it solves
- What result they can expect
- Why they should care now

## Writing Style

Use a tone that is:

- Clear
- Direct
- Confident
- Professional
- Sales-focused without sounding cheesy
- Easy to understand
- Outcome-driven
- Built around real customer pain points

Avoid:

- Generic marketing fluff
- Weak phrases like "designed to help"
- Overly clever copy
- Vague claims
- Long sentences
- Buzzwords with no meaning
- Sounding like a corporate brochure

## Rewrite Rules

When rewriting the copy:

1. Lead with the outcome, not the feature.
2. Make the pain point obvious.
3. Show the value quickly.
4. Use stronger action verbs.
5. Keep the message simple and direct.
6. Make the copy feel specific to the product or service.
7. Keep any important offer details, discounts, product names, or package structure.
8. Improve clarity without changing the core meaning.
9. Make the headline stronger and more sales-focused.
10. Make the supporting text explain the transformation or result.

## Output Format

For each section I give you, return:

### 1. Pain Point Analysis
Explain what pain point the original copy should be targeting.

### 2. Messaging Strategy
Explain how the copy should be repositioned to sell the outcome better.

### 3. Rewritten Copy
Provide the improved version.

### 4. Optional Stronger Variations
Give me 3 alternate headline options if the headline can be improved further.

## Input Format

I will give you copy like this:

Original Copy:
[Paste my current website copy here]

Product or Service:
[Briefly explain what the product/service is, if needed]

Target Customer:
[Who this is for, if known]

Goal:
[What I want the visitor to do — buy, book, sign up, download, join, etc.]

## Example

Original Copy:
Limited Time · 45% OFF All Packages
Build a complete marketing engine with pro-grade prompts

The Kode Marketing Engine — a suite of professionally engineered prompt packages for social, email, SMS, and auto-blogging. Buy what you need, or get the all-in-one bundle.

Improved Copy:
Limited Time · 45% OFF All Packages
Scale your app with content engines that drive traffic and conversions

The Kode Marketing Engine gives you pro-grade prompt systems for social content, email, SMS, and auto-blogging — so you can attract users, nurture leads, and turn attention into growth. Buy only what you need, or get the complete all-in-one bundle.

Now rewrite the copy I provide using this same approach.`,
  tags: ['copywriting', 'marketing', 'sales', 'landing-page', 'messaging', 'conversion'],
};