import type { Metadata } from 'next';
import Image from 'next/image';
import { keywordsFor } from '@/lib/keywords';
import { GUITAR_SERVICES_CARD_CREDITS, GUITAR_SERVICES_OG_IMAGE, GUITAR_SERVICES_TWITTER_IMAGES } from '@/lib/seo';
import { SURFACES, guitarServicesSchema } from '@/lib/guitar-services-content';
import { BOOK_PAGE, HOME_PAGE, REFERENCE_PAGES, WORKSHOP_PAGE, workshopGuidePath } from '@/lib/guitar-services-pages';
import { WORKSHOP_GUIDES } from '@/lib/workshop-guides';
import { GuitarServicesNav } from '@/components/GuitarServicesNav';
import { SuedeNetworkFooter } from '@/components/SuedeNetworkFooter';

export const metadata: Metadata = {
  title: { absolute: HOME_PAGE.title },
  description: HOME_PAGE.description,
  keywords: keywordsFor('guitar-services'),
  alternates: {
    canonical: 'https://guitar.services',
  },
  openGraph: {
    title: HOME_PAGE.title,
    description: HOME_PAGE.description,
    url: 'https://guitar.services',
    siteName: 'Guitar Services',
    type: 'website',
    images: [GUITAR_SERVICES_OG_IMAGE],
  },
  twitter: {
    ...GUITAR_SERVICES_CARD_CREDITS,
    card: 'summary_large_image',
    title: HOME_PAGE.title,
    description: HOME_PAGE.description,
    images: GUITAR_SERVICES_TWITTER_IMAGES,
  },
};

export default function GuitarServicesPage() {
  const guideGroups = [
    { id: 'symptoms-heading', title: 'What are you hearing?', guides: WORKSHOP_GUIDES.filter((guide) => guide.section !== 'Rehearsal') },
    { id: 'rehearsal-heading', title: 'At band rehearsal', guides: WORKSHOP_GUIDES.filter((guide) => guide.section === 'Rehearsal') },
  ];
  return (
    <div className="mx-auto max-w-[1220px] px-5 py-6 sm:px-10 lg:px-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guitarServicesSchema) }}
      />
      <GuitarServicesNav current={HOME_PAGE.path} />
      <header className="grid overflow-hidden border border-rule bg-ink-1 md:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col items-start justify-center gap-5 p-6 sm:p-9 lg:p-12">
          <h1 className="font-display text-[clamp(2.3rem,5vw,4.7rem)] leading-[0.99]">
            Guitar setup &amp; pedalboard troubleshooting
          </h1>
          <p className="max-w-md leading-relaxed text-paper-mute">
            No sound from your guitar pedalboard? A fret that buzzes or a chord that plays sharp?
            Start with the symptom and check one part of your rig at a time.
          </p>
          <a href={WORKSHOP_PAGE.path} className="inline-flex bg-paper px-5 py-3 text-sm font-bold text-ink-0 hover:underline">
            Find a troubleshooting guide <span aria-hidden="true" className="ml-3">→</span>
          </a>
        </div>
        <Image src="/guitar-workbench.webp" alt="Bridge, strings and pickup of an electric guitar beside a pedal and patch cable"
          width={1200} height={800} priority unoptimized
          className="h-full max-h-[34rem] min-h-0 w-full object-cover md:min-h-[25rem]" />
      </header>

      {guideGroups.map((group) => (
        <section key={group.id} aria-labelledby={group.id} className="mt-12 sm:mt-16">
          <h2 id={group.id} className="mb-5 text-3xl font-bold tracking-tight">{group.title}</h2>
          <ul className="grid gap-x-8 border-t border-current/20 sm:grid-cols-2">
            {group.guides.map((guide) => (
              <li key={guide.slug} className="border-b border-current/20">
                <a className="group flex items-center justify-between gap-3 py-4" href={workshopGuidePath(guide.slug)}>
                  <span>
                    <span className="mb-1 block font-mono text-xs uppercase tracking-wider text-paper-mute">{guide.section}</span>
                    <span className="font-semibold group-hover:underline">{guide.question}</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="reference-heading" className="mt-12 sm:mt-16">
        <h2 id="reference-heading" className="mb-3 text-3xl font-bold tracking-tight">The guitar reference shelf</h2>
        <p className="mb-6 max-w-2xl text-paper-mute">
          Explore the gear behind a recording with{' '}
          <a href={`${BOOK_PAGE.path}#samples-heading`} className="underline">four free song workshops</a>
          {' '}from Jason Colapietro&rsquo;s <cite>The Signal Chain</cite>, or use the library to look up a chord or signal path.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {REFERENCE_PAGES.map((page) => (
            <li key={page.path}>
              <a href={page.path} className="block h-full border border-rule bg-ink-1 p-5 hover:border-current">
                <h3 className="mb-2 font-bold">{page.navLabel}</h3>
                <p className="text-sm leading-relaxed text-paper-mute">{page.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="directory-heading" className="mt-12 sm:mt-16">
        <h2 id="directory-heading" className="mb-5 text-3xl font-bold tracking-tight">Books, lessons and tools</h2>
        <p className="mb-6 max-w-2xl leading-relaxed text-paper-mute">
          For a chord change that slows you down, ask{' '}
          <a href="https://strumly.suedeai.ai" className="underline">Strumly</a> for a two-minute
          drill for switching from G to C. If a chord sounds sharp even with the open strings in tune,
          use the Intonation Coach in <a href="https://fretpulse.suedeai.ai" className="underline">Suede Guitar Tuner &amp; Studio</a>{' '}
          to check the fretted octave. For a structured path through your first chords and strumming
          patterns, follow <a href="https://guitarhub.org/learn/guitar" className="underline">GuitarHub’s beginner lessons</a>.
        </p>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {SURFACES.map((surface) => (
            <li key={surface.name} className="border-t border-current/20 pt-4">
              <h3 className="font-semibold"><a href={surface.url} className="underline underline-offset-4">{surface.name}</a></h3>
              <p className="mt-1 text-sm leading-relaxed text-paper-mute">{surface.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-14 border-t border-current/10 pt-8 text-sm opacity-70">
        <p>
          The founder story is at{' '}
          <a href="https://suedeai.ai/founder" className="underline">
            suedeai.ai/founder
          </a>
          . The company is{' '}
          <a href="https://suedeai.ai" className="underline">
            Suede
          </a>
          . The code ships in public at{' '}
          <a href="https://github.com/JasonColapietro" className="underline">
            github.com/JasonColapietro
          </a>
          . For more about the workshop and its sources,{' '}
          <a href="/about" className="underline">
            read about Guitar Services
          </a>
          .
        </p>
        <p className="mt-4">
          <a href="https://suedeai.ai/privacy" className="underline">
            Privacy
          </a>{' '}
          &middot;{' '}
          <a href="https://suedeai.ai/contact" className="underline">
            Contact
          </a>
        </p>
        <SuedeNetworkFooter />
      </footer>
    </div>
  );
}
