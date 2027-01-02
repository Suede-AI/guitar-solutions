import { JASON_PERSON_ID, PAGE_CREDITS, SUEDE_ORG_ALIASES, SUEDE_ORG_ID, SUEDE_ORG_NAME } from '@/lib/site-identity';
import { BOOK_LINEAGE } from '@/lib/guitar-catalog';
import { HOME_PAGE } from '@/lib/guitar-services-pages';
import { BOOK_CATALOG_URL, BOOK_LISTING_URL } from '@/lib/signal-chain-book';

// Data for the guitar.services landing page, kept out of the page module so it
// can be imported by tests. (Next.js pages may only export a fixed set of
// reserved fields — arbitrary named exports fail the build's type check.)

export interface Surface {
  name: string;
  kind: string;
  url: string;
  desc: string;
}

export const SURFACES: Surface[] = [
  {
    name: 'The Signal Chain',
    kind: 'Book',
    url: BOOK_LISTING_URL,
    desc: 'A life in six strings. Guitar tone, memoir, and method, built around the electric guitar signal chain.',
  },
  {
    name: 'The Guitar Without a Number',
    kind: 'Publication history',
    // guitar.solutions/catalog.html 308s here; link the destination directly.
    url: BOOK_CATALOG_URL,
    desc: `${BOOK_LINEAGE} Read the history in Jason’s Strumly catalog.`,
  },
  {
    name: 'Signal Chain Guides',
    kind: 'Reference',
    // guides.guitar.solutions 308s here; link the destination directly.
    url: 'https://strumly.suedeai.ai/guides',
    desc: 'Plan the order of your guitar effects and check how cables, buffers, gain and power supplies affect your sound.',
  },
  {
    name: 'Guitar Chords',
    kind: 'Reference',
    url: 'https://guitarchords.info',
    desc: 'Chord voicings, scale patterns, and technique pages you can read on any device.',
  },
  {
    name: 'GuitarHub',
    kind: 'Lessons',
    url: 'https://guitarhub.org',
    desc: 'Verified email gives access to the guitar tuner, metronome and capo calculator. Complete Lifetime unlocks the full structured guitar course, practice plans and advanced drills.',
  },
  {
    name: 'Strumly',
    kind: 'AI Coach',
    url: 'https://strumly.suedeai.ai',
    desc: 'Try a chord change with the AI coach, then use the free tuner, metronome and ear trainer to work on it at your own pace.',
  },
  {
    name: 'Suede Guitar Tuner & Studio',
    kind: 'iOS App',
    url: 'https://fretpulse.suedeai.ai',
    desc: 'Tune on the web or iPhone, compare an open string with its fretted octave and keep a record of your setup.',
  },
  {
    name: 'Suede Social',
    kind: 'Community',
    url: 'https://suede.social',
    desc: 'Compare pedalboards and amps with other guitarists, read gear reviews and ask for feedback on your own rig.',
  },
];

// One WebSite, one WebPage, one Person, one Organization. The Organization is the canonical
// Suede node (SUEDE_ORG_ID), so this page never asserts a second org
// name or a foreign WebSite @id.
export const guitarServicesSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://guitar.services/#website',
      url: 'https://guitar.services',
      name: 'Guitar Services',
      alternateName: 'guitar.services',
      description:
        'Guitar troubleshooting guides and a reference library covering The Signal Chain, guitar chords, scales and practice tools.',
      inLanguage: 'en',
      creator: { '@id': JASON_PERSON_ID },
      publisher: { '@id': SUEDE_ORG_ID },
    },
    {
      '@type': 'WebPage',
      '@id': 'https://guitar.services/#webpage',
      url: 'https://guitar.services',
      ...PAGE_CREDITS,
      name: HOME_PAGE.title,
      description: HOME_PAGE.description,
      isPartOf: { '@id': 'https://guitar.services/#website' },
      inLanguage: 'en',
      about: { '@id': JASON_PERSON_ID },
      primaryImageOfPage: 'https://guitar.services/guitar-services-social-card.webp',
    },
    {
      '@type': 'Person',
      '@id': JASON_PERSON_ID,
      name: 'Jason Colapietro',
      alternateName: 'Johnny Suede',
      url: 'https://suedeai.ai/founder',
      worksFor: { '@id': SUEDE_ORG_ID },
      sameAs: [
        'https://github.com/JasonColapietro',
        'https://apps.apple.com/us/developer/jason-colapietro/id1895958699',
        'https://x.com/johnnysuede',
      ],
    },
    {
      '@type': 'Organization',
      '@id': SUEDE_ORG_ID,
      name: SUEDE_ORG_NAME,
      alternateName: SUEDE_ORG_ALIASES,
      parentOrganization: {
        '@type': 'Organization',
        '@id': 'https://jcinvestmentgroup.ventures/#organization',
        name: 'JC Investment Group LLC',
        url: 'https://jcinvestmentgroup.ventures/',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '138 Victorian Lane', addressLocality: 'Jupiter',
        addressRegion: 'FL', postalCode: '33458', addressCountry: 'US',
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        '@id': 'https://suedeai.ai/terms#money-back-policy',
        name: '90-day money-back policy',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 90, returnFees: 'https://schema.org/FreeReturn',
        refundType: 'https://schema.org/FullRefund',
        merchantReturnLink: 'https://suedeai.ai/terms#money-back-policy',
      },
      url: 'https://suedeai.ai',
      foundingDate: '2024',
      founder: { '@id': JASON_PERSON_ID },
    },
  ],
};
