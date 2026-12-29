import {
  ArrowRight,
  CalendarClock,
  GraduationCap,
  Lock,
  MessageCircle,
  ShieldPlus,
  UserRound,
  Users,
} from 'lucide-react';
import { IMAGES, buildWhatsAppUrl } from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';
import { SafeImage } from '../components/SafeImage';

const PILLARS = [
  {
    icon: ShieldPlus,
    title: 'Term & Whole Life Cover',
    desc: 'Pure term protection, whole life policies, and LIC guaranteed-benefit structures aligned to your income.',
  },
  {
    icon: Lock,
    title: 'Financial Protection',
    desc: "Income replacement and liability protection so your family's lifestyle remains uninterrupted.",
  },
  {
    icon: Users,
    title: 'Family Security',
    desc: 'Structured cover that shields dependents against unforeseen life events and debt obligations.',
  },
  {
    icon: CalendarClock,
    title: 'Future Planning',
    desc: 'Milestone-linked savings and maturity timelines synchronized with your long-term goals.',
  },
  {
    icon: UserRound,
    title: 'Retirement Planning',
    desc: 'Annuity and pension solutions designed to create predictable post-retirement cash flow.',
  },
  {
    icon: GraduationCap,
    title: 'Child Future Planning',
    desc: 'Dedicated education and milestone policies with waiver-of-premium protection.',
  },
];

export function LicInsurancePage() {
  return (
    <>
      <section className="bg-surface-dark text-on-surface-dark py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">
              Life &amp; LIC Insurance Advisory
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
              Protecting Your Family&apos;s Future with Life &amp; LIC Solutions.
            </h1>
            <p className="font-body text-body-lg text-text-muted-dark max-w-prose">
              Life insurance is the foundation of financial security. We help you combine pure term
              protection, whole life cover, and trusted LIC endowment, retirement, and child
              education plans tailored to your family&apos;s goals.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href={buildHashHref('/consultation', { service: 'Life & LIC Insurance' })}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/consultation', { service: 'Life & LIC Insurance' });
                }}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
              >
                <span>Get Life &amp; LIC Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Ritesh, I would like a Life & LIC Insurance consultation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-surface-elevated-dark border border-border-dark text-on-surface-dark font-label text-label-lg hover:border-primary transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4 text-primary-on-dark" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-border-dark bg-surface-elevated-dark">
              <SafeImage
                src={IMAGES.healthFamily}
                alt="Family protected by structured life and LIC insurance"
                className="w-full h-72 object-cover"
                fallbackLabel="Family Protection"
              />
              <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                <p className="font-title text-title-lg text-on-surface-dark">
                  End-to-End Policy Support
                </p>
                <p className="font-body text-body-sm text-text-muted-dark">
                  From new term &amp; LIC policy selection and premium structuring to nominations,
                  revivals, and claim guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <p className="font-label text-label-sm text-primary">Coverage Pillars</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
              Comprehensive Life &amp; LIC Planning Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="p-gutter-lg rounded-md bg-surface-muted border border-border-subtle flex flex-col gap-gutter-sm"
                >
                  <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  <h3 className="font-title text-title-lg text-on-surface">{pillar.title}</h3>
                  <p className="font-body text-body-md text-text-secondary">{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-section-lg border-t border-border-subtle">
        <div className="max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Need an Unbiased Life &amp; LIC Policy Review?
          </h2>
          <p className="font-body text-body-lg text-text-secondary max-w-prose">
            Whether you are starting your first term or LIC policy or reviewing existing plans for
            adequate sum assured, book a personalized consultation.
          </p>
          <a
            href={buildHashHref('/consultation', { service: 'Life & LIC Insurance' })}
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/consultation', { service: 'Life & LIC Insurance' });
            }}
            className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
          >
            <span>Get Life &amp; LIC Consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
