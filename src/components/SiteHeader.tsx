import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import {
  CONTACT,
  IMAGES,
  RoutePath,
  SERVICE_ITEMS,
  buildWhatsAppUrl,
} from '../lib/siteData';
import { buildHashHref, navigateTo } from '../lib/router';
import { SafeImage } from './SafeImage';
import { ServiceIcon } from './ServiceIcon';

const SERVICE_PATHS = new Set<RoutePath>(SERVICE_ITEMS.map((item) => item.path));

interface SiteHeaderProps {
  currentPath: RoutePath;
}

export function SiteHeader({ currentPath }: SiteHeaderProps) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [currentPath]);

  const isServiceActive = SERVICE_PATHS.has(currentPath);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMegaOpen(false);
    setMobileOpen(false);
    navigateTo(path);
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-surface-dark text-on-surface-dark border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-gutter-lg py-2 flex flex-wrap items-center justify-between gap-gutter-sm">
          <p className="font-label text-label-sm text-text-muted-dark">
            {CONTACT.tagline} — Personal Financial &amp; Lifestyle Advisory
          </p>
          <div className="flex items-center gap-gutter-md">
            <a
              href={buildWhatsAppUrl(
                'Hello Ritesh Saglani, I would like to schedule a consultation.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-dark hover:text-primary transition-colors duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-primary-on-dark" aria-hidden="true" />
              <span>WhatsApp Advisory</span>
            </a>
            <a
              href={CONTACT.phoneHref}
              className="font-label text-label-sm text-text-muted-dark hover:text-on-surface-dark transition-colors duration-150 whitespace-nowrap"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-lg">
          {/* Brand Logo */}
          <a
            href={buildHashHref('/')}
            onClick={(e) => handleNav(e, '/')}
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <SafeImage
              src={IMAGES.logo}
              alt="Akshar — Ritesh Saglani Official Logo"
              className="h-11 w-11 rounded-sm object-contain bg-surface border border-border-subtle"
              fallbackLabel="RS"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-on-surface tracking-tight whitespace-nowrap">
                {CONTACT.brandName}
              </span>
              <span className="font-label text-label-sm text-text-secondary whitespace-nowrap">
                {CONTACT.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
            <a
              href={buildHashHref('/')}
              onClick={(e) => handleNav(e, '/')}
              aria-current={currentPath === '/' ? 'page' : undefined}
              className={`font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap ${
                currentPath === '/'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface hover:text-primary'
              }`}
            >
              Home
            </a>
            <a
              href={buildHashHref('/about')}
              onClick={(e) => handleNav(e, '/about')}
              aria-current={currentPath === '/about' ? 'page' : undefined}
              className={`font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap ${
                currentPath === '/about'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface hover:text-primary'
              }`}
            >
              About Us
            </a>

            {/* Services Mega Menu Trigger */}
            <div className="relative" ref={megaRef}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="services-mega-menu"
                onClick={() => setMegaOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isServiceActive
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-on-surface hover:text-primary'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {megaOpen && (
                <div
                  id="services-mega-menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[760px] z-50"
                >
                  <div className="bg-surface border border-border-subtle rounded-md shadow-xl p-gutter-lg grid grid-cols-3 gap-gutter-md">
                    {SERVICE_ITEMS.map((item) => {
                      const active = currentPath === item.path;
                      return (
                        <a
                          key={item.path}
                          href={buildHashHref(item.path)}
                          onClick={(e) => handleNav(e, item.path)}
                          className={`flex items-start gap-gutter-sm p-gutter-sm rounded-sm transition-colors duration-150 ${
                            active ? 'bg-primary-soft' : 'hover:bg-surface-muted'
                          }`}
                        >
                          <ServiceIcon
                            icon={item.icon}
                            className="w-5 h-5 text-primary mt-0.5 shrink-0"
                          />
                          <div>
                            <div
                              className={`font-title text-title-md ${
                                active ? 'text-on-primary-soft' : 'text-on-surface'
                              }`}
                            >
                              {item.label}
                            </div>
                            <div className="font-body text-body-sm text-text-secondary">
                              {item.shortDesc}
                            </div>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <a
              href={buildHashHref('/contact')}
              onClick={(e) => handleNav(e, '/contact')}
              aria-current={currentPath === '/contact' ? 'page' : undefined}
              className={`font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap ${
                currentPath === '/contact'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface hover:text-primary'
              }`}
            >
              Contact Us
            </a>
          </nav>

          {/* Header CTA + Mobile Toggle */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href={buildHashHref('/consultation')}
              onClick={(e) => handleNav(e, '/consultation')}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              Get Consultation
            </a>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-border-subtle text-on-surface hover:bg-surface-muted transition-colors duration-150"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-surface border-t border-border-subtle px-gutter-lg py-gutter-lg max-h-[80vh] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-sm">
              <a
                href={buildHashHref('/')}
                onClick={(e) => handleNav(e, '/')}
                className={`px-gutter-sm py-2 rounded-sm font-label text-label-lg ${
                  currentPath === '/'
                    ? 'bg-primary-soft text-on-primary-soft'
                    : 'text-on-surface hover:bg-surface-muted'
                }`}
              >
                Home
              </a>
              <a
                href={buildHashHref('/about')}
                onClick={(e) => handleNav(e, '/about')}
                className={`px-gutter-sm py-2 rounded-sm font-label text-label-lg ${
                  currentPath === '/about'
                    ? 'bg-primary-soft text-on-primary-soft'
                    : 'text-on-surface hover:bg-surface-muted'
                }`}
              >
                About Us
              </a>

              <div className="border-y border-border-subtle py-gutter-sm my-gutter-xs">
                <p className="px-gutter-sm pb-2 font-label text-label-sm text-text-secondary">
                  SERVICES
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {SERVICE_ITEMS.map((item) => (
                    <a
                      key={item.path}
                      href={buildHashHref(item.path)}
                      onClick={(e) => handleNav(e, item.path)}
                      className={`px-gutter-sm py-2 rounded-sm font-body text-body-md ${
                        currentPath === item.path
                          ? 'bg-primary-soft text-on-primary-soft font-semibold'
                          : 'text-on-surface hover:bg-surface-muted'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              <a
                href={buildHashHref('/contact')}
                onClick={(e) => handleNav(e, '/contact')}
                className={`px-gutter-sm py-2 rounded-sm font-label text-label-lg ${
                  currentPath === '/contact'
                    ? 'bg-primary-soft text-on-primary-soft'
                    : 'text-on-surface hover:bg-surface-muted'
                }`}
              >
                Contact Us
              </a>
              <a
                href={buildHashHref('/consultation')}
                onClick={(e) => handleNav(e, '/consultation')}
                className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover"
              >
                Get Consultation
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
