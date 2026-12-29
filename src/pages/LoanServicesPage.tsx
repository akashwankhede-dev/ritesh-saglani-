import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Home,
  MessageCircle,
  ShieldPlus,
  Store,
  TrendingUp,
} from 'lucide-react';
import { IMAGES, buildWhatsAppUrl, formatINR } from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';
import { SafeImage } from '../components/SafeImage';

const LOAN_OFFERINGS = [
  {
    icon: ShieldPlus,
    title: 'Loan Against Policy (LIC & Life)',
    desc: 'Unlock up to 85%–90% of the surrender value on eligible LIC and endowment policies without surrendering your life cover or losing accrued bonuses.',
  },
  {
    icon: TrendingUp,
    title: 'Loan Against Mutual Funds (LAMF)',
    desc: 'Digitally lien-mark equity or debt mutual fund units for an instant overdraft facility—pay interest only on the amount utilized while staying invested.',
  },
  {
    icon: Home,
    title: 'Home Loan & Balance Transfer',
    desc: 'New home purchase, construction financing, or balance transfer of existing housing loans to lower interest rates with transparent documentation.',
  },
  {
    icon: Building2,
    title: 'Loan Against Property (LAP)',
    desc: 'High-value secured funding against residential or commercial property with longer tenures for business expansion or major family milestones.',
  },
  {
    icon: Store,
    title: 'Business & MSME Loans',
    desc: 'Working capital limits, term loans, and equipment finance tailored for traders, self-employed professionals, and growing enterprises.',
  },
  {
    icon: GraduationCap,
    title: 'Personal & Education Loans',
    desc: 'Fast-track personal funding for urgent needs or structured education loans for domestic and international higher studies.',
  },
];

const LOAN_CATEGORIES = [
  { label: 'Loan Against Policy (LIC & Life) — ~9.5% p.a.', rate: 9.5 },
  { label: 'Loan Against Mutual Funds (LAMF) — ~10.25% p.a.', rate: 10.25 },
  { label: 'Home Loan / Balance Transfer — ~8.6% p.a.', rate: 8.6 },
  { label: 'Loan Against Property (LAP) — ~9.75% p.a.', rate: 9.75 },
  { label: 'Business / Personal Loan — ~12.0% p.a.', rate: 12.0 },
];

