import {
  ArrowDown,
  ArrowRight,
  Compass,
  Eye,
  Handshake,
  Heart,
  Landmark,
  Layers,
  LineChart,
  Luggage,
  MessageCircle,
  Shield,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  CONTACT,
  IMAGES,
  SERVICE_ITEMS,
  buildWhatsAppUrl,
} from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';

const METRICS = [
  {
    value: '100+',
    title: 'Insurance Solutions',
    desc: 'Life, health, motor & non-motor plans tailored to your needs.',
  },
  {
    value: '50+',
    title: 'Investment Planning',
    desc: 'Structured SIP, mutual fund & equity portfolio strategies.',
  },
  {
    value: '360°',
    title: 'Financial Protection',
    desc: 'End-to-end risk cover for families and business owners.',
  },
  {
    value: '40+',
    title: 'Travel Experiences',
    desc: 'Curated domestic & international holidays and corporate tours.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      '"Having our family\'s LIC policies, health cover, and monthly SIPs structured in one clear plan removed all the guesswork."',
    author: 'Rajesh & Meera Deshmukh',
    role: 'Insurance & Mutual Fund Client · Chandrapur',
  },
  {
    quote:
      '"When we needed motor and commercial insurance renewals, the process was transparent, prompt, and completely hassle-free."',
    author: 'Sandeep Kulkarni',
    role: 'Business & Motor Insurance Client',
  },
  {
    quote:
      '"From planning our international family holiday to organizing travel insurance, every detail was handled with care."',
    author: 'Ananya & Vivek Joshi',
    role: 'Tours & Travel Client',
  },
];

