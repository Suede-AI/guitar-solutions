import { PAGE_CREDITS } from '@/lib/site-identity';
import type { Metadata } from 'next';
import { GuitarServicesNav } from '@/components/GuitarServicesNav';
import { ReferencePageFooter } from '@/components/ReferencePageFooter';
import { GUITAR_SERVICES_ORIGIN, WEBSITE_ID, WORKSHOP_PAGE, canonicalUrl, workshopGuidePath, workshopSectionId } from '@/lib/guitar-services-pages';
import { keywordsFor } from '@/lib/keywords';
import { GUITAR_SERVICES_CARD_CREDITS, GUITAR_SERVICES_OG_IMAGE, GUITAR_SERVICES_TWITTER_IMAGES } from '@/lib/seo';
import { WORKSHOP_GUIDES } from '@/lib/workshop-guides';
import { WorkshopTrail } from './WorkshopTrail';
import styles from './workshop.module.css';

const url = canonicalUrl(WORKSHOP_PAGE);

export const metadata: Metadata = {
  title: { absolute: WORKSHOP_PAGE.title },
  description: WORKSHOP_PAGE.description,
  keywords: keywordsFor('workshop'),
  alternates: { canonical: url },
  openGraph: {
    title: WORKSHOP_PAGE.title,
    description: WORKSHOP_PAGE.description,
    url, siteName: 'Guitar Services', type: 'website',
    images: [GUITAR_SERVICES_OG_IMAGE],
  },
  twitter: {
    ...GUITAR_SERVICES_CARD_CREDITS,
    card: 'summary_large_image',
    title: WORKSHOP_PAGE.title,
    description: WORKSHOP_PAGE.description,
    images: GUITAR_SERVICES_TWITTER_IMAGES,
  },
};

const sections = [
  { name: 'Pedalboards', detail: 'Trace the signal from your guitar to the amp.' },
  { name: 'Guitar setup', detail: 'Find where a pitch or string problem first appears.' },
  { name: 'Rehearsal', detail: 'Set your levels, cue the band and compare what the audience hears.' },
] as const;

export default function WorkshopPage() {
  const collection = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': url + '#webpage',
    name: WORKSHOP_PAGE.title, description: WORKSHOP_PAGE.description, url,
    ...PAGE_CREDITS,
    isPartOf: { '@id': WEBSITE_ID }, breadcrumb: { '@id': url + '#breadcrumb' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: WORKSHOP_GUIDES.map((guide, index) => ({
        '@type': 'ListItem', position: index + 1, name: guide.title, url: GUITAR_SERVICES_ORIGIN + workshopGuidePath(guide.slug),
      })),
    },
  };

  return (
    <div className={'mx-auto max-w-[1080px] px-6 py-16 ' + styles.workshop}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />
      <GuitarServicesNav current={WORKSHOP_PAGE.path} />
      <WorkshopTrail />
      <header className={styles.hubHero}>
        <div>
          <h1>Guitar troubleshooting and rehearsal workshop</h1>
          <p>Trace a fault at the bench or work through a song with the band. Each guide
            gives you a test to try, something to listen for, and a worksheet to keep.</p>
          <nav aria-label="Workshop topics" className={styles.jumpLinks}>
            {sections.map((section) => <a key={workshopSectionId(section.name)} href={'#' + workshopSectionId(section.name)}>{section.name} <span aria-hidden="true">↓</span></a>)}
          </nav>
        </div>
        <aside className={styles.signalCard} aria-labelledby="signal-test">
          <h2 id="signal-test">Pedalboard gone quiet?</h2>
          <p>Start with the shortest signal path. Turn the amp down before reconnecting.</p>
          <ol className={styles.signalPath} aria-label="Direct connection">
            <li>Guitar output</li><li>Known-good cable</li><li>Amp input</li>
          </ol>
          <a href={workshopGuidePath('silent-pedalboard')}>Trace a silent pedalboard <span aria-hidden="true">→</span></a>
        </aside>
      </header>

      {sections.map((section) => (
        <section key={workshopSectionId(section.name)} className={styles.shelf} aria-labelledby={workshopSectionId(section.name)}>
          <header>
            <h2 id={workshopSectionId(section.name)}>{section.name}</h2>
            <p>{section.detail}</p>
          </header>
          <ul className={styles.guideList}>
            {WORKSHOP_GUIDES.filter((guide) => guide.section === section.name).map((guide) => (
              <li key={guide.slug}>
                <a href={workshopGuidePath(guide.slug)}>
                  <h3>{guide.question}</h3>
                  <p>{guide.description}</p>
                  <span aria-hidden="true" className={styles.arrow}>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className={styles.shelf} aria-labelledby="setup-or-repair">
        <header>
          <h2 id="setup-or-repair">Before you book a guitar setup or repair</h2>
        </header>
        <div className="max-w-2xl space-y-3 leading-relaxed">
          <p>A guitar setup service typically checks neck relief, string height and intonation.
            If the strings feel high or notes play sharp, bring the string gauge and tuning you use.
            Measure the <a className="underline" href={workshopGuidePath('fret-buzz-by-location')}>guitar action</a>{' '}
            or run the <a className="underline" href={workshopGuidePath('fretted-notes-sharp')}>12th-fret intonation check</a>{' '}
            and keep the readings on your worksheet.</p>
          <p>For a cracked joint, a lifting bridge or a failed output jack, ask a guitar repair
            service to inspect the instrument and quote the work. Ask which adjustments the shop
            includes in a setup and whether it will check with you before replacing parts.
            In the U.S., <a className="underline" href="https://www.guitarcenter.com/Services/Repairs.gc">Guitar Center Repairs</a>{' '}
            lists setup options and can help you find a participating store. Confirm the work and
            price directly with the shop you choose.</p>
        </div>
      </section>

      <p className={styles.reference}>For the principles behind these checks, read the{' '}
        <a href="/signal-chain-guides">signal chain reference</a> on gain, impedance, power and effects loops.</p>
      <ReferencePageFooter current={WORKSHOP_PAGE.path} />
    </div>
  );
}
