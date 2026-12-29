import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Heart,
  MessageCircle,
  PlaneTakeoff,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { IMAGES, buildWhatsAppUrl } from '../lib/siteData';
import { submitInquiryEmail } from '../lib/formSubmit';
import { SafeImage } from '../components/SafeImage';
import { FeedbackState, FormFeedback } from '../components/FormFeedback';

const TRAVEL_TYPES = [
  {
    icon: Users,
    title: 'Family Holidays',
    desc: 'Comfortable pacing for all ages.',
    dark: false,
  },
  {
    icon: Heart,
    title: 'Honeymoon Packages',
    desc: 'Private resorts & curated experiences.',
    dark: false,
  },
  {
    icon: Users,
    title: 'Group Tours',
    desc: 'Escorted fixed-departure itineraries.',
    dark: false,
  },
  {
    icon: Briefcase,
    title: 'Corporate Travel',
    desc: 'Executive offsites & MICE logistics.',
    dark: false,
  },
  {
    icon: SlidersHorizontal,
    title: 'Customized Planning',
    desc: '100% tailored to your dates & style.',
    dark: true,
  },
];

export function ToursTravelPage() {
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [budget, setBudget] = useState('₹50,000 – ₹1,50,000');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({ status: 'idle' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanDest = destination.trim();
    const cleanName = contactName.trim();
    const cleanPhone = contactPhone.trim();

    if (!cleanDest || !cleanName || cleanPhone.length < 8) {
      setFeedback({
        status: 'error',
        message: 'Please enter a destination, your name, and a valid contact number.',
      });
      return;
    }

    setFeedback({ status: 'sending', message: 'Preparing your bespoke travel itinerary request...' });
    const result = await submitInquiryEmail({
      subject: `New Tours & Travel Inquiry — ${cleanDest}`,
      fields: {
        Service: 'Tours & Travel',
        Destination: cleanDest,
        Travel_Date: travelDate || 'Flexible',
        Travellers: travellers,
        Budget: budget,
        Name: cleanName,
        Mobile: cleanPhone,
      },
      whatsappText: `Travel Enquiry: ${cleanDest} | Date: ${travelDate || 'Flexible'} | Travellers: ${travellers} | Budget: ${budget} | ${cleanName} (${cleanPhone})`,
      emailBody: `Service: Tours & Travel\nDestination: ${cleanDest}\nPreferred Date: ${travelDate || 'Flexible'}\nTravellers: ${travellers}\nBudget: ${budget}\nName: ${cleanName}\nMobile: ${cleanPhone}`,
    });

    setFeedback({
      status: 'done',
      delivered: result.delivered,
      name: cleanName,
      summary: `Your travel inquiry for ${cleanDest}`,
      emailHref: result.emailHref,
      whatsappHref: result.whatsappHref,
    });

    if (result.delivered) {
      setDestination('');
      setTravelDate('');
      setTravellers('2');
      setContactName('');
      setContactPhone('');
    }
  };

  return (
    <>
      {/* Full-Bleed Travel Hero */}
      <section className="relative bg-surface-dark text-on-surface-dark min-h-[540px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.travelInternational}
            alt="Dramatic coastal cliffs at sunset"
            className="w-full h-full object-cover"
            fallbackLabel="Tours & Travel"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/65 to-surface-dark/20" />
        </div>

        <div className="relative max-w-7xl mx-auto w-full px-gutter-lg py-section-lg flex flex-col md:flex-row md:items-end justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">FREEDOM TO EXPLORE</p>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface-dark text-balance">
              Curated Journeys, Planned Without Stress.
            </h1>
            <p className="font-body text-body-lg text-on-surface-elevated-dark max-w-prose">
              From serene domestic retreats to bespoke international holidays, corporate offsites,
              and honeymoon escapes—crafted around your dates and budget.
            </p>
          </div>
          <a
            href="#travel-enquiry"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('travel-enquiry')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-gutter-sm px-gutter-xl py-4 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 shrink-0 whitespace-nowrap"
          >
            <span>Plan Your Dream Trip</span>
            <PlaneTakeoff className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Signature Tour Categories */}
      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="mb-gutter-xl">
            <p className="font-label text-label-sm text-primary">Travel Experiences</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
              Signature Tour Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl mb-gutter-xl">
            <article className="group rounded-lg overflow-hidden border border-border-subtle bg-surface shadow-sm">
              <div className="h-64 overflow-hidden">
                <SafeImage
                  src={IMAGES.travelDomestic}
                  alt="Misty Himalayan mountain valley at sunrise"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackLabel="Domestic Tour Packages"
                />
              </div>
              <div className="p-gutter-lg">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Domestic Tour Packages
                </h3>
                <p className="font-body text-body-md text-text-secondary mt-2">
                  Himalayan retreats, Kerala backwaters, Rajasthan heritage circuits, and coastal
                  escapes with vetted stays and transfers.
                </p>
              </div>
            </article>

            <article className="group rounded-lg overflow-hidden border border-border-subtle bg-surface shadow-sm">
              <div className="h-64 overflow-hidden">
                <SafeImage
                  src={IMAGES.travelInternational}
                  alt="Mediterranean coastal cliffs at sunset"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackLabel="International Tour Packages"
                />
              </div>
              <div className="p-gutter-lg">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  International Tour Packages
                </h3>
                <p className="font-body text-body-md text-text-secondary mt-2">
                  Europe, Southeast Asia, Dubai, and island getaways complete with flights, visas,
                  hotels, and travel insurance.
                </p>
              </div>
            </article>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
            {TRAVEL_TYPES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`p-gutter-lg rounded-md border ${
                    item.dark
                      ? 'bg-surface-dark text-on-surface-dark border-border-dark'
                      : 'bg-surface-muted text-on-surface border-border-subtle'
                  }`}
                >
                  <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  <h3
                    className={`font-title text-title-md mt-2 ${
                      item.dark ? 'text-on-surface-dark' : 'text-on-surface'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`font-body text-body-sm mt-1 ${
                      item.dark ? 'text-text-muted-dark' : 'text-text-secondary'
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Travel Enquiry Form */}
      <section
        id="travel-enquiry"
        className="bg-surface-muted py-section-lg border-t border-border-subtle"
      >
        <div className="max-w-4xl mx-auto px-gutter-lg">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-surface rounded-lg border border-border-subtle p-gutter-xl shadow-md flex flex-col gap-gutter-lg"
          >
            <div>
              <p className="font-label text-label-sm text-primary">Bespoke Itinerary Request</p>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                Plan Your Dream Trip
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Destination</span>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  required
                  placeholder="e.g. Switzerland, Kashmir, Bali"
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  Preferred Travel Date
                </span>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  Number of Travellers
                </span>
                <input
                  type="number"
                  min={1}
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Approximate Budget</span>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                >
                  <option value="Under ₹50,000">Under ₹50,000</option>
                  <option value="₹50,000 – ₹1,50,000">₹50,000 – ₹1,50,000</option>
                  <option value="₹1,50,000 – ₹3,50,000">₹1,50,000 – ₹3,50,000</option>
                  <option value="₹3,50,000+">₹3,50,000+</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Your Name</span>
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  required
                  placeholder="Full Name"
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  Mobile / WhatsApp Number
                </span>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  required
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                />
              </label>
            </div>

            <FormFeedback state={feedback} />

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="submit"
                className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 cursor-pointer"
              >
                <span>Plan Your Dream Trip</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello Ritesh Saglani, I have a Tours & Travel enquiry.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-3.5 rounded-sm border border-border-subtle bg-surface-muted text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
