/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ParsedRoute, parseHashRoute } from './lib/router';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { AboutUsPage } from './pages/AboutUsPage';
import { LicInsurancePage } from './pages/LicInsurancePage';
import { GeneralInsurancePage } from './pages/GeneralInsurancePage';
import { HealthInsurancePage } from './pages/HealthInsurancePage';
import { MotorInsurancePage } from './pages/MotorInsurancePage';
import { NonMotorInsurancePage } from './pages/NonMotorInsurancePage';
import { MutualFundsPage } from './pages/MutualFundsPage';
import { EquityInvestmentPage } from './pages/EquityInvestmentPage';
import { LoanServicesPage } from './pages/LoanServicesPage';
import { ToursTravelPage } from './pages/ToursTravelPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { GetConsultationPage } from './pages/GetConsultationPage';

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const renderPage = () => {
    switch (route.path) {
      case '/about':
        return <AboutUsPage />;
      case '/lic-insurance':
        return <LicInsurancePage />;
      case '/general-insurance':
        return <GeneralInsurancePage />;
      case '/health-insurance':
        return <HealthInsurancePage />;
      case '/motor-insurance':
        return <MotorInsurancePage />;
      case '/non-motor-insurance':
        return <NonMotorInsurancePage />;
      case '/mutual-funds':
        return <MutualFundsPage />;
      case '/equity-investment':
        return <EquityInvestmentPage />;
      case '/loan-services':
        return <LoanServicesPage />;
      case '/tours-travel':
        return <ToursTravelPage />;
      case '/contact':
        return <ContactUsPage />;
      case '/consultation':
        return <GetConsultationPage initialService={route.service} />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  if (route.path === '/consultation') {
    return (
      <div className="min-h-screen flex flex-col bg-surface-muted text-on-surface">
        <GetConsultationPage initialService={route.service} />
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <SiteHeader currentPath={route.path} />
      <main className="flex-1 flex flex-col">{renderPage()}</main>
      <SiteFooter />
    </div>
  );
}
