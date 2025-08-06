import { type Car } from '@shared/schema';

export interface BreadcrumbItem {
  label: string;
  path?: string;
  isClickable?: boolean;
}

interface NavigationSource {
  source: string;
  params?: Record<string, string>;
}

export function detectNavigationSource(): NavigationSource {
  if (typeof window === 'undefined') {
    return { source: 'direct' };
  }

  const referrer = document.referrer;
  const currentURL = new URL(window.location.href);
  const searchParams = currentURL.searchParams;
  
  // Check if we have navigation state from localStorage
  const navSource = localStorage.getItem('navigationSource');
  if (navSource) {
    try {
      const parsedSource = JSON.parse(navSource);
      localStorage.removeItem('navigationSource'); // Clear after use
      return parsedSource;
    } catch (e) {
      // If parsing fails, continue with referrer-based detection
    }
  }
  
  // Check if coming from specific sections based on referrer
  if (referrer.includes('/buy')) {
    return { 
      source: 'buy',
      params: {
        make: searchParams.get('make') || '',
        model: searchParams.get('model') || '',
        bodyStyle: searchParams.get('bodyStyle') || ''
      }
    };
  }
  
  // Check for home page sections
  if (referrer.includes('/#autodestacados') || referrer.endsWith('/#autodestacados')) {
    return { source: 'autodestacados' };
  }
  
  if (referrer.includes('/#featured') || referrer.endsWith('/#featured')) {
    return { source: 'featured' };
  }
  
  // Check for manufacturer or type-based navigation
  if (searchParams.get('bodyStyle')) {
    return { 
      source: 'browse-by-type',
      params: { bodyStyle: searchParams.get('bodyStyle') || '' }
    };
  }
  
  if (searchParams.get('make')) {
    return { 
      source: 'browse-by-manufacturer',
      params: { make: searchParams.get('make') || '' }
    };
  }
  
  if (referrer.includes('/dashboard')) {
    return { source: 'dashboard' };
  }
  
  // Default to home if coming from main site
  if (referrer && !referrer.includes('/buy') && !referrer.includes('/car/')) {
    return { source: 'home' };
  }
  
  return { source: 'direct' };
}

export function generateBreadcrumbs(car: Car, t: (key: string) => string): BreadcrumbItem[] {
  const navigationSource = detectNavigationSource();
  
  const baseBreadcrumb: BreadcrumbItem = {
    label: t('nav.home'),
    path: '/',
    isClickable: true
  };
  
  const currentCarBreadcrumb: BreadcrumbItem = {
    label: `${car.year} ${car.make} ${car.model}`,
    isClickable: false
  };
  
  switch (navigationSource.source) {
    case 'autodestacados':
    case 'featured':
      return [
        baseBreadcrumb,
        currentCarBreadcrumb
      ];
      
    case 'browse-by-type':
      if (navigationSource.params?.bodyStyle) {
        return [
          baseBreadcrumb,
          {
            label: t(`type.${navigationSource.params.bodyStyle}`) || navigationSource.params.bodyStyle,
            path: `/buy?bodyStyle=${encodeURIComponent(navigationSource.params.bodyStyle)}`,
            isClickable: true
          },
          currentCarBreadcrumb
        ];
      }
      return [baseBreadcrumb, currentCarBreadcrumb];
      
    case 'browse-by-manufacturer':
      if (navigationSource.params?.make) {
        return [
          baseBreadcrumb,
          {
            label: navigationSource.params.make,
            path: `/buy?make=${encodeURIComponent(navigationSource.params.make)}`,
            isClickable: true
          },
          currentCarBreadcrumb
        ];
      }
      return [baseBreadcrumb, currentCarBreadcrumb];
      
    case 'buy':
      // Full breadcrumb for buy page navigation
      const buyBreadcrumbs: BreadcrumbItem[] = [
        baseBreadcrumb,
        {
          label: t('nav.buy'),
          path: '/buy',
          isClickable: true
        }
      ];
      
      // Add make if it exists
      if (car.make) {
        buyBreadcrumbs.push({
          label: car.make,
          path: `/buy?make=${encodeURIComponent(car.make)}`,
          isClickable: true
        });
      }
      
      buyBreadcrumbs.push(currentCarBreadcrumb);
      return buyBreadcrumbs;
      
    case 'dashboard':
      return [
        {
          label: t('nav.dashboard') || 'Dashboard',
          path: '/dashboard',
          isClickable: true
        },
        currentCarBreadcrumb
      ];
      
    case 'home':
    case 'direct':
    default:
      return [
        baseBreadcrumb,
        currentCarBreadcrumb
      ];
  }
}