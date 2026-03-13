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

    // 1. Find or create contact
    const existingContacts = await base44.asServiceRole.entities.CRMContact.filter({ email });
    let contact;

    const nameParts = full_name.trim().split(/\s+/);
    const first_name = nameParts[0] || '';
    const last_name = nameParts.slice(1).join(' ') || '';

    if (existingContacts.length > 0) {
      contact = existingContacts[0];
      // Update last contact date
      await base44.asServiceRole.entities.CRMContact.update(contact.id, {
        last_contact_date: new Date().toISOString(),
        // Update company if we have it and they don't
        ...(company_name && !contact.company_name ? { company_name } : {}),
        // Update phone if we have it and they don't
        ...(phone && !contact.phone ? { phone } : {}),
      });
    } else {
      contact = await base44.asServiceRole.entities.CRMContact.create({
        first_name,
        last_name,
        full_name: full_name.trim(),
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
      contact_name: full_name.trim() || contact.full_name || contact.first_name,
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
      contact_name: full_name.trim() || contact.full_name || contact.first_name,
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
      is_new_contact: existingContacts.length === 0,
    });

  } catch (error) {
    console.error('CRM intake error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});