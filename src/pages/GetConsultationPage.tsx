import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  CONTACT,
  CONSULTATION_SERVICES,
  IMAGES,
} from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';
import { submitInquiryEmail } from '../lib/formSubmit';
import { SafeImage } from '../components/SafeImage';

const STEPS = [
  { id: 1, label: '1. Personal' },
  { id: 2, label: '2. Service' },
  { id: 3, label: '3. Details' },
  { id: 4, label: '4. Schedule' },
] as const;

interface GetConsultationPageProps {
  initialService?: string;
}

export function GetConsultationPage({ initialService }: GetConsultationPageProps) {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(CONSULTATION_SERVICES[0]);
  const [requirements, setRequirements] = useState('');
  const [channel, setChannel] = useState('Phone Call');
  const [timeSlot, setTimeSlot] = useState('Morning (10 AM – 1 PM)');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    delivered: boolean;
    emailHref: string;
    whatsappHref: string;
  } | null>(null);

  useEffect(() => {
    if (initialService) {
      const normalized = initialService.toLowerCase();
      const matched = CONSULTATION_SERVICES.find(
        (svc) => svc.toLowerCase() === normalized || svc.toLowerCase().includes(normalized)
      );
      if (matched) {
        setService(matched);
      }
    }
  }, [initialService]);

  const goNext = (targetStep: number) => {
    setError(null);
    if (step === 1) {
      if (!fullName.trim() || phone.trim().length < 8 || !email.trim().includes('@')) {
        setError('Please enter your full name, a valid mobile number, and a valid email address.');
        return;
      }
    }
    if (step === 3 && !requirements.trim()) {
      setError('Please share a brief overview of your requirement so we can prepare.');
      return;
    }
    setStep(targetStep);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!fullName.trim() || phone.trim().length < 8 || !email.trim().includes('@')) {
      setStep(1);
      setError('Please complete your personal details first.');
      return;
    }
    if (!requirements.trim()) {
      setStep(3);
      setError('Please share a brief overview of your requirement.');
      return;
    }

    setSubmitting(true);
    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanReq = requirements.trim();

    const result = await submitInquiryEmail({
      subject: `Consultation Request — ${service} (${cleanName})`,
      fields: {
        Full_Name: cleanName,
        Mobile: cleanPhone,
        Email: cleanEmail,
        Service: service,
        Requirements: cleanReq,
        Preferred_Channel: channel,
        Time_Slot: timeSlot,
      },
      whatsappText: `Consultation Brief:\nName: ${cleanName}\nPhone: ${cleanPhone}\nEmail: ${cleanEmail}\nService: ${service}\nDetails: ${cleanReq}\nPreferred: ${channel} (${timeSlot})`,
      emailBody: `Full Name: ${cleanName}\nMobile: ${cleanPhone}\nEmail: ${cleanEmail}\nService: ${service}\nPreferred Channel: ${channel}\nTime Slot: ${timeSlot}\n\nRequirement Details:\n${cleanReq}`,
    });

    setSubmitting(false);
    setConfirmation(result);
  };

  return (
    <div className="bg-surface-muted flex-1 flex flex-col">
      {/* Focused Consultation Header */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-lg">
          <a
            href={buildHashHref('/')}
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="flex items-center gap-gutter-sm shrink-0"
          >
            <SafeImage
              src={IMAGES.logo}
              alt="Akshar — Ritesh Saglani Official Logo"
              className="h-11 w-11 rounded-sm object-contain bg-surface border border-border-subtle"
              fallbackLabel="RS"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-on-surface tracking-tight">
                {CONTACT.brandName}
              </span>
              <span className="font-label text-label-sm text-text-secondary">
                {CONTACT.brandSubtitle}
              </span>
            </div>
          </a>
          <a
            href={buildHashHref('/')}
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>
        </div>
      </header>

      <main className="flex-1 py-section-lg">
        <div className="max-w-3xl mx-auto px-gutter-lg">
          <div className="text-center mb-gutter-xl">
            <p className="font-label text-label-sm text-primary">Personalized Advisory</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mt-1">
              Get a Consultation
            </h1>
            <p className="font-body text-body-md text-text-secondary mt-2">
              Complete these four quick steps so we can prepare for your conversation.
            </p>
          </div>

          {!confirmation ? (
            <>
              {/* Step Indicator */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm mb-gutter-lg"
                aria-label="Consultation Progress"
              >
                {STEPS.map((s) => {
                  const isCurrent = s.id === step;
                  const isDone = s.id < step;
                  return (
                    <div
                      key={s.id}
                      className={`p-gutter-sm rounded-sm text-center font-label text-label-sm transition-colors duration-150 ${
                        isCurrent
                          ? 'bg-surface-dark text-on-surface-dark'
                          : isDone
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface border border-border-subtle text-text-secondary'
                      }`}
                    >
                      {s.label}
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-surface rounded-lg border border-border-subtle p-gutter-xl shadow-md"
              >
                {step === 1 && (
                  <div className="flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-headline-md text-on-surface">
                      Step 1: Personal Details
                    </h2>
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-on-surface">Full Name</span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        placeholder="Enter your full name"
                        className="w-full px-gutter-md py-3 rounded-sm border border-border-subtle font-body text-body-md"
                      />
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-lg text-on-surface">
                          Mobile Number
                        </span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                          placeholder="+91 98XXX XXXXX"
                          className="w-full px-gutter-md py-3 rounded-sm border border-border-subtle font-body text-body-md"
                        />
                      </label>
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-lg text-on-surface">
                          Email Address
                        </span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          placeholder="you@example.com"
                          className="w-full px-gutter-md py-3 rounded-sm border border-border-subtle font-body text-body-md"
                        />
                      </label>
                    </div>
                    <div className="flex justify-end pt-gutter-sm">
                      <button
                        type="button"
                        onClick={() => goNext(2)}
                        className="px-gutter-xl py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 cursor-pointer"
                      >
                        Continue to Service
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-headline-md text-on-surface">
                      Step 2: Select Service
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                      {CONSULTATION_SERVICES.map((svc) => {
                        const selected = service === svc;
                        return (
                          <label
                            key={svc}
                            className={`flex items-center gap-gutter-sm p-gutter-md rounded-sm border cursor-pointer transition-colors duration-150 ${
                              selected
                                ? 'border-primary bg-primary-soft/50'
                                : 'border-border-subtle hover:border-primary'
                            }`}
                          >
                            <input
                              type="radio"
                              name="service"
                              value={svc}
                              checked={selected}
                              onChange={() => setService(svc)}
                              className="accent-primary w-4 h-4"
                            />
                            <span className="font-title text-title-md text-on-surface">{svc}</span>
                          </label>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between pt-gutter-sm">
                      <button
                        type="button"
                        onClick={() => {
                          setError(null);
                          setStep(1);
                        }}
                        className="px-gutter-lg py-3 rounded-sm border border-border-subtle font-label text-label-lg text-on-surface hover:bg-surface-muted transition-colors duration-150 cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => goNext(3)}
                        className="px-gutter-xl py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 cursor-pointer"
                      >
                        Continue to Details
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-headline-md text-on-surface">
                      Step 3: Requirement Details
                    </h2>
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-on-surface">
                        Brief Overview of Your Requirement
                      </span>
                      <textarea
                        rows={4}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        required
                        placeholder="Share your goals, policy renewal date, investment horizon, or travel destination..."
                        className="w-full px-gutter-md py-3 rounded-sm border border-border-subtle font-body text-body-md"
                      />
                    </label>
                    <div className="flex items-center justify-between pt-gutter-sm">
                      <button
                        type="button"
                        onClick={() => {
                          setError(null);
                          setStep(2);
                        }}
                        className="px-gutter-lg py-3 rounded-sm border border-border-subtle font-label text-label-lg text-on-surface hover:bg-surface-muted transition-colors duration-150 cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => goNext(4)}
                        className="px-gutter-xl py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 cursor-pointer"
                      >
                        Continue to Schedule
                      </button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-headline-md text-on-surface">
                      Step 4: Preferred Contact Time
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-lg text-on-surface">
                          Preferred Channel
                        </span>
                        <select
                          value={channel}
                          onChange={(e) => setChannel(e.target.value)}
                          className="w-full px-gutter-md py-3 rounded-sm border border-border-subtle font-body text-body-md"
                        >
                          <option value="Phone Call">Phone Call</option>
                          <option value="WhatsApp">WhatsApp</option>
                          <option value="Video Meeting">Video Meeting</option>
                          <option value="In-Person Office Visit">In-Person Office Visit</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-lg text-on-surface">Time Slot</span>
                        <select
                          value={timeSlot}
                          onChange={(e) => setTimeSlot(e.target.value)}
                          className="w-full px-gutter-md py-3 rounded-sm border border-border-subtle font-body text-body-md"
                        >
                          <option value="Morning (10 AM – 1 PM)">Morning (10 AM – 1 PM)</option>
                          <option value="Afternoon (2 PM – 5 PM)">Afternoon (2 PM – 5 PM)</option>
                          <option value="Evening (5 PM – 8 PM)">Evening (5 PM – 8 PM)</option>
                        </select>
                      </label>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-sm">
                      <button
                        type="button"
                        onClick={() => {
                          setError(null);
                          setStep(3);
                        }}
                        className="px-gutter-lg py-3 rounded-sm border border-border-subtle font-label text-label-lg text-on-surface hover:bg-surface-muted transition-colors duration-150 cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-gutter-xl py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover disabled:opacity-60 transition-colors duration-150 cursor-pointer"
                      >
                        {submitting ? 'Submitting...' : 'Confirm Consultation Request'}
                      </button>
                    </div>
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="mt-gutter-md flex items-start gap-2 p-gutter-sm rounded-sm bg-error text-on-error font-body text-body-sm"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}
              </form>
            </>
          ) : (
            <div className="bg-surface rounded-lg border border-border-subtle p-gutter-xl shadow-md text-center flex flex-col items-center gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-primary-soft text-primary flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Consultation Brief Prepared
              </h2>
              <p className="font-body text-body-md text-text-secondary max-w-prose">
                Thank you, <strong>{fullName}</strong>. Your request for <strong>{service}</strong>{' '}
                via <strong>{channel}</strong> during <strong>{timeSlot}</strong> is ready.
              </p>
              <div className="p-gutter-md rounded-sm bg-surface-muted border border-border-subtle text-left w-full">
                <p className="font-body text-body-sm text-text-secondary">
                  {confirmation.delivered ? (
                    <>
                      Your consultation inquiry has been delivered to{' '}
                      <strong>{CONTACT.email}</strong>. You may also share it directly on WhatsApp
                      below.
                    </>
                  ) : (
                    <>
                      Direct web delivery could not complete in this preview. Use the quick buttons
                      below to send your pre-filled brief directly to{' '}
                      <strong>{CONTACT.email}</strong> or via WhatsApp.
                    </>
                  )}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
                <a
                  href={confirmation.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Brief on WhatsApp</span>
                </a>
                <a
                  href={confirmation.emailHref}
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-3 rounded-sm border border-border-subtle bg-surface-muted text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-150"
                >
                  <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
                <a
                  href={buildHashHref('/')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/');
                  }}
                  className="px-gutter-lg py-3 rounded-sm border border-border-subtle font-label text-label-lg text-on-surface hover:bg-surface-muted transition-colors duration-150"
                >
                  Return to Home
                </a>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
