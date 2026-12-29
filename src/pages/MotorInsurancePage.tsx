import { useState } from 'react';
import {
  BadgeCheck,
  Bike,
  Car,
  MessageCircle,
  RefreshCw,
  Truck,
  Wrench,
} from 'lucide-react';
import { IMAGES, buildWhatsAppUrl } from '../lib/siteData';
import { submitInquiryEmail } from '../lib/formSubmit';
import { SafeImage } from '../components/SafeImage';
import { FeedbackState, FormFeedback } from '../components/FormFeedback';

export function MotorInsurancePage() {
  const [vehicleType, setVehicleType] = useState('Car');
  const [regNumber, setRegNumber] = useState('');
  const [coverType, setCoverType] = useState('Comprehensive');
  const [phone, setPhone] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({ status: 'idle' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanReg = regNumber.trim().toUpperCase();
    const cleanPhone = phone.trim();
    if (!cleanReg || cleanPhone.length < 8) {
      setFeedback({
        status: 'error',
        message: 'Please enter a valid registration number and mobile number.',
      });
      return;
    }

    setFeedback({ status: 'sending', message: 'Preparing your motor insurance enquiry...' });
    const result = await submitInquiryEmail({
      subject: `New Motor Insurance Enquiry — ${vehicleType} (${cleanReg})`,
      fields: {
        Service: 'Motor Insurance',
        Vehicle_Type: vehicleType,
        Registration_Number: cleanReg,
        Cover_Type: coverType,
        Mobile: cleanPhone,
      },
      whatsappText: `Motor Insurance Enquiry: ${vehicleType} | Reg: ${cleanReg} | Cover: ${coverType} | Mobile: ${cleanPhone}`,
      emailBody: `Service: Motor Insurance\nVehicle Type: ${vehicleType}\nRegistration Number: ${cleanReg}\nCover Type: ${coverType}\nMobile: ${cleanPhone}`,
    });

    setFeedback({
      status: 'done',
      delivered: result.delivered,
      name: cleanReg,
      summary: `Your ${vehicleType} (${coverType}) quote request`,
      emailHref: result.emailHref,
      whatsappHref: result.whatsappHref,
    });

    if (result.delivered) {
      setRegNumber('');
      setPhone('');
    }
  };

  return (
    <>
      <section className="relative bg-surface-dark text-on-surface-dark overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.motorLuxury}
            alt="Modern dark sedan parked beside concrete architecture"
            className="w-full h-full object-cover opacity-35"
            fallbackLabel="Motor Protection"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-dark/90 to-surface-dark/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-lg py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-on-dark">
              Motor &amp; Fleet Protection
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance">
              Complete Cover for Cars, Two-Wheelers &amp; Commercial Vehicles.
            </h1>
            <p className="font-body text-body-lg text-text-muted-dark max-w-prose">
              Get transparent IDV valuation, zero-depreciation add-ons, fast renewal assistance, and
              dedicated support during motor claims.
            </p>
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface text-on-surface rounded-md p-gutter-xl shadow-2xl border border-border-subtle flex flex-col gap-gutter-md"
            >
              <h2 className="font-headline text-headline-sm text-on-surface">
                Quick Vehicle Insurance Enquiry
              </h2>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Vehicle Type</span>
                <select
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                >
                  <option value="Car">Private Car</option>
                  <option value="Two-Wheeler">Two-Wheeler</option>
                  <option value="Commercial Vehicle">Commercial Vehicle</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  Registration Number
                </span>
                <input
                  type="text"
                  value={regNumber}
                  onChange={(e) => setRegNumber(e.target.value)}
                  required
                  placeholder="e.g. MH 34 AB 1234"
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-mono text-mono-md uppercase"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">Cover Type</span>
                  <select
                    value={coverType}
                    onChange={(e) => setCoverType(e.target.value)}
                    className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                  >
                    <option value="Comprehensive">Comprehensive</option>
                    <option value="Third-Party">Third-Party</option>
                  </select>
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">Mobile Number</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-gutter-md py-2.5 rounded-sm border border-border-subtle font-body text-body-md"
                  />
                </label>
              </div>

              <FormFeedback state={feedback} />

              <div className="flex flex-col sm:flex-row gap-gutter-sm">
                <button
                  type="submit"
                  className="flex-1 py-3 px-gutter-md rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Get Motor Quote
                </button>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Ritesh Saglani, I have a Motor Insurance enquiry.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded-sm border border-border-subtle bg-surface-muted text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-gutter-xl">
            Motor Coverage &amp; Support
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <article className="p-gutter-lg rounded-md bg-surface-muted border border-border-subtle">
              <Car className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">Car Insurance</h3>
              <p className="font-body text-body-sm text-text-secondary mt-2">
                Own-damage, zero-depreciation, engine protect, and roadside assistance.
              </p>
            </article>
            <article className="p-gutter-lg rounded-md bg-surface-muted border border-border-subtle">
              <Bike className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">
                Two-Wheeler Insurance
              </h3>
              <p className="font-body text-body-sm text-text-secondary mt-2">
                Single and multi-year protection for scooters and motorcycles.
              </p>
            </article>
            <article className="p-gutter-lg rounded-md bg-surface-muted border border-border-subtle">
              <Truck className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">
                Commercial Vehicle Insurance
              </h3>
              <p className="font-body text-body-sm text-text-secondary mt-2">
                Goods carriers, passenger vehicles, and business fleet coverage.
              </p>
            </article>
            <article className="p-gutter-lg rounded-md bg-surface-muted border border-border-subtle">
              <BadgeCheck className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-on-surface mt-3">
                Comprehensive &amp; Third-Party
              </h3>
              <p className="font-body text-body-sm text-text-secondary mt-2">
                Choose full own-damage + liability or mandatory third-party cover.
              </p>
            </article>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg mt-gutter-lg">
            <div className="p-gutter-xl rounded-md bg-surface-dark text-on-surface-dark flex items-start gap-gutter-md">
              <RefreshCw className="w-7 h-7 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-title text-title-lg text-on-surface-dark">Renewal Assistance</h3>
                <p className="font-body text-body-md text-text-muted-dark mt-1">
                  Timely reminders, No-Claim Bonus (NCB) preservation, and instant policy issuance
                  before expiry.
                </p>
              </div>
            </div>
            <div className="p-gutter-xl rounded-md bg-surface-muted border border-border-subtle flex items-start gap-gutter-md">
              <Wrench className="w-7 h-7 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-title text-title-lg text-on-surface">Claims Assistance</h3>
                <p className="font-body text-body-md text-text-secondary mt-1">
                  Step-by-step guidance for cashless garage coordination, surveyor inspection, and
                  documentation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
