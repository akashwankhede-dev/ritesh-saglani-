import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { formatINR } from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';

const FUND_SOLUTIONS = [
  {
    title: 'SIP Investment',
    desc: 'Systematic Investment Plans for disciplined monthly investing and rupee-cost averaging.',
    dark: false,
  },
  {
    title: 'Lump Sum Investment',
    desc: 'Structured deployment of bonuses, business surpluses, or maturity proceeds via STP or direct allocation.',
    dark: false,
  },
  {
    title: 'Equity Mutual Funds',
    desc: 'Large-cap, flexi-cap, mid-cap, and ELSS tax-saving funds aimed at long-term wealth creation.',
    dark: false,
  },
  {
    title: 'Debt Mutual Funds',
    desc: 'Liquid, short-duration, and corporate bond funds for stability and near-term liquidity.',
    dark: false,
  },
  {
    title: 'Hybrid Mutual Funds',
    desc: 'Balanced advantage and aggressive hybrid funds combining equity growth with debt cushion.',
    dark: false,
  },
  {
    title: 'Goal-Based & Long-Term Wealth',
    desc: "Dedicated roadmaps for retirement, home purchase, and children's higher education.",
    dark: true,
  },
];

export function MutualFundsPage() {
  const [monthly, setMonthly] = useState(10000);
  const [annualRate, setAnnualRate] = useState(12);
  const [years, setYears] = useState(10);

  const calculation = useMemo(() => {
    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;
    const invested = monthly * months;
    const totalValue =
      monthlyRate > 0
        ? monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)
        : invested;
    const estimatedReturns = Math.max(0, totalValue - invested);
    const investedPct = totalValue > 0 ? Math.round((invested / totalValue) * 100) : 100;

    return {
      invested,
      estimatedReturns,
      totalValue,
      investedPct,
    };
  }, [monthly, annualRate, years]);

  return (
    <>
      {/* Hero */}
      <section className="bg-surface-dark text-on-surface-dark py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">
              Goal-Based Wealth Creation
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
              Disciplined Mutual Fund Investing Built Around Your Life Goals.
            </h1>
            <p className="font-body text-body-lg text-text-muted-dark max-w-prose">
              Whether starting a monthly SIP or deploying lump-sum capital, we align Equity, Debt,
              and Hybrid mutual funds with your time horizon and risk comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive SIP Calculator */}
      <section className="bg-surface-muted py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="mb-gutter-xl">
            <p className="font-label text-label-sm text-primary">Interactive Planning Tool</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
              SIP Calculator
            </h2>
          </div>

          <div className="bg-surface rounded-lg border border-border-subtle shadow-md p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg justify-center">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="sip-monthly" className="font-label text-label-lg text-on-surface">
                    Monthly Investment
                  </label>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {formatINR(monthly)}
                  </span>
                </div>
                <input
                  id="sip-monthly"
                  type="range"
                  min={1000}
                  max={100000}
                  step={1000}
                  value={monthly}
                  onChange={(e) => setMonthly(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between font-mono text-body-sm text-text-secondary mt-1 tabular-nums">
                  <span>₹1,000</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="sip-return" className="font-label text-label-lg text-on-surface">
                    Expected Annual Return (Illustrative)
                  </label>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {annualRate}%
                  </span>
                </div>
                <input
                  id="sip-return"
                  type="range"
                  min={4}
                  max={20}
                  step={0.5}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between font-mono text-body-sm text-text-secondary mt-1 tabular-nums">
                  <span>4%</span>
                  <span>20%</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="sip-years" className="font-label text-label-lg text-on-surface">
                    Investment Duration
                  </label>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {years} {years === 1 ? 'Year' : 'Years'}
                  </span>
                </div>
                <input
                  id="sip-years"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between font-mono text-body-sm text-text-secondary mt-1 tabular-nums">
                  <span>1 Year</span>
                  <span>30 Years</span>
                </div>
              </div>

              <div className="p-gutter-md rounded-sm bg-surface-muted border border-border-subtle">
                <p className="font-body text-body-sm text-text-secondary">
                  <strong>Disclaimer:</strong> Calculator results are strictly illustrative based
                  on your assumed rate of return. Mutual fund returns are market-linked and are not
                  guaranteed.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-dark text-on-surface-dark rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div>
                  <p className="font-label text-label-sm text-text-muted-dark">
                    ESTIMATED INVESTMENT VALUE
                  </p>
                  <p className="font-mono text-mono-lg text-on-surface-dark tabular-nums mt-1">
                    {formatINR(calculation.totalValue)}
                  </p>
                </div>

                {/* Visual Invested vs Returns Split Bar */}
                <div>
                  <div className="h-2.5 w-full rounded-full overflow-hidden bg-surface-elevated-dark flex">
                    <div
                      className="h-full bg-text-muted-dark transition-all duration-150"
                      style={{ width: `${calculation.investedPct}%` }}
                    />
                    <div
                      className="h-full bg-primary transition-all duration-150"
                      style={{ width: `${100 - calculation.investedPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-body-sm text-text-muted-dark mt-2 tabular-nums">
                    <span>Invested ({calculation.investedPct}%)</span>
                    <span className="text-primary-on-dark">
                      Returns ({100 - calculation.investedPct}%)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-border-dark">
                  <div>
                    <p className="font-label text-label-sm text-text-muted-dark">
                      Total Invested Amount
                    </p>
                    <p className="font-mono text-title-lg text-on-surface-dark tabular-nums mt-1">
                      {formatINR(calculation.invested)}
                    </p>
                  </div>
                  <div>
                    <p className="font-label text-label-sm text-text-muted-dark">
                      Estimated Returns
                    </p>
                    <p className="font-mono text-title-lg text-primary-on-dark tabular-nums mt-1">
                      {formatINR(calculation.estimatedReturns)}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={buildHashHref('/consultation', { service: 'Mutual Funds' })}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/consultation', { service: 'Mutual Funds' });
                }}
                className="w-full inline-flex items-center justify-center gap-gutter-sm py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
              >
                <span>Discuss Your Investment Goals</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mutual Fund Categories */}
      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-gutter-xl">
            Mutual Fund Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {FUND_SOLUTIONS.map((item) => (
              <article
                key={item.title}
                className={`p-gutter-lg rounded-md border ${
                  item.dark
                    ? 'bg-surface-dark text-on-surface-dark border-border-dark'
                    : 'bg-surface-muted text-on-surface border-border-subtle'
                }`}
              >
                <h3
                  className={`font-title text-title-lg ${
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
