import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = await req.json();
    const {
      full_name = '',
      email = '',
      phone = '',
      company_name = '',
      service_type = '',
      source_page = '',
      lead_type = 'inquiry',
      estimated_value = null,
      urgency = 'medium',
      notes = '',
      form_data = {}
    } = payload;

    if (!email) {
      return Response.json({ error: 'Email is required' }, { status: 400 });
    }

    const nameParts = full_name.trim().split(/\s+/);
    const first_name = nameParts[0] || '';
    const last_name = nameParts.slice(1).join(' ') || '';
    const displayName = full_name.trim() || first_name;

    // 1. Find or create contact
    let contact;
    let isNew = false;

    try {
      const existing = await base44.asServiceRole.entities.CRMContact.filter({ email });
      if (existing && existing.length > 0) {
        contact = existing[0];
        await base44.asServiceRole.entities.CRMContact.update(contact.id, {
          last_contact_date: new Date().toISOString(),
          ...(company_name && !contact.company_name ? { company_name } : {}),
          ...(phone && !contact.phone ? { phone } : {}),
        });
      }
    } catch (err) {
      console.log('Filter failed, will create new contact:', err.message);
    }

    if (!contact) {
      isNew = true;
      contact = await base44.asServiceRole.entities.CRMContact.create({
        first_name,
        last_name,
        full_name: displayName,
        email,
        phone,
        company_name,
        status: 'prospect',
        relationship_temperature: 'warm',
        source: source_page || 'service form',
        source_page,
        last_contact_date: new Date().toISOString(),
      });
    }

    // 2. Create lead
    const lead = await base44.asServiceRole.entities.CRMLead.create({
      contact_id: contact.id,
      contact_name: displayName || contact.full_name || contact.first_name,
      company_name: company_name || contact.company_name || '',
      source: source_page || 'service form',
      source_page,
      service_of_interest: service_type,
      lead_type,
      estimated_value: estimated_value ? Number(estimated_value) : null,
      urgency,
      stage: 'new',
      temperature: 'warm',
      next_action: 'Review intake and respond',
      notes,
    });

    // 3. Log interaction
    const formSummary = Object.entries(form_data)
      .filter(([_, v]) => v)
      .map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`)
      .join('\n');

    await base44.asServiceRole.entities.CRMInteraction.create({
      contact_id: contact.id,
      contact_name: displayName || contact.full_name || contact.first_name,
      type: 'note',
      summary: `Service form submitted: ${service_type}\n\n${formSummary}`,
      outcome: 'Lead created — awaiting response',
      is_meaningful: true,
      followup_required: true,
      sentiment: 'positive',
    });

    return Response.json({
      success: true,
      contact_id: contact.id,
      lead_id: lead.id,
      is_new_contact: isNew,
    });

  } catch (error) {
    console.error('CRM intake error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});