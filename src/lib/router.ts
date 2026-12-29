import { RoutePath } from './siteData';

export interface ParsedRoute {
  path: RoutePath;
  service?: string;
}

const VALID_PATHS = new Set<RoutePath>([
  '/',
  '/about',
  '/lic-insurance',
  '/general-insurance',
  '/health-insurance',
  '/motor-insurance',
  '/non-motor-insurance',
  '/mutual-funds',
  '/equity-investment',
  '/loan-services',
  '/tours-travel',
  '/contact',
  '/consultation',
]);

export function parseHashRoute(hash: string): ParsedRoute {
  const cleaned = hash.replace(/^#/, '') || '/';
  const [rawPath, rawQuery] = cleaned.split('?');
  const normalizedPath = (rawPath.startsWith('/') ? rawPath : `/${rawPath}`) as RoutePath;
  const path = VALID_PATHS.has(normalizedPath) ? normalizedPath : '/';

  let service: string | undefined;
  if (rawQuery) {
    const params = new URLSearchParams(rawQuery);
    const paramService = params.get('service');
    if (paramService) {
      service = paramService;
    }
  }
  return { path, service };
}

export function buildHashHref(path: RoutePath, params?: { service?: string }): string {
  if (params?.service) {
    return `#${path}?service=${encodeURIComponent(params.service)}`;
  }
  return `#${path}`;
}

export function navigateTo(path: RoutePath, params?: { service?: string; sectionId?: string }) {
  const nextHash = buildHashHref(path, params);
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  } else {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }

  if (params?.sectionId) {
    window.setTimeout(() => {
      const target = document.getElementById(params.sectionId!);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
