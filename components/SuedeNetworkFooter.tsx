import { NOTES_PAGE } from '@/lib/guitar-services-pages';

// "Built by Suede" block, rendered in the footer of every indexable page on
// guitar.services: who builds the site, where, and a few sibling Suede
// sites a guitarist would actually use. Kept short on purpose.

export const SUEDE_MAIN_LINKS = [
  { href: 'https://suedeai.agency/', label: 'Suede Agency in West Palm Beach' },
  { href: 'https://suedeai.ai/', label: 'Suede' },
  { href: 'https://suedeai.ai/founder', label: 'Jason Colapietro, founder' },
  { href: 'https://jasoncolapietro.com/', label: 'jasoncolapietro.com' },
  { href: 'https://jupitersocialfl.com/', label: 'Jupiter Social, a Jupiter, Florida magazine' },
] as const;

export const SUEDE_SIBLING_LINKS = [
  { href: 'https://guitarchords.info/', label: 'Free chord, scale and tuner reference' },
  { href: 'https://guitarhub.org/', label: 'GuitarHub lessons' },
  { href: 'https://dna.suedeai.ai/', label: 'Signal chain archive' },
  { href: 'https://podcast.suedeai.ai/', label: 'The Suede podcast' },
] as const;

// Suede Agent Studio and its four product clusters on suedeai.app/features,
// then the Studio's course and clip sites (cross-site linking, 2026-12-05:
// every Suede surface links the Studio and its clusters).
export const SUEDE_STUDIO_LINKS = [
  { href: 'https://suedeai.app/', label: 'Suede Agent Studio' },
  { href: 'https://suedeai.app/features#product-sites-find', label: 'Find customers' },
  { href: 'https://suedeai.app/features#product-sites-answer', label: 'Answer and book' },
  { href: 'https://suedeai.app/features#product-sites-sell', label: 'Sell and get paid' },
  { href: 'https://suedeai.app/features#product-sites-grow', label: 'Market and grow' },
  { href: 'https://courses.suedeai.app/', label: 'Sell guitar lessons online' },
  { href: 'https://social.suedeai.app/', label: 'Clip a lesson video' },
] as const;

export function SuedeNetworkFooter() {
  return (
    <section aria-labelledby="built-by-suede" className="mt-8 border-t border-current/10 pt-6">
      <p id="built-by-suede" className="mb-3 font-mono text-[11px] uppercase tracking-widest">
        Built by Suede (Suede AI) in West Palm Beach, Florida
      </p>
      <p className="mb-3 max-w-3xl">
        Published by{' '}
        <a href="https://suedeai.ai/founder" className="underline">
          Jason Colapietro
        </a>{' '}
        and{' '}
        <a href="https://suedeai.ai/" className="underline">
          Suede
        </a>
        . Read the <a href={NOTES_PAGE.path} className="underline">guitar notes</a> for a coastal
        maintenance calendar and a guide to signal chain diagrams. Music teachers and studios can
        explore search visibility and web development at{' '}
        <a href="https://suedeai.agency/" className="underline">Suede Agency</a>.
      </p>
      <p className="mb-3 max-w-3xl">
        Suede ranked among{' '}
        <a href="https://clutch.co/profile/suede-ai-seo" className="underline">
          Clutch
        </a>
        ’s{' '}
        <a href="https://clutch.co/consulting/ai/florida" className="underline">
          Top 30 AI Consultants in Florida
        </a>{' '}
        and{' '}
        <a href="https://clutch.co/us/consulting/ai" className="underline">
          Top 50 AI Consultants nationwide
        </a>{' '}
        (November 2026).
      </p>
      <ul className="mb-3 flex flex-wrap gap-x-5 gap-y-2">
        {SUEDE_MAIN_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mb-2 font-mono text-[11px] uppercase tracking-widest">More from Suede</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {SUEDE_SIBLING_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mb-2 mt-3 font-mono text-[11px] uppercase tracking-widest">Suede Agent Studio</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {SUEDE_STUDIO_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
