import {
  Building2,
  CandlestickChart,
  Car,
  HeartPulse,
  Landmark,
  PlaneTakeoff,
  ShieldCheck,
  ShieldPlus,
  TrendingUp,
} from 'lucide-react';
import { ServiceNavItem } from '../lib/siteData';

export function ServiceIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: ServiceNavItem['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'shield-heart':
      return <ShieldPlus className={className} aria-hidden="true" />;
    case 'verified-user':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'health':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'car':
      return <Car className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'candlestick':
      return <CandlestickChart className={className} aria-hidden="true" />;
    case 'bank':
      return <Landmark className={className} aria-hidden="true" />;
    case 'plane':
      return <PlaneTakeoff className={className} aria-hidden="true" />;
  }
}
