import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Compass,
  Eye,
  Flag,
  MessageCircle,
  Shield,
  TrendingUp,
} from 'lucide-react';
import { IMAGES, buildWhatsAppUrl } from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';
import { SafeImage } from '../components/SafeImage';

type ChartMode = 'aum' | 'families';

const MILESTONES = [
  {
    year: '2002',
    title: 'The Foundation',
    desc: 'Started advisory operations in Chandrapur with LIC & General Insurance, helping first-time policyholders secure their families.',
    highlighted: false,
  },
  {
    year: '2010',
    title: 'Mutual Funds & Wealth Expansion',
    desc: 'Introduced goal-based Mutual Fund SIPs, Health Insurance, and structured retirement planning as client families grew.',
    highlighted: false,
  },
  {
    year: '2018',
    title: '1,000+ Families & Equity Desk',
    desc: 'Crossed 1,000+ active families, adding dedicated Equity portfolio guidance and comprehensive Motor & Non-Motor solutions.',
    highlighted: false,
  },
  {
    year: '2026',
    title: '2,000+ Families & ₹100+ Cr AUM',
    desc: 'Managing ₹100+ Crore across 2,000+ families, alongside curated Domestic & International Tours & Travel experiences.',
    highlighted: true,
  },
];

const CHART_CONFIG: Record<
  ChartMode,
  {
    subtitle: string;
    title: string;
    yLabels: string[];
    points: { x: number; y: number; value: string; year: string }[];
  }
> = {
  aum: {
    subtitle: 'Assets Under Advisory Trajectory',
    title: '₹100+ Crore Managed Across Long-Term Portfolios',
    yLabels: ['Start', '₹25Cr', '₹50Cr', '₹75Cr', '₹100Cr+'],
    points: [
      { x: 72, y: 232, value: '2002', year: '2002' },
      { x: 180, y: 218, value: '₹8Cr', year: '2007' },
      { x: 288, y: 192, value: '₹22Cr', year: '2012' },
      { x: 396, y: 146, value: '₹48Cr', year: '2017' },
      { x: 504, y: 92, value: '₹76Cr', year: '2022' },
      { x: 600, y: 38, value: '₹100+ Cr', year: '2026' },
    ],
  },
  families: {
    subtitle: 'Client Relationships Trajectory',
    title: '2,000+ Families Guided Since 2002',
    yLabels: ['Start', '500', '1,000', '1,500', '2,000+'],
    points: [
      { x: 72, y: 232, value: '50+', year: '2002' },
      { x: 180, y: 214, value: '260+', year: '2007' },
      { x: 288, y: 182, value: '620+', year: '2012' },
      { x: 396, y: 140, value: '1,050+', year: '2017' },
      { x: 504, y: 86, value: '1,580+', year: '2022' },
      { x: 600, y: 38, value: '2,000+', year: '2026' },
    ],
  },
};

