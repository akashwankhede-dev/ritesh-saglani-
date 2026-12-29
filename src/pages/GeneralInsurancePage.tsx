import {
  ArrowRight,
  Building2,
  Car,
  HeartPulse,
  Home,
  Plane,
  Shield,
} from 'lucide-react';
import { RoutePath } from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';

interface CategoryCard {
  title: string;
  desc: string;
  cta: string;
  path: RoutePath;
  variant: 'dark' | 'light' | 'primary';
  icon: typeof Car;
}

const CATEGORIES: CategoryCard[] = [
  {
    title: 'Motor Insurance',
    desc: 'Comprehensive and third-party coverage for private cars, two-wheelers, and commercial fleets with renewal & claims support.',
    cta: 'Explore Motor Insurance',
    path: '/motor-insurance',
    variant: 'dark',
    icon: Car,
  },
  {
    title: 'Health Insurance',
    desc: 'Individual plans, family floaters, senior citizen policies, and critical illness riders for cashless hospitalization.',
    cta: 'Explore Health Insurance',
    path: '/health-insurance',
    variant: 'light',
    icon: HeartPulse,
  },
  {
    title: 'Property Insurance',
    desc: 'Residential and commercial structure & contents protection against fire, natural calamities, and burglary.',
    cta: 'View Non-Motor Cover',
    path: '/non-motor-insurance',
    variant: 'light',
    icon: Home,
  },
  {
    title: 'Travel Insurance',
    desc: 'Overseas medical emergencies, baggage loss, trip delay, and Schengen-compliant travel coverage.',
    cta: 'View Travel Cover',
    path: '/non-motor-insurance',
    variant: 'light',
    icon: Plane,
  },
  {
    title: 'Commercial Insurance',
    desc: 'Shopkeeper, office package, liability, marine cargo, and industrial fire policies for businesses.',
    cta: 'Explore Commercial Cover',
    path: '/non-motor-insurance',
    variant: 'light',
    icon: Building2,
  },
  {
    title: 'Other Non-Motor Insurance',
    desc: 'Personal accident, marine transit, and specialized risk coverage tailored to your profession or enterprise.',
    cta: 'Explore All Non-Motor',
    path: '/non-motor-insurance',
    variant: 'primary',
    icon: Shield,
  },
];

export function GeneralInsurancePage() {
  return (
    <>
      <section className="bg-surface-dark text-on-surface-dark py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">
              General Insurance Overview
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
              Complete Non-Life Protection for Health, Assets, Vehicles &amp; Enterprise.
            </h1>
            <p className="font-body text-body-lg text-text-muted-dark max-w-prose">
              General Insurance (GIC) safeguards everything you build and rely on—from medical
              emergencies and daily commutes to homes, commercial inventory, and international
              journeys.
            </p>
            <div className="pt-gutter-sm">
              <a
                href={buildHashHref('/consultation', { service: 'General Insurance (GIC)' })}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/consultation', { service: 'General Insurance (GIC)' });
                }}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
              >
                <span>Request General Insurance Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              General Insurance Categories
            </h2>
            <p className="font-body text-body-md text-text-secondary mt-2 max-w-prose">
              Select a category to explore coverage options, policy structures, and direct enquiry
              forms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              if (cat.variant === 'dark') {
                return (
                  <article
                    key={cat.title}
                    className="h-full flex flex-col justify-between p-gutter-xl rounded-md bg-surface-dark text-on-surface-dark border border-border-dark"
                  >
                    <div>
                      <Icon className="w-7 h-7 text-primary-on-dark" aria-hidden="true" />
                      <h3 className="font-headline text-headline-sm text-on-surface-dark mt-gutter-md">
                        {cat.title}
                      </h3>
                      <p className="font-body text-body-md text-text-muted-dark mt-2">{cat.desc}</p>
                    </div>
                    <div className="pt-gutter-lg">
                      <a
                        href={buildHashHref(cat.path)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(cat.path);
                        }}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary-on-dark hover:text-on-surface-dark"
                      >
                        <span>{cat.cta}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              }
              if (cat.variant === 'primary') {
                return (
                  <article
                    key={cat.title}
                    className="h-full flex flex-col justify-between p-gutter-xl rounded-md bg-primary text-on-primary"
                  >
                    <div>
                      <Icon className="w-7 h-7 text-on-primary" aria-hidden="true" />
                      <h3 className="font-headline text-headline-sm text-on-primary mt-gutter-md">
                        {cat.title}
                      </h3>
                      <p className="font-body text-body-md text-on-primary mt-2">{cat.desc}</p>
                    </div>
                    <div className="pt-gutter-lg">
                      <a
                        href={buildHashHref(cat.path)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(cat.path);
                        }}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-primary underline"
                      >
                        <span>{cat.cta}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              }
              return (
                <article
                  key={cat.title}
                  className="h-full flex flex-col justify-between p-gutter-xl rounded-md bg-surface border border-border-subtle shadow-sm"
                >
                  <div>
                    <Icon className="w-7 h-7 text-primary" aria-hidden="true" />
                    <h3 className="font-headline text-headline-sm text-on-surface mt-gutter-md">
                      {cat.title}
                    </h3>
                    <p className="font-body text-body-md text-text-secondary mt-2">{cat.desc}</p>
                  </div>
                  <div className="pt-gutter-lg">
                    <a
                      href={buildHashHref(cat.path)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(cat.path);
                      }}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-primary-hover"
                    >
                      <span>{cat.cta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
