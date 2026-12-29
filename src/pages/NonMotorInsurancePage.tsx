import {
  ArrowRight,
  Briefcase,
  Flame,
  Home,
  MessageCircle,
  PlaneTakeoff,
  ShieldAlert,
  Ship,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';

const ITEMS = [
  {
    icon: Home,
    title: 'Property Insurance',
    desc: 'Homeowner and commercial property coverage for building structure, interiors, and valuables.',
  },
  {
    icon: Flame,
    title: 'Fire Insurance',
    desc: 'Protection for warehouses, factories, offices, and stock against fire and allied perils.',
  },
  {
    icon: Ship,
    title: 'Marine Insurance',
    desc: 'Inland and international cargo transit cover for importers, exporters, and traders.',
  },
  {
    icon: PlaneTakeoff,
    title: 'Travel Insurance',
    desc: 'Single-trip, multi-trip, and student overseas travel insurance for medical & baggage security.',
  },
  {
    icon: Briefcase,
    title: 'Business Insurance',
    desc: 'Tailored SME shopkeeper, office package, liability, and workmen compensation policies.',
  },
  {
    icon: ShieldAlert,
    title: 'Personal Accident Insurance',
    desc: 'Accidental death, permanent disability, and temporary disablement financial protection.',
  },
];

export function NonMotorInsurancePage() {
  return (
    <>
      <section className="bg-surface-dark text-on-surface-dark py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">
              Asset, Transit &amp; Enterprise Risk
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
              Non-Motor Insurance for Homes, Cargo, Travel &amp; Businesses.
            </h1>
            <p className="font-body text-body-lg text-text-muted-dark max-w-prose">
              Protect physical assets, commercial operations, global shipments, and personal
              well-being against unforeseen disruptions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="p-gutter-xl rounded-md bg-surface border border-border-subtle"
                >
                  <Icon className="w-7 h-7 text-primary" aria-hidden="true" />
                  <h2 className="font-headline text-headline-sm text-on-surface mt-gutter-md">
                    {item.title}
                  </h2>
                  <p className="font-body text-body-md text-text-secondary mt-2">{item.desc}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-gutter-xl p-gutter-xl rounded-md bg-surface-dark text-on-surface-dark flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface-dark">
                Other General Insurance Solutions
              </h2>
              <p className="font-body text-body-md text-text-muted-dark mt-1 max-w-prose">
                Need engineering, cyber, burglary, or specialized commercial risk cover? Let us
                structure a policy for your requirement.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <a
                href={buildHashHref('/consultation', { service: 'Non-Motor Insurance' })}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/consultation', { service: 'Non-Motor Insurance' });
                }}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
              >
                <span>Discuss Business Cover</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Ritesh Saglani, I have a Non-Motor Insurance enquiry.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-3 rounded-sm bg-surface-elevated-dark border border-border-dark text-on-surface-dark font-label text-label-lg hover:border-primary transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4 text-primary-on-dark" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