export function LoanServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState(LOAN_CATEGORIES[0].label);
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(9.5);
  const [tenure, setTenure] = useState(5);

  const emiData = useMemo(() => {
    const P = Math.max(0, amount || 0);
    const annualRate = Math.max(0.1, rate || 9.5);
    const years = Math.max(1, tenure || 5);
    const r = annualRate / 12 / 100;
    const n = years * 12;
    const factor = Math.pow(1 + r, n);
    const emi = factor > 1 ? (P * r * factor) / (factor - 1) : 0;
    const total = emi * n;
    const interest = Math.max(0, total - P);
    return { emi, interest, total };
  }, [amount, rate, tenure]);

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    const match = LOAN_CATEGORIES.find((c) => c.label === value);
    if (match) {
      setRate(match.rate);
    }
  };

  return (
    <>
      <section className="bg-surface-dark text-on-surface-dark py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">
              Loan &amp; Liquidity Advisory
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
              Smart Loan Solutions Against Your Assets &amp; Goals.
            </h1>
            <p className="font-body text-body-lg text-text-muted-dark max-w-2xl">
              Never break long-term compounding for short-term cash needs. Unlock instant liquidity
              with Loan Against Policy (LIC &amp; Life) and Loan Against Mutual Funds, or secure
              competitive Home, Property, Business, and Personal loans with end-to-end advisory.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href={buildHashHref('/consultation', { service: 'Loan Services' })}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/consultation', { service: 'Loan Services' });
                }}
                className="inline-flex items-center gap-2 px-gutter-lg py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
              >
                <span>Get Loan Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl('Hello Ritesh Saglani, I have a Loan Services enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-gutter-lg py-3.5 rounded-sm bg-surface-elevated-dark text-on-surface-dark border border-border-dark font-label text-label-lg hover:border-primary transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4 text-primary-on-dark" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-surface-elevated-dark border border-border-dark rounded-md overflow-hidden">
              <SafeImage
                src={IMAGES.heroWealth}
                alt="Wealth-backed loan and liquidity advisory"
                className="w-full h-64 object-cover"
                fallbackLabel="Liquidity Advisory"
              />
              <div className="p-gutter-lg">
                <h2 className="font-headline text-title-lg text-on-surface-dark mb-1">
                  Keep Your Investments Growing
                </h2>
                <p className="font-body text-body-sm text-text-muted-dark">
                  Pledge eligible LIC policies or mutual fund units for quick overdraft or term
                  liquidity while your policy bonuses and SIP compounding continue uninterrupted.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="loan-solutions" className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <p className="font-label text-label-sm text-primary mb-gutter-xs">
              Specialized Loan Offerings
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Comprehensive Loan &amp; Credit Solutions
            </h2>
            <p className="font-body text-body-md text-text-secondary mt-gutter-sm">
              Structured secured and unsecured financing matched to your asset profile, cash flow,
              and repayment comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {LOAN_OFFERINGS.map((loan) => {
              const Icon = loan.icon;
              return (
                <article
                  key={loan.title}
                  className="bg-surface-muted border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <div className="w-11 h-11 rounded-sm bg-primary-soft flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">{loan.title}</h3>
                  <p className="font-body text-body-sm text-text-secondary">{loan.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Loan EMI Estimator */}
      <section className="bg-surface-muted py-section-lg border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary">Quick Estimator</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Plan Your Loan EMI &amp; Liquidity
            </h2>
            <p className="font-body text-body-md text-text-secondary">
              Estimate monthly repayments across Loan Against Policy, Loan Against Mutual Funds,
              Home Loan, or Business Loan before you apply.
            </p>
            <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <div className="flex items-start gap-gutter-sm">
                <CheckCircle2
                  className="w-5 h-5 text-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-body-sm text-on-surface">
                  Zero prepayment penalty on most Loan Against MF &amp; Policy overdrafts
                </span>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <CheckCircle2
                  className="w-5 h-5 text-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-body-sm text-on-surface">
                  Side-by-side lender comparison for lowest effective interest rates
                </span>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <CheckCircle2
                  className="w-5 h-5 text-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-body-sm text-on-surface">
                  Dedicated Chandrapur &amp; remote documentation assistance
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface border border-border-subtle rounded-md p-gutter-xl shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md mb-gutter-lg">
              <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                <span className="font-label text-label-lg text-on-surface">Loan Category</span>
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                >
                  {LOAN_CATEGORIES.map((cat) => (
                    <option key={cat.label} value={cat.label}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Loan Amount (₹)</span>
                <input
                  type="number"
                  min={50000}
                  max={50000000}
                  step={50000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-mono text-body-md tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  Interest Rate (% p.a.)
                </span>
                <input
                  type="number"
                  min={6}
                  max={24}
                  step={0.1}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-mono text-body-md tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-lg text-on-surface">Tenure (Years)</span>
                  <span className="font-mono text-label-lg text-primary tabular-nums">
                    {tenure} {tenure === 1 ? 'Year' : 'Years'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md p-gutter-lg rounded-sm bg-surface-dark text-on-surface-dark">
              <div>
                <p className="font-label text-label-sm text-text-muted-dark">
                  ESTIMATED MONTHLY EMI
                </p>
                <p className="font-mono text-headline-sm text-primary-on-dark mt-1 tabular-nums">
                  {formatINR(emiData.emi)}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm text-text-muted-dark">TOTAL INTEREST</p>
                <p className="font-mono text-title-lg text-on-surface-dark mt-1 tabular-nums">
                  {formatINR(emiData.interest)}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm text-text-muted-dark">TOTAL PAYABLE</p>
                <p className="font-mono text-title-lg text-on-surface-dark mt-1 tabular-nums">
                  {formatINR(emiData.total)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section-lg border-t border-border-subtle">
        <div className="max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Need Quick Liquidity Without Breaking Your Portfolio?
          </h2>
          <p className="font-body text-body-md text-text-secondary max-w-2xl">
            Share your policy, mutual fund holding, or property requirement for an unbiased
            eligibility check and rate comparison.
          </p>
          <a
            href={buildHashHref('/consultation', { service: 'Loan Services' })}
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/consultation', { service: 'Loan Services' });
            }}
            className="inline-flex items-center gap-2 px-gutter-xl py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150"
          >
            <span>Get Loan Consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
