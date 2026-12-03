/* Forwards an enquiry to Zoho CRM as a Lead.
 *
 * This runs on the server, after the enquiry is already saved in Payload.
 * That order matters: Zoho is the convenience, the database row is the
 * record. If Zoho is down, misconfigured or slow, the enquiry is still
 * captured and visible in the admin, and nothing the visitor sees changes.
 *
 * The IDs are not secrets. They identify the web form, and Zoho's own
 * generated HTML exposes them. They live in env so the form can be swapped
 * without a deploy.
 */

export type Enquiry = {
  name?: string
  email?: string
  phone?: string
  organisation?: string
  role?: string
  topic?: string
  sector?: string
  state?: string
  message?: string
  source?: string
}

const endpoint = process.env.ZOHO_ENDPOINT ?? 'https://crm.zoho.in/crm/WebToLeadForm'

export async function forwardToZoho(e: Enquiry, log?: { error: (m: string) => void }) {
  const formId = process.env.ZOHO_FORM_ID
  const orgId = process.env.ZOHO_ORG_ID

  if (!formId || !orgId) {
    log?.error('Zoho is not configured (ZOHO_FORM_ID / ZOHO_ORG_ID), so the enquiry was saved but not forwarded.')
    return { forwarded: false, reason: 'not-configured' as const }
  }

  const description = [
    e.topic && `Topic: ${e.topic}`,
    e.sector && `Sector: ${e.sector}`,
    e.state && `State: ${e.state}`,
    e.source && `Submitted from: ${e.source}`,
    e.message && `\n${e.message}`,
  ].filter(Boolean).join('\n')

  const body = new URLSearchParams({
    xnQsjsdp: formId,
    xmIwtLD: orgId,
    actionType: 'TGVhZHM=', // base64 "Leads"
    'Last Name': e.name ?? 'Unknown',
    Email: e.email ?? '',
    Phone: e.phone ?? '',
    Company: e.organisation ?? '',
    Designation: e.role ?? '',
    'Lead Source': 'Website',
    Description: description,
  })

  try {
    /* Zoho answers with a redirect to returnURL; we neither need nor follow it */
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      redirect: 'manual',
      signal: AbortSignal.timeout(8000),
    })
    return { forwarded: res.status < 500, status: res.status }
  } catch (err) {
    log?.error(`Zoho forward failed, enquiry is still saved in Payload: ${String(err)}`)
    return { forwarded: false, reason: 'request-failed' as const }
  }
}
