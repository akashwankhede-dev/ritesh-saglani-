import { CONTACT, buildMailtoUrl, buildWhatsAppUrl } from './siteData';

export interface InquirySubmissionResult {
  delivered: boolean;
  emailHref: string;
  whatsappHref: string;
}

export async function submitInquiryEmail(options: {
  subject: string;
  fields: Record<string, string>;
  whatsappText: string;
  emailBody: string;
}): Promise<InquirySubmissionResult> {
  const emailHref = buildMailtoUrl(options.subject, options.emailBody);
  const whatsappHref = buildWhatsAppUrl(options.whatsappText);

  try {
    const response = await fetch(CONTACT.formSubmitUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: options.subject,
        _template: 'table',
        _captcha: 'false',
        ...options.fields,
      }),
    });

    if (!response.ok) {
      return { delivered: false, emailHref, whatsappHref };
    }
    return { delivered: true, emailHref, whatsappHref };
  } catch {
    return { delivered: false, emailHref, whatsappHref };
  }
}