export function HomePage() {
  const scrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('our-services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-surface-dark text-on-surface-dark overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroWealth}
            alt="Modern glass financial skyline at dusk"
            className="w-full h-full object-cover opacity-35"
            fallbackLabel="Financial Advisory"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-dark/90 to-surface-dark/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-lg py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <p className="font-label text-label-sm text-primary-on-dark tracking-wider">
              {CONTACT.tagline}
            </p>

            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface-dark text-balance">
              Your Financial Growth. Our Commitment.
            </h1>

            <p className="font-body text-body-lg text-text-muted-dark max-w-prose text-pretty">
              From protecting your future to growing your wealth and exploring the world, we bring
              all your essential financial and lifestyle services under one trusted platform.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#our-services"
                onClick={scrollToServices}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Explore Our Services</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildHashHref('/consultation')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/consultation');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-surface-elevated-dark/80 backdrop-blur-md border border-border-dark text-on-surface-dark font-label text-label-lg transition-colors duration-150 hover:bg-surface-elevated-dark"
              >
                <span>Get Free Consultation</span>
              </a>
            </div>
          </div>

          {/* Glassmorphism Pillar Card */}
          <div className="lg:col-span-5">
            <div className="rounded-lg bg-surface-elevated-dark/75 backdrop-blur-md border border-border-dark p-gutter-xl flex flex-col gap-gutter-lg shadow-2xl">
              <div className="flex items-center justify-between border-b border-border-dark pb-gutter-md">
                <div>
                  <p className="font-label text-label-sm text-text-muted-dark">
                    ONE INTEGRATED PLATFORM
                  </p>
                  <h2 className="font-headline text-headline-sm text-on-surface-dark mt-1">
                    Four Pillars of Advisory
                  </h2>
                </div>
                <Landmark className="w-7 h-7 text-primary-on-dark shrink-0" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="p-gutter-md rounded-sm bg-surface-dark/60 border border-border-dark">
                  <Shield className="w-5 h-5 text-primary-on-dark" aria-hidden="true" />
                  <p className="font-title text-title-md text-on-surface-dark mt-2">Protection</p>
                  <p className="font-body text-body-sm text-text-muted-dark mt-1">
                    LIC, Health, Motor &amp; General Insurance
                  </p>
                </div>
                <div className="p-gutter-md rounded-sm bg-surface-dark/60 border border-border-dark">
                  <LineChart className="w-5 h-5 text-primary-on-dark" aria-hidden="true" />
                  <p className="font-title text-title-md text-on-surface-dark mt-2">Wealth</p>
                  <p className="font-body text-body-sm text-text-muted-dark mt-1">
                    Mutual Funds, SIPs &amp; Equity Guidance
                  </p>
                </div>
                <div className="p-gutter-md rounded-sm bg-surface-dark/60 border border-border-dark">
                  <Handshake className="w-5 h-5 text-primary-on-dark" aria-hidden="true" />
                  <p className="font-title text-title-md text-on-surface-dark mt-2">Advisory</p>
                  <p className="font-body text-body-sm text-text-muted-dark mt-1">
                    Transparent, goal-aligned planning
                  </p>
                </div>
                <div className="p-gutter-md rounded-sm bg-surface-dark/60 border border-border-dark">
                  <Luggage className="w-5 h-5 text-primary-on-dark" aria-hidden="true" />
                  <p className="font-title text-title-md text-on-surface-dark mt-2">Lifestyle</p>
                  <p className="font-body text-body-sm text-text-muted-dark mt-1">
                    Domestic &amp; International Travel
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Advisory Pillars Metric Strip */}
      <section className="bg-surface-muted border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-lg">
            <h2 className="font-headline text-headline-sm text-on-surface">
              Core Advisory Pillars
            </h2>
            <span className="font-label text-label-sm text-text-secondary">
              Trusted Since 2002 · 2,000+ Families Guided · ₹100+ Cr Managed
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {METRICS.map((metric) => (
              <div
                key={metric.title}
                className="p-gutter-lg rounded-md bg-surface border border-border-subtle"
              >
                <p className="font-mono text-mono-lg text-primary tabular-nums">{metric.value}</p>
                <p className="font-title text-title-md text-on-surface mt-2">{metric.title}</p>
                <p className="font-body text-body-sm text-text-secondary mt-1">{metric.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services (9 Interactive Cards) */}
      <section id="our-services" className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-label text-label-sm text-primary">Comprehensive Portfolio</p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                Our Services
              </h2>
            </div>
            <p className="font-body text-body-md text-text-secondary max-w-prose">
              Nine specialized divisions working in concert to safeguard your family, grow your
              capital, unlock liquidity, and elevate your journeys.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {SERVICE_ITEMS.map((service) => (
              <article
                key={service.path}
                className="group h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-surface border border-border-subtle shadow-sm transition-all duration-150 hover:-translate-y-1 hover:shadow-md hover:border-primary"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-12 h-12 rounded-sm bg-primary-soft text-primary flex items-center justify-center">
                    <ServiceIcon icon={service.icon} className="w-6 h-6" />
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface mt-1">{service.label}</h3>
                  <p className="font-body text-body-md text-text-secondary">{service.fullDesc}</p>
                </div>
                <div className="pt-gutter-sm border-t border-border-subtle">
                  <a
                    href={buildHashHref(service.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(service.path);
                    }}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-primary-hover"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Advisory Band */}
      <section className="bg-surface-dark text-on-surface-dark py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">Featured Advisory</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-dark text-balance">
              Insurance &amp; Investment Solutions Built Together
            </h2>
            <p className="font-body text-body-lg text-text-muted-dark max-w-prose">
              True financial freedom requires both a strong safety net and disciplined capital
              growth. We align your insurance protection with goal-based mutual fund and equity
              strategies so one never compromises the other.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
              <a
                href={buildHashHref('/lic-insurance')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/lic-insurance');
                }}
                className="p-gutter-md rounded-md bg-surface-elevated-dark border border-border-dark hover:border-primary transition-colors duration-150"
              >
                <p className="font-title text-title-md text-on-surface-dark">Protection First</p>
                <p className="font-body text-body-sm text-text-muted-dark mt-1">
                  LIC, Health &amp; General Insurance coverage structured for your family.
                </p>
              </a>
              <a
                href={buildHashHref('/mutual-funds')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/mutual-funds');
                }}
                className="p-gutter-md rounded-md bg-surface-elevated-dark border border-border-dark hover:border-primary transition-colors duration-150"
              >
                <p className="font-title text-title-md text-on-surface-dark">Wealth Compounding</p>
                <p className="font-body text-body-sm text-text-muted-dark mt-1">
                  SIPs, Mutual Funds &amp; Equity guidance with interactive goal tools.
                </p>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-border-dark bg-surface-elevated-dark">
              <SafeImage
                src={IMAGES.healthFamily}
                alt="Family planning their financial future together"
                className="w-full h-80 object-cover"
                fallbackLabel="Family Financial Planning"
              />
              <div className="p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
                <div>
                  <p className="font-title text-title-lg text-on-surface-dark">
                    Start with a Portfolio &amp; Coverage Review
                  </p>
                  <p className="font-body text-body-sm text-text-muted-dark">
                    Understand gaps in your current policies and investments.
                  </p>
                </div>
                <a
                  href={buildHashHref('/consultation')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/consultation');
                  }}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 whitespace-nowrap"
                >
                  Book Review
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-surface-muted py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <p className="font-label text-label-sm text-primary">The Ritesh Saglani Standard</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
              Why Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <UserCheck className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">
                Personalized Financial Guidance
              </h3>
              <p className="font-body text-body-md text-text-secondary mt-2">
                Every recommendation is tailored to your life stage, cash flow, and family
                responsibilities.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <Layers className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">
                Multiple Financial Solutions
              </h3>
              <p className="font-body text-body-md text-text-secondary mt-2">
                Insurance, mutual funds, equity guidance, loans, and travel planning coordinated
                under one roof.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <Eye className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">Transparent Process</h3>
              <p className="font-body text-body-md text-text-secondary mt-2">
                Clear explanations of policy terms, risks, and lock-ins before you commit.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <Heart className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">
                Customer-First Approach
              </h3>
              <p className="font-body text-body-md text-text-secondary mt-2">
                Responsive assistance during policy renewals, claims, and itinerary changes.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle md:col-span-2 flex flex-col justify-between">
              <div>
                <Users className="w-6 h-6 text-primary" aria-hidden="true" />
                <h3 className="font-title text-title-lg text-on-surface mt-3">
                  Long-Term Relationship
                </h3>
                <p className="font-body text-body-md text-text-secondary mt-2 max-w-prose">
                  We partner with individuals, families, and businesses across decades—adapting your
                  protection and investment roadmap as your goals evolve.
                </p>
              </div>
              <div className="pt-gutter-md">
                <a
                  href={buildHashHref('/about')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/about');
                  }}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-primary-hover"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="bg-surface py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-label text-label-sm text-primary">Client Voices</p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                What Our Clients Say
              </h2>
            </div>
            <span className="font-body text-body-sm text-text-secondary">
              Multi-generational families &amp; business owners
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="p-gutter-lg rounded-md bg-surface-muted border border-border-subtle flex flex-col justify-between gap-gutter-md"
              >
                <p className="font-body text-body-md text-on-surface">{item.quote}</p>
                <footer className="border-t border-border-subtle pt-gutter-sm">
                  <p className="font-title text-title-md text-on-surface">{item.author}</p>
                  <p className="font-body text-body-sm text-text-secondary">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Strong Consultation CTA */}
      <section className="bg-gradient-to-br from-surface-dark via-secondary to-primary py-section-lg text-on-surface-dark">
        <div className="max-w-5xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
            Ready to Align Your Protection, Wealth &amp; Lifestyle?
          </h2>
          <p className="font-body text-body-lg text-on-surface-elevated-dark max-w-prose">
            Schedule a one-on-one consultation with Ritesh Saglani to review your insurance
            coverage, investment goals, or upcoming travel plans.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <a
              href={buildHashHref('/consultation')}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/consultation');
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-surface text-on-surface font-label text-label-lg hover:bg-surface-muted transition-colors duration-150"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="w-4 h-4 text-primary" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ritesh Saglani, I would like to discuss my financial and travel needs.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-surface-dark/70 border border-border-dark text-on-surface-dark font-label text-label-lg hover:bg-surface-dark transition-colors duration-150"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-body-sm text-text-muted-dark">
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Akshar Investment Care · Chandrapur, Maharashtra</span>
          </div>
        </div>
      </section>
    </>
  );
}
