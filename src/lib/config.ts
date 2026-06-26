/**
 * Central site configuration for the NOMAD demo.
 * All site-specific content lives here — components read from this config and never
 * hardcode brand values. To re-skin the demo, change this file.
 */

export interface MenuItem {
  label: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    appId: string;
    tagline: string;
    logo: string;
    favicon: string;
  };
  navigation: {
    mainMenu: MenuItem[];
    footerLinks: FooterLink[];
  };
  features: {
    utmParameters: boolean;
    signals: boolean;
    video: boolean;
    consent: boolean;
  };
  marketing: {
    utmParameters: {
      sources: string[];
      mediums: string[];
      campaigns: string[];
    };
  };
  business: {
    contact: { email: string; phone: string };
    social: { x: string; instagram: string; youtube: string };
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'NOMAD',
    appId: 'demo-automotive-web',
    tagline: 'Electric adventure vehicles, built for the wild.',
    logo: '/images/logos/nomad-wordmark.svg',
    favicon: '/favicon.ico',
  },
  navigation: {
    mainMenu: [
      { label: 'The Ridge', href: '/vehicles/ridge' },
      { label: 'The Basin', href: '/vehicles/basin' },
      { label: 'The Drift', href: '/vehicles/drift' },
      { label: 'Build & Price', href: '/build/ridge' },
      { label: 'Locations', href: '/locations' },
    ],
    footerLinks: [
      { label: 'Privacy Policy', href: 'https://snowplow.io/privacy-policy/' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Accessibility', href: '/accessibility' },
      { label: 'Snowplow.io', href: 'https://snowplow.io' },
    ],
  },
  features: {
    utmParameters: true,
    signals: true,
    video: true,
    consent: true,
  },
  marketing: {
    utmParameters: {
      sources: ['google', 'facebook', 'linkedin', 'twitter', 'email', 'slack', 'reddit', 'youtube'],
      mediums: ['cpc', 'social', 'email', 'display', 'referral', 'organic'],
      campaigns: [
        'ridge-launch',
        'electric-adventure',
        'ev-tax-incentive',
        'trailhead-event',
        'reserve-now',
        'winter-expedition',
      ],
    },
  },
  business: {
    contact: { email: 'hello@nomad.example', phone: '1-888-NOMAD-EV' },
    social: { x: 'https://x.com', instagram: 'https://instagram.com', youtube: 'https://youtube.com' },
  },
  seo: {
    title: 'NOMAD — Electric Adventure Vehicles',
    description:
      'NOMAD builds electric adventure vehicles engineered to go further off the grid and back again. Reserve The Ridge, The Basin, and The Drift.',
    keywords: ['electric vehicle', 'EV', 'adventure', 'pickup truck', 'SUV', 'NOMAD'],
    ogImage: '/images/heroes/ridge-hero.png',
  },
};
