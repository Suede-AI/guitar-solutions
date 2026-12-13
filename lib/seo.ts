export const SITE_URL = 'https://guides.guitar.solutions';

export const SITE_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'guides.guitar.solutions - Technical Reference for Guitar Signal Chains',
};

export const SITE_TWITTER_IMAGES = [SITE_OG_IMAGE.url];

export const GUITAR_SERVICES_OG_IMAGE = {
  url: 'https://guitar.services/guitar-services-social-card.webp',
  width: 1200,
  height: 630,
  alt: 'Guitar Services by Suede. Guitar setup, pedalboard troubleshooting and practice guides.',
};

// Next replaces the entire Twitter object when a page sets its own title.
export const GUITAR_SERVICES_CARD_CREDITS = {
  site: '@AISUEDE',
  creator: '@johnnysuede',
};

export const GUITAR_SERVICES_TWITTER_IMAGES = [GUITAR_SERVICES_OG_IMAGE.url];