export function AboutUsPage() {
  const [chartMode, setChartMode] = useState<ChartMode>('aum');
  const activeChart = CHART_CONFIG[chartMode];

  const linePath = activeChart.points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');
  const areaPath = `${linePath} L 600 240 L 72 240 Z`;

  return (
    <>
      {/* Editorial Hero */}
      <section className="bg-surface-dark text-on-surface-dark py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">
              Since 2002 · 2,000+ Families · ₹100+ Cr Managed
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
              One Trusted Advisor for Financial Security &amp; Life Experiences.
            </h1>
            <p className="font-body text-body-lg text-text-muted-dark max-w-prose">
              Since 2002, Ritesh Saglani (Akshar Investment Care) has grown into a trusted financial
              services, insurance, investment, and travel advisory brand—built on clarity, personal
              accountability, and enduring client relationships.
            </p>
            <p className="font-body text-body-md text-on-surface-elevated-dark max-w-prose">
              Today, we proudly guide over 2,000+ families and manage ₹100+ Crore in client wealth.
              Instead of navigating fragmented agents for life cover, health protection, mutual
              funds, and family holidays, clients work with a single, approachable point of contact
              who understands the complete picture.
            </p>
            <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
              <a
                href={buildHashHref('/consultation')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/consultation');
                }}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
              >
                <span>Schedule a Personal Call</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#journey-since-2002"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('journey-since-2002')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-surface-elevated-dark border border-border-dark text-on-surface-dark font-label text-label-lg hover:border-primary transition-colors duration-150"
              >
                <span>Explore Our Journey</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-border-dark bg-surface-elevated-dark shadow-2xl">
              <SafeImage
                src={IMAGES.founderPortrait}
                alt="Portrait of Ritesh Saglani in a modern glass office"
                className="w-full h-[460px] object-cover object-top"
                fallbackLabel="Ritesh Saglani"
              />
              <div className="p-gutter-lg border-t border-border-dark flex items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-headline text-title-lg text-on-surface-dark">Ritesh Saglani</p>
                  <p className="font-body text-body-sm text-text-muted-dark">
                    Founder — Financial, Insurance &amp; Travel Services
                  </p>
                </div>
                <span className="font-mono text-label-sm text-primary-on-dark shrink-0">
                  Est. 2002
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Milestones & Trust Numbers */}
      <section className="bg-surface-muted py-section-sm border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <p className="font-mono text-headline-lg text-primary tabular-nums">2002</p>
              <p className="font-title text-title-md text-on-surface mt-1">Journey Started</p>
              <p className="font-body text-body-sm text-text-secondary mt-1">
                24+ years of dedicated financial &amp; protection advisory.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <p className="font-mono text-headline-lg text-primary tabular-nums">2,000+</p>
              <p className="font-title text-title-md text-on-surface mt-1">Families Guided</p>
              <p className="font-body text-body-sm text-text-secondary mt-1">
                Multi-generational households trusting our ongoing advice.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <p className="font-mono text-headline-lg text-primary tabular-nums">₹100+ Cr</p>
              <p className="font-title text-title-md text-on-surface mt-1">Funds Managed</p>
              <p className="font-body text-body-sm text-text-secondary mt-1">
                Disciplined mutual fund, equity &amp; wealth portfolios.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <p className="font-mono text-headline-lg text-primary tabular-nums">360°</p>
              <p className="font-title text-title-md text-on-surface mt-1">Unified Advisory</p>
              <p className="font-body text-body-sm text-text-secondary mt-1">
                Insurance, investments, and curated tours under one roof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Since 2002 & Interactive Growth Graph */}
      <section
        id="journey-since-2002"
        className="bg-surface-dark text-on-surface-dark py-section-lg border-b border-border-dark"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-gutter-lg mb-gutter-xl">
            <div className="max-w-2xl">
              <p className="font-label text-label-sm text-primary-on-dark">2002 — 2026 Growth Story</p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-dark mt-1">
                Over Two Decades of Compounding Trust
              </h2>
              <p className="font-body text-body-md text-text-muted-dark mt-2">
                From a single-desk insurance practice in 2002 to managing ₹100+ Crore for 2,000+
                families today, our growth reflects one principle: when clients thrive, we grow
                together.
              </p>
            </div>
            <div
              className="inline-flex rounded-sm bg-surface-elevated-dark border border-border-dark p-1"
              role="group"
              aria-label="Growth chart metric selector"
            >
              <button
                type="button"
                onClick={() => setChartMode('aum')}
                className={`px-4 py-2 rounded-sm font-label text-label-sm transition-colors duration-150 cursor-pointer ${
                  chartMode === 'aum'
                    ? 'bg-primary text-on-primary'
                    : 'text-text-muted-dark hover:text-on-surface-dark'
                }`}
              >
                AUM (₹ Cr)
              </button>
              <button
                type="button"
                onClick={() => setChartMode('families')}
                className={`px-4 py-2 rounded-sm font-label text-label-sm transition-colors duration-150 cursor-pointer ${
                  chartMode === 'families'
                    ? 'bg-primary text-on-primary'
                    : 'text-text-muted-dark hover:text-on-surface-dark'
                }`}
              >
                Families Served
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md justify-between">
              {MILESTONES.map((m) => (
                <div
                  key={m.year}
                  className={`p-gutter-lg rounded-md bg-surface-elevated-dark border flex items-start gap-gutter-md ${
                    m.highlighted ? 'border-primary/60' : 'border-border-dark'
                  }`}
                >
                  <span className="font-mono text-label-sm text-primary-on-dark shrink-0 pt-0.5 tabular-nums">
                    {m.year}
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface-dark">{m.title}</h3>
                    <p className="font-body text-body-sm text-text-muted-dark mt-1">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 p-gutter-xl rounded-md bg-surface-elevated-dark border border-border-dark flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-md">
                <div>
                  <p className="font-label text-label-sm text-primary-on-dark">
                    {activeChart.subtitle}
                  </p>
                  <h3 className="font-headline text-title-lg text-on-surface-dark mt-0.5">
                    {activeChart.title}
                  </h3>
                </div>
                <span className="font-mono text-label-sm text-text-muted-dark tabular-nums">
                  2002 → 2026
                </span>
              </div>

              <div className="w-full overflow-hidden">
                <svg
                  viewBox="0 0 640 280"
                  className="w-full h-auto"
                  role="img"
                  aria-label={`${activeChart.subtitle} from 2002 to 2026`}
                >
                  <defs>
                    <linearGradient id="growthAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D71920" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#D71920" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  <line
                    x1="56"
                    y1="36"
                    x2="612"
                    y2="36"
                    stroke="#313032"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <line
                    x1="56"
                    y1="90"
                    x2="612"
                    y2="90"
                    stroke="#313032"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <line
                    x1="56"
                    y1="144"
                    x2="612"
                    y2="144"
                    stroke="#313032"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <line
                    x1="56"
                    y1="198"
                    x2="612"
                    y2="198"
                    stroke="#313032"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <line x1="56" y1="240" x2="612" y2="240" stroke="#474648" strokeWidth="1" />

                  {[244, 202, 148, 94, 40].map((y, idx) => (
                    <text
                      key={idx}
                      x="46"
                      y={y}
                      textAnchor="end"
                      fill="#ADAAAD"
                      fontFamily="Spline Sans Mono, monospace"
                      fontSize="11"
                    >
                      {activeChart.yLabels[idx]}
                    </text>
                  ))}

                  <path d={areaPath} fill="url(#growthAreaGrad)" />
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#D71920"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {activeChart.points.map((pt, idx) => {
                    const isLast = idx === activeChart.points.length - 1;
                    return (
                      <g key={pt.year}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isLast ? 7 : 5}
                          fill={isLast ? '#D71920' : '#0B0B0D'}
                          stroke={isLast ? '#FFFFFF' : '#D71920'}
                          strokeWidth="2.5"
                        />
                        <text
                          x={isLast ? pt.x - 10 : pt.x}
                          y={isLast ? pt.y - 14 : pt.y - 12}
                          textAnchor={isLast ? 'end' : 'middle'}
                          fill={isLast ? '#FFFFFF' : '#ADAAAD'}
                          fontFamily="Spline Sans Mono, monospace"
                          fontSize={isLast ? '12' : '10'}
                          fontWeight={isLast ? '600' : '400'}
                        >
                          {pt.value}
                        </text>
                        <text
                          x={pt.x}
                          y="262"
                          textAnchor="middle"
                          fill={isLast ? '#FFFFFF' : '#ADAAAD'}
                          fontFamily="Spline Sans Mono, monospace"
                          fontSize="11"
                          fontWeight={isLast ? '600' : '400'}
                        >
                          {pt.year}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-border-dark mt-gutter-md">
                <div>
                  <p className="font-mono text-title-md text-on-surface-dark tabular-nums">
                    24+ Years
                  </p>
                  <p className="font-body text-body-sm text-text-muted-dark">Continuous Advisory</p>
                </div>
                <div>
                  <p className="font-mono text-title-md text-on-surface-dark tabular-nums">
                    2,000+ Families
                  </p>
                  <p className="font-body text-body-sm text-text-muted-dark">Active Relationships</p>
                </div>
                <div>
                  <p className="font-mono text-title-md text-primary-on-dark tabular-nums">
                    ₹100+ Crore
                  </p>
                  <p className="font-body text-body-sm text-text-muted-dark">Managed Assets</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-surface py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <article className="p-gutter-xl rounded-md bg-surface-muted border border-border-subtle flex flex-col gap-gutter-md">
            <div className="w-12 h-12 rounded-sm bg-primary text-on-primary flex items-center justify-center">
              <Eye className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-headline text-headline-md text-on-surface">Our Vision</h2>
            <p className="font-body text-body-lg text-on-surface-muted">
              To be the most trusted personal financial and lifestyle partner for families and
              business owners—where protection, wealth creation, and memorable travel come together
              seamlessly.
            </p>
          </article>

          <article className="p-gutter-xl rounded-md bg-surface-dark text-on-surface-dark border border-border-dark flex flex-col gap-gutter-md">
            <div className="w-12 h-12 rounded-sm bg-primary text-on-primary flex items-center justify-center">
              <Flag className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-headline text-headline-md text-on-surface-dark">Our Mission</h2>
            <p className="font-body text-body-lg text-on-surface-elevated-dark">
              To simplify complex financial decisions through honest education, structured insurance
              and investment planning, and attentive service at every milestone—from policy issuance
              to claims and renewals.
            </p>
          </article>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-surface-muted py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <p className="font-label text-label-sm text-primary">What Guides Us</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <BadgeCheck className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">Trust</h3>
              <p className="font-body text-body-md text-text-secondary mt-2">
                Transparent advice with no hidden agendas, prioritizing your long-term security.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <Shield className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">Protection</h3>
              <p className="font-body text-body-md text-text-secondary mt-2">
                Safeguarding families and assets before chasing aggressive returns.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <TrendingUp className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">Growth</h3>
              <p className="font-body text-body-md text-text-secondary mt-2">
                Disciplined, goal-aligned investing designed for steady compounding.
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface border border-border-subtle">
              <Compass className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">Freedom</h3>
              <p className="font-body text-body-md text-text-secondary mt-2">
                Enabling you to enjoy life and travel with peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach & Why Customers Choose Us */}
      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary">Methodology</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Our Approach
            </h2>
            <p className="font-body text-body-md text-text-secondary">
              We follow a structured, consultative process so every recommendation fits your
              real-world priorities:
            </p>
            <div className="flex flex-col gap-gutter-md mt-gutter-sm">
              <div className="p-gutter-md rounded-md bg-surface-muted border border-border-subtle">
                <h3 className="font-title text-title-md text-on-surface">1. Listen &amp; Assess</h3>
                <p className="font-body text-body-sm text-text-secondary mt-1">
                  Understand your current policies, family responsibilities, income stability, and
                  future milestones.
                </p>
              </div>
              <div className="p-gutter-md rounded-md bg-surface-muted border border-border-subtle">
                <h3 className="font-title text-title-md text-on-surface">
                  2. Protect &amp; Structure
                </h3>
                <p className="font-body text-body-sm text-text-secondary mt-1">
                  Close critical gaps in life, health, motor, and property coverage before allocating
                  growth capital.
                </p>
              </div>
              <div className="p-gutter-md rounded-md bg-surface-muted border border-border-subtle">
                <h3 className="font-title text-title-md text-on-surface">3. Grow &amp; Review</h3>
                <p className="font-body text-body-sm text-text-secondary mt-1">
                  Build disciplined SIPs and equity allocations with periodic reviews as your life
                  evolves.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary">Client Commitment</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Why Customers Choose Us
            </h2>
            <ul className="flex flex-col gap-gutter-sm mt-gutter-sm">
              <li className="flex items-start gap-gutter-sm p-gutter-md rounded-md border border-border-subtle">
                <CheckCircle2
                  className="w-5 h-5 text-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-title text-title-md text-on-surface">
                    Single Point of Accountability
                  </p>
                  <p className="font-body text-body-sm text-text-secondary">
                    Direct personal support across insurance, investments, and travel.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-gutter-sm p-gutter-md rounded-md border border-border-subtle">
                <CheckCircle2
                  className="w-5 h-5 text-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-title text-title-md text-on-surface">
                    Jargon-Free Explanations
                  </p>
                  <p className="font-body text-body-sm text-text-secondary">
                    Clear breakdowns of exclusions, waiting periods, and risk profiles.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-gutter-sm p-gutter-md rounded-md border border-border-subtle">
                <CheckCircle2
                  className="w-5 h-5 text-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-title text-title-md text-on-surface">
                    Dedicated Claims &amp; Renewal Assistance
                  </p>
                  <p className="font-body text-body-sm text-text-secondary">
                    Responsive support when you and your family need it most.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-gradient-to-br from-surface-dark via-surface-dark to-primary/30 text-on-surface-dark py-section-lg border-t border-border-dark">
        <div className="max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
          <p className="font-label text-label-sm text-primary-on-dark">Trusted Since 2002</p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-dark text-balance">
            Ready to Build Your Family’s Financial Roadmap?
          </h2>
          <p className="font-body text-body-lg text-text-muted-dark max-w-2xl">
            Join 2,000+ families who rely on our personal guidance across insurance, mutual funds,
            equity, and curated travel.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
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
              href={buildWhatsAppUrl('Hello Ritesh Saglani, I would like to connect.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-surface-dark/70 border border-border-dark text-on-surface-dark font-label text-label-lg hover:bg-surface-dark transition-colors duration-150"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
