import { useState } from 'react';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, CONSULTATION_SERVICES, buildWhatsAppUrl } from '../lib/siteData';
import { submitInquiryEmail } from '../lib/formSubmit';
import { FeedbackState, FormFeedback } from '../components/FormFeedback';

export function ContactUsPage() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(CONSULTATION_SERVICES[0]);
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({ status: 'idle' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanMobile = mobile.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName || cleanMobile.length < 8 || !cleanEmail.includes('@') || !cleanMsg) {
      setFeedback({
        status: 'error',
        message: 'Please fill in your name, mobile number, valid email address, and message.',
      });
      return;
    }

    setFeedback({ status: 'sending', message: `Sending your message to ${CONTACT.email}...` });
    const result = await submitInquiryEmail({
      subject: `Contact Inquiry — ${service} (${cleanName})`,
      fields: {
        Full_Name: cleanName,
        Mobile: cleanMobile,
        Email: cleanEmail,
        Service: service,
        Message: cleanMsg,
      },
      whatsappText: `Contact Enquiry: ${service} | ${cleanName} (${cleanMobile}, ${cleanEmail}) | ${cleanMsg}`,
      emailBody: `Full Name: ${cleanName}\nMobile: ${cleanMobile}\nEmail: ${cleanEmail}\nService: ${service}\n\nMessage:\n${cleanMsg}`,
    });

    setFeedback({
      status: 'done',
      delivered: result.delivered,
      name: cleanName,
      summary: `Your message regarding ${service}`,
      emailHref: result.emailHref,
      whatsappHref: result.whatsappHref,
    });

    if (result.delivered) {
      setFullName('');
      setMobile('');
      setEmail('');
      setMessage('');
    }
  };

  return (
    <>
      <section className="bg-surface-dark text-on-surface-dark py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <p className="font-label text-label-sm text-primary-on-dark">Get In Touch</p>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark mt-1">
            Contact Us
          </h1>
          <p className="font-body text-body-lg text-text-muted-dark max-w-prose mt-2">
            Reach out directly by phone, WhatsApp, email, or send us a message below.
          </p>
        </div>
      </section>

      <section className="bg-surface-muted py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Contact Information & Office Location Card */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-surface rounded-md border border-border-subtle p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Contact Information
              </h2>

              <div className="flex items-start gap-gutter-sm">
                <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-label text-label-sm text-text-secondary">Phone Number</p>
                  <a
                    href={CONTACT.phoneHref}
                    className="font-title text-title-md text-on-surface hover:text-primary"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <MessageCircle
                  className="w-5 h-5 text-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-label text-label-sm text-text-secondary">WhatsApp</p>
                  <a
                    href={buildWhatsAppUrl('Hello Ritesh Saglani, I have an enquiry.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-title text-title-md text-primary hover:underline"
                  >
                    Chat on WhatsApp ({CONTACT.phoneDisplay})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <Mail className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-text-secondary">Email</p>
                  <a
                    href={CONTACT.emailHref}
                    className="font-title text-title-md text-primary hover:underline break-all"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-text-secondary">Office Address</p>
                  <p className="font-body text-body-md text-on-surface">{CONTACT.officeAddress}</p>
                </div>
              </div>
            </div>

            {/* Office Location Card */}
            <div className="rounded-md bg-surface-dark text-on-surface-dark border border-border-dark p-gutter-xl flex flex-col items-center justify-center text-center min-h-[220px] gap-gutter-sm">
              <div className="w-12 h-12 rounded-full bg-surface-elevated-dark border border-border-dark flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary-on-dark" aria-hidden="true" />
              </div>
              <p className="font-title text-title-lg text-on-surface-dark">
                Akshar Investment Care — Chandrapur
              </p>
              <p className="font-body text-body-sm text-text-muted-dark max-w-xs">
                CA Tower, near Arora Hospital, Jal Nagar Ward, Bazar Ward, Chandrapur, Maharashtra
                442402
              </p>
              <a
                href={CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-sm hover:bg-primary-hover transition-colors duration-150"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface rounded-md border border-border-subtle p-gutter-xl shadow-sm flex flex-col gap-gutter-md"
            >
              <h2 className="font-headline text-headline-md text-on-surface">Send Us a Message</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">Full Name</span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    placeholder="Enter your full name"
                    className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">Mobile Number</span>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    required
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">
                    Service Interested In
                  </span>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                  >
                    {CONSULTATION_SERVICES.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc === 'Loan Services'
                          ? 'Loan Services (Against Policy / MF / Home / LAP)'
                          : svc}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Message</span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Tell us how we can assist you..."
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                />
              </label>

              <FormFeedback state={feedback} />

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  className="px-gutter-xl py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 cursor-pointer"
                >
                  Send Message
                </button>
                <a
                  href={buildWhatsAppUrl('Hello Ritesh Saglani, I have an enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-3 rounded-sm border border-border-subtle bg-surface-muted text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-150"
                >
                  <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
