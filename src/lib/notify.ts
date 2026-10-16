// Email alerts for new public form submissions, sent via the Resend HTTP API.
//
// Needs RESEND_API_KEY, NOTIFY_EMAIL_TO and NOTIFY_EMAIL_FROM (an address on a
// domain verified in Resend). If any is missing, alerts are skipped with a
// warning. Never throws: the submission is already saved, so a failed email
// must not fail the request.

const RESEND_ENDPOINT = 'https://api.resend.com/emails';

type Fields = Record<string, string | null | undefined>;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function notifyNewSubmission(options: {
  subject: string;
  fields: Fields;
  replyTo?: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  const from = process.env.NOTIFY_EMAIL_FROM;

  if (!apiKey || !to || !from) {
    console.warn('Email notification skipped: RESEND_API_KEY, NOTIFY_EMAIL_TO or NOTIFY_EMAIL_FROM is not set');
    return;
  }

  const rows = Object.entries(options.fields).filter(
    (entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1].trim() !== ''
  );

  const text = rows.map(([label, value]) => `${label}:\n${value}`).join('\n\n');
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="vertical-align:top;font-weight:bold;white-space:nowrap">${escapeHtml(label)}</td>` +
        `<td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
    )
    .join('')}</table>`;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: to.split(',').map((address) => address.trim()),
        subject: options.subject,
        text,
        html,
        ...(options.replyTo && { reply_to: options.replyTo }),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error('Email notification failed:', response.status, await response.text());
    }
  } catch (error) {
    console.error('Email notification failed:', error);
  }
}
