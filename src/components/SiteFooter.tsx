import { ArrowUp, MessageCircle } from 'lucide-react';
import { CONTACT, IMAGES, RoutePath, buildWhatsAppUrl } from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';
import { SafeImage } from './SafeImage';

export function SiteFooter() {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <footer className="bg-surface-dark text-on-surface-dark border-t border-border-dark mt-auto">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <SafeImage
              src={IMAGES.logo}
              alt="Akshar — Ritesh Saglani Official Logo"
              className="h-11 w-11 rounded-sm object-contain bg-surface border border-border-subtle"
              fallbackLabel="RS"
            />
            <span className="font-headline text-title-lg text-on-surface-dark">
              {CONTACT.brandName}
            </span>
          </div>
          <p className="font-body text-body-sm text-text-muted-dark">
            Trusted financial services, insurance, investment guidance, loan advisory, and curated
            tours &amp; travel under one unified brand.
          </p>
          <p className="font-label text-label-sm text-primary-on-dark">{CONTACT.tagline}</p>
        </div>

        <div>
          <h3 className="font-title text-title-md text-on-surface-dark mb-gutter-md">
            Quick Navigation
          </h3>
          <ul className="flex flex-col gap-gutter-sm">
            <li>
              <a
                href={buildHashHref('/')}
                onClick={(e) => handleNav(e, '/')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/about')}
                onClick={(e) => handleNav(e, '/about')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/mutual-funds')}
                onClick={(e) => handleNav(e, '/mutual-funds')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Mutual Funds &amp; SIP Calculator
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/equity-investment')}
                onClick={(e) => handleNav(e, '/equity-investment')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Equity &amp; Investment
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/loan-services')}
                onClick={(e) => handleNav(e, '/loan-services')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Loan Services
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/tours-travel')}
                onClick={(e) => handleNav(e, '/tours-travel')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Tours &amp; Travel
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/contact')}
                onClick={(e) => handleNav(e, '/contact')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-title text-title-md text-on-surface-dark mb-gutter-md">
            Insurance Services
          </h3>
          <ul className="flex flex-col gap-gutter-sm">
            <li>
              <a
                href={buildHashHref('/lic-insurance')}
                onClick={(e) => handleNav(e, '/lic-insurance')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Life &amp; LIC Insurance
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/general-insurance')}
                onClick={(e) => handleNav(e, '/general-insurance')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                General Insurance (GIC)
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/health-insurance')}
                onClick={(e) => handleNav(e, '/health-insurance')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Health Insurance
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/motor-insurance')}
                onClick={(e) => handleNav(e, '/motor-insurance')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Motor Insurance
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/non-motor-insurance')}
                onClick={(e) => handleNav(e, '/non-motor-insurance')}
                className="font-body text-body-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Non-Motor Insurance
              </a>
            </li>
            <li>
              <a
                href={buildHashHref('/consultation')}
                onClick={(e) => handleNav(e, '/consultation')}
                className="font-body text-body-sm text-primary-on-dark hover:text-on-surface-dark transition-colors duration-150"
              >
                Get Consultation
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-title text-title-md text-on-surface-dark mb-gutter-md">
            Contact Details
          </h3>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-text-muted-dark">
            <li>
              Phone:{' '}
              <a href={CONTACT.phoneHref} className="hover:text-on-surface-dark">
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              Email:{' '}
              <a href={CONTACT.emailHref} className="hover:text-on-surface-dark break-all">
                {CONTACT.email}
              </a>
            </li>
            <li>Office: {CONTACT.officeAddress}</li>
          </ul>
          <div className="flex flex-wrap items-center gap-2 mt-gutter-md">
            <a
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps Office Location"
              title="Office Location on Map"
              className="w-9 h-9 rounded-full bg-surface-elevated-dark border border-border-dark flex items-center justify-center text-on-surface-dark hover:border-primary hover:text-primary transition-colors duration-150"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
            </a>
            <a
              href={buildWhatsAppUrl('Hello Ritesh Saglani, I would like to connect.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-hover transition-colors duration-150"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border-dark">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-text-muted-dark">
            © 2026 Ritesh Saglani. All rights reserved. Mutual fund investments are subject to
            market risks.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-dark hover:text-primary transition-colors duration-150 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
