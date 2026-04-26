import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Returns one or more signed PDF download URLs for a paid prompt package order.
// Caller must be authenticated AND their email must match the order's email.
// Order must be a Prompt Package, payment_status === 'paid', and mode !== 'setup'.
//
// Pro bundle (kode-marketing-engine-pro) returns all 4 individual engine PDFs.
//
// Payload: { service_order_id: string }
// Response: { downloads: [{ slug, name, url, filename }] }

const PRO_SLUG = "kode-marketing-engine-pro";
const PRO_BUNDLE_SLUGS = [
    "kode-social-studio",
    "kode-email-engine",
    "kode-sms-engine",
    "kode-blog-engine",
];

function safeParseJSON(str) {
    if (!str) return {};
    try { return JSON.parse(str); } catch (_e) { return {}; }
}

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);

        const user = await base44.auth.me();
        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { service_order_id } = await req.json();
        if (!service_order_id) {
            return Response.json({ error: 'service_order_id is required' }, { status: 400 });
        }

        // Use service role to look up the order (user RLS may not allow read).
        const orders = await base44.asServiceRole.entities.ServiceOrder.filter({ id: service_order_id });
        const order = orders[0];
        if (!order) {
            return Response.json({ error: 'Order not found' }, { status: 404 });
        }

        // Email must match the buyer's email (admins can always download for support).
        const buyerEmail = (order.email || '').toLowerCase();
        const userEmail = (user.email || '').toLowerCase();
        if (user.role !== 'admin' && buyerEmail !== userEmail) {
            return Response.json({ error: 'Forbidden' }, { status: 403 });
        }

        if (order.payment_status !== 'paid') {
            return Response.json({ error: 'Order is not paid' }, { status: 403 });
        }

        // Parse metadata stored in `notes` (createSquareCheckout stuffs metadata JSON there).
        const meta = safeParseJSON(order.notes);
        const cartMode = meta?.mode; // 'diy' | 'setup'
        const slug = meta?.slug;
        const serviceType = (order.service_type || meta?.service_type || '').toLowerCase();

        const isPromptPackage = serviceType.includes('prompt package') || serviceType === 'prompt_package';
        if (!isPromptPackage) {
            return Response.json({ error: 'This order is not a prompt package' }, { status: 400 });
        }

        if (cartMode === 'setup') {
            return Response.json({
                error: 'This order is for done-for-you setup. We will install your package and follow up by email.',
                setup: true
            }, { status: 400 });
        }

        if (!slug) {
            return Response.json({ error: 'Package slug missing from order' }, { status: 400 });
        }

        // Determine which package PDFs to deliver.
        const slugsToDeliver = slug === PRO_SLUG ? PRO_BUNDLE_SLUGS : [slug];

        const downloads = [];
        for (const s of slugsToDeliver) {
            const assets = await base44.asServiceRole.entities.PromptPackageAsset.filter({ package_slug: s });
            const asset = assets[0];
            if (!asset || !asset.pdf_uri) {
                console.warn(`No PromptPackageAsset configured for slug ${s}`);
                continue;
            }
            const { signed_url } = await base44.asServiceRole.integrations.Core.CreateFileSignedUrl({
                file_uri: asset.pdf_uri,
                expires_in: 300, // 5 minutes
            });
            downloads.push({
                slug: s,
                name: asset.package_name || s,
                url: signed_url,
                filename: asset.pdf_filename || `${s}.pdf`,
            });
        }

        if (downloads.length === 0) {
            return Response.json({
                error: 'Your prompt package PDF is being prepared. Please check your email shortly.',
                pending: true
            }, { status: 404 });
        }

        return Response.json({ downloads });
    } catch (error) {
        console.error('getPromptPackageDownload error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});