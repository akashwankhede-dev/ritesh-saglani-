import {
  ArrowRight,
  BookOpen,
  CandlestickChart,
  GraduationCap,
  Hourglass,
  PieChart,
  ShieldAlert,
} from 'lucide-react';
import { buildHashHref, navigateTo } from '../lib/router';

const FRAMEWORK = [
  {
    icon: CandlestickChart,
    title: 'Equity Investment Guidance',
    desc: 'Structured perspective on quality businesses, sector diversification, and holding horizons.',
    dark: false,
  },
  {
    icon: BookOpen,
    title: 'Stock Market Basics',
    desc: 'Clear foundational education on market cycles, valuations, dividends, and demat discipline.',
    dark: false,
  },
  {
    icon: PieChart,
    title: 'Portfolio Planning',
    desc: 'Balancing core large-cap stability with satellite growth allocations and periodic rebalancing.',
    dark: false,
  },
  {
    icon: GraduationCap,
    title: 'Investment Education',
    desc: 'Empowering investors to avoid emotional decisions during market volatility.',
    dark: false,
  },
  {
    icon: ShieldAlert,
    title: 'Risk Management',
    desc: 'Position sizing, liquidity buffers, and downside protection aligned to your risk profile.',
    dark: false,
  },
  {
    icon: Hourglass,
    title: 'Long-Term Wealth Creation',
    desc: 'Patient compounding focused on multi-year financial independence rather than short-term tips.',
    dark: true,
  },
];

export function EquityInvestmentPage() {
  return (
    <>
      <section className="bg-surface-dark text-on-surface-dark py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">
              Disciplined Capital Allocation
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
              Equity &amp; Investment Guidance Grounded in Risk Management.
            </h1>
            <p className="font-body text-body-lg text-text-muted-dark max-w-prose">
              Build long-term wealth through sound stock market fundamentals, structured asset
              allocation, and patient compounding—without speculative noise or unrealistic
              promises.
            </p>
            <div className="pt-gutter-sm">
              <a
                href={buildHashHref('/consultation', { service: 'Equity & Investment' })}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/consultation', { service: 'Equity & Investment' });
                }}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
              >
                <span>Schedule Portfolio Discussion</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg bg-surface-elevated-dark border border-border-dark p-gutter-xl">
              <div className="flex items-center justify-between mb-gutter-md">
                <div>
                  <p className="font-label text-label-sm text-text-muted-dark">
                    ILLUSTRATIVE CONCEPT
                  </p>
                  <h2 className="font-title text-title-lg text-on-surface-dark">
                    Long-Term Compounding Curve
                  </h2>
                </div>
                <span className="font-label text-label-sm text-text-muted-dark">
                  Educational Only
                </span>
              </div>

              <svg
                viewBox="0 0 360 180"
                className="w-full h-44"
                role="img"
                aria-label="Illustrative compounding curve comparing disciplined long-term investing versus flat cash"
              >
                <line x1="20" y1="150" x2="340" y2="150" stroke="#313032" strokeWidth="1" />
                <line
                  x1="20"
                  y1="100"
                  x2="340"
                  y2="100"
                  stroke="#313032"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <line
                  x1="20"
                  y1="50"
                  x2="340"
                  y2="50"
                  stroke="#313032"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 20 145 Q 140 135, 340 120"
                  fill="none"
                  stroke="#ADAAAD"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                <path
                  d="M 20 145 C 120 138, 220 95, 340 25"
                  fill="none"
                  stroke="#D71920"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="340" cy="25" r="5" fill="#D71920" />
              </svg>

              <div className="flex items-center gap-4 text-body-sm text-text-muted-dark mt-2">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-primary inline-block" aria-hidden="true" />
                  Disciplined Equity
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-text-muted-dark inline-block" aria-hidden="true" />
                  Uninvested Cash
                </span>
              </div>

              <p className="font-body text-body-sm text-text-muted-dark mt-gutter-sm">
                Illustrative visual only. Equity markets fluctuate in the short term and returns are
                never guaranteed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-gutter-xl">
            Our Equity &amp; Investment Framework
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {FRAMEWORK.map((item) => {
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
