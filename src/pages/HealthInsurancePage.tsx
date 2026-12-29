import { useState } from 'react';
import {
  Activity,
  Headphones,
  Hospital,
  MessageCircle,
  User,
  UserRound,
  Users,
} from 'lucide-react';
import { IMAGES, buildWhatsAppUrl } from '../lib/siteData';
import { submitInquiryEmail } from '../lib/formSubmit';
import { SafeImage } from '../components/SafeImage';
import { FeedbackState, FormFeedback } from '../components/FormFeedback';

const COVERAGE_OPTIONS = [
  {
    icon: User,
    title: 'Individual Health Insurance',
    desc: 'Dedicated sum insured tailored for single adults starting their financial journey.',
    dark: false,
  },
  {
    icon: Users,
    title: 'Family Floater Plans',
    desc: 'One flexible pool of medical cover protecting spouse, children, and dependents.',
    dark: false,
  },
  {
    icon: UserRound,
    title: 'Senior Citizen Health Insurance',
    desc: 'Specialized policies for parents with transparent co-pay and pre-existing condition terms.',
    dark: false,
  },
  {
    icon: Activity,
    title: 'Critical Illness Coverage',
    desc: 'Lump-sum payout on diagnosis of listed major illnesses to cover recovery and income loss.',
    dark: false,
  },
  {
    icon: Hospital,
    title: 'Hospitalization Coverage',
    desc: 'Pre- and post-hospitalization expenses, daycare procedures, and cashless network access.',
    dark: false,
  },
  {
    icon: Headphones,
    title: 'Health Insurance Guidance',
    desc: 'Honest help comparing sub-limits, NCB bonuses, and porting existing policies.',
    dark: true,
  },
];

export function HealthInsurancePage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [planType, setPlanType] = useState('Individual Health Insurance');
  const [feedback, setFeedback] = useState<FeedbackState>({ status: 'idle' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (!cleanName || cleanPhone.length < 8) {
      setFeedback({
        status: 'error',
        message: 'Please enter your full name and a valid mobile number.',
      });
      return;
    }

    setFeedback({ status: 'sending', message: 'Preparing your health insurance inquiry...' });
    const result = await submitInquiryEmail({
      subject: `New Health Insurance Inquiry — ${planType}`,
      fields: {
        Service: 'Health Insurance',
        Name: cleanName,
        Mobile: cleanPhone,
        Plan_Type: planType,
      },
      whatsappText: `Health Insurance Enquiry: ${planType} | ${cleanName} (${cleanPhone})`,
      emailBody: `Service: Health Insurance\nPlan Type: ${planType}\nName: ${cleanName}\nMobile: ${cleanPhone}`,
    });

    setFeedback({
      status: 'done',
      delivered: result.delivered,
      name: cleanName,
      summary: `Your Health Insurance enquiry (${planType})`,
      emailHref: result.emailHref,
      whatsappHref: result.whatsappHref,
    });

    if (result.delivered) {
      setName('');
      setPhone('');
    }
  };

  return (
    <>
      <section className="relative bg-surface-dark text-on-surface-dark overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.healthFamily}
            alt="Healthy smiling family in bright living room"
            className="w-full h-full object-cover opacity-30"
            fallbackLabel="Health Protection"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-dark/90 to-surface-dark/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-lg py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">
              Health &amp; Medical Protection
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
              Safeguard Your Savings Against Rising Medical Costs.
            </h1>
            <p className="font-body text-body-lg text-text-muted-dark max-w-prose">
              Compare cashless hospital networks, room-rent rules, restoration benefits, and waiting
              periods with clear, unbiased guidance before you buy or port.
            </p>
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface text-on-surface rounded-md p-gutter-xl shadow-2xl border border-border-subtle flex flex-col gap-gutter-md"
            >
              <h2 className="font-headline text-headline-sm text-on-surface">
                Health Insurance Consultation
              </h2>
              <p className="font-body text-body-sm text-text-secondary">
                Share your coverage preference to prepare a tailored comparison.
              </p>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Full Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Enter your full name"
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Mobile Number</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Plan Type</span>
                <select
                  value={planType}
                  onChange={(e) => setPlanType(e.target.value)}
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                >
                  <option value="Individual Health Insurance">Individual Health Insurance</option>
                  <option value="Family Floater Plan">Family Floater Plan</option>
                  <option value="Senior Citizen Health Insurance">
                    Senior Citizen Health Insurance
                  </option>
                  <option value="Critical Illness Coverage">Critical Illness Coverage</option>
                </select>
              </label>

              <FormFeedback state={feedback} />

              <div className="flex flex-col sm:flex-row gap-gutter-sm">
                <button
                  type="submit"
                  className="flex-1 py-3 px-gutter-md rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Request Guidance
                </button>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Ritesh Saglani, I have a Health Insurance enquiry.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded-sm border border-border-subtle bg-surface-muted text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Health Coverage Options
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {COVERAGE_OPTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`p-gutter-lg rounded-md border ${
                    item.dark
                      ? 'bg-surface-dark text-on-surface-dark border-border-dark'
                      : 'bg-surface-muted text-on-surface border-border-subtle'
                  }`}
                >
                  <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  <h3
                    className={`font-title text-title-lg mt-3 ${
                      item.dark ? 'text-on-surface-dark' : 'text-on-surface'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`font-body text-body-md mt-2 ${
                      item.dark ? 'text-text-muted-dark' : 'text-text-secondary'
                    }`}
                  >
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
