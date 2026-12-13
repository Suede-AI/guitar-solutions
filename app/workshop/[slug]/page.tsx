import { PAGE_CREDITS } from '@/lib/site-identity';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GuitarServicesNav } from '@/components/GuitarServicesNav';
import { ReferencePageFooter } from '@/components/ReferencePageFooter';
import { GUITAR_SERVICES_ORIGIN, WORKSHOP_PAGE, canonicalUrl, workshopGuidePath, workshopSectionId } from '@/lib/guitar-services-pages';
import { keywordsFor } from '@/lib/keywords';
import { GUITAR_SERVICES_CARD_CREDITS, GUITAR_SERVICES_OG_IMAGE, GUITAR_SERVICES_TWITTER_IMAGES } from '@/lib/seo';
import { WORKSHOP_GUIDES } from '@/lib/workshop-guides';
import { DownloadWorksheet } from '../DownloadWorksheet';
import { WorkshopTrail } from '../WorkshopTrail';
import styles from '../workshop.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return WORKSHOP_GUIDES.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = WORKSHOP_GUIDES.find((item) => item.slug === slug);
  if (!guide) notFound();
  const url = GUITAR_SERVICES_ORIGIN + workshopGuidePath(guide.slug);
  return {
    title: { absolute: guide.title },
    description: guide.description,
    keywords: keywordsFor('workshop-guide', guide.keywords),
    alternates: { canonical: url },
    openGraph: {
      title: guide.title, description: guide.description, url,
      type: 'article', siteName: 'Guitar Services', images: [GUITAR_SERVICES_OG_IMAGE],
    },
    twitter: {
      ...GUITAR_SERVICES_CARD_CREDITS,
      card: 'summary_large_image', title: guide.title, description: guide.description,
      images: GUITAR_SERVICES_TWITTER_IMAGES,
    },
  };
}

export default async function WorkshopGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = WORKSHOP_GUIDES.find((item) => item.slug === slug);
  if (!guide) notFound();
  const isRehearsal = guide.section === 'Rehearsal';
  const path = workshopGuidePath(guide.slug);
  const url = GUITAR_SERVICES_ORIGIN + path;
  const related = WORKSHOP_GUIDES.filter((item) => guide.related.some((slug) => slug === item.slug));
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': url + '#webpage',
    url, name: guide.title, description: guide.description, inLanguage: 'en',
    ...PAGE_CREDITS,
    isPartOf: { '@id': canonicalUrl(WORKSHOP_PAGE) + '#webpage' },
    breadcrumb: { '@id': url + '#breadcrumb' },
    citation: guide.sources.map((source) => source.href),
  };

  return (
    <div className={'mx-auto max-w-[1080px] px-6 py-16 ' + styles.workshop}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <GuitarServicesNav current={WORKSHOP_PAGE.path} />
      <WorkshopTrail guide={guide} />
      <article>
        <header className={styles.guideHero}>
          <a className={styles.category} href={`${WORKSHOP_PAGE.path}#${workshopSectionId(guide.section)}`}>
            {guide.section}
          </a>
          <h1>{guide.title}</h1>
          <p>{guide.description}</p>
        </header>

        <div className={styles.bench}>
          <aside className={styles.kit} aria-labelledby="kit">
            <h2 id="kit">What you’ll need</h2>
            <p>{guide.kit}</p>
            {guide.section === 'Guitar setup' && (
              <a href="https://guitarchords.info/tuner">Open the chromatic tuner</a>
            )}
            <a href="#worksheet">Jump to the worksheet <span aria-hidden="true">↓</span></a>
          </aside>
          <form className={styles.checks}>
            <section aria-labelledby="checks">
              <h2 id="checks">Run the checks</h2>
              <ol className={styles.steps}>
                {guide.steps.map((step, index) => (
                  <li key={step.title} id={`check-${index + 1}`}>
                    <h3>{step.title}</h3>
                    <p>{step.instruction}</p>
                    <p className={styles.observation}>{step.observation}</p>
                    <label className={styles.check}>
                      <input type="checkbox" name="checked" value={step.title} />
                      Mark as checked<span className="sr-only">: {step.title}</span>
                    </label>
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.worksheet} aria-labelledby="worksheet">
              <h2 id="worksheet">{isRehearsal ? 'Band rehearsal worksheet' : 'Technician worksheet'}</h2>
              <p>{guide.handoff}</p>
              <label htmlFor="equipment">Your equipment</label>
              <textarea id="equipment" name="equipment" rows={2} placeholder={isRehearsal ? 'Instruments, microphones or recording setup' : 'Guitar, amp, pedals or string gauge involved'} />
              <label htmlFor="observations">What changed during the checks?</label>
              <textarea id="observations" name="observations" rows={4} placeholder={isRehearsal ? 'Note the cue, setting or take you want to repeat at the next rehearsal.' : 'Record the first check that changed the symptom, and what you heard.'} />
              <p className={styles.sheetHint}>Keep a copy before leaving this page. You can also print the guide with your browser.</p>
              <DownloadWorksheet slug={guide.slug} title={guide.title} url={url} steps={guide.steps.map((step) => step.title)} />
            </section>
          </form>
        </div>
        {guide.nextSteps?.length ? (
          <section className={styles.practice} aria-labelledby="next-practice">
            <h2 id="next-practice">{isRehearsal ? 'Try it at rehearsal' : 'Continue the setup check'}</h2>
            <ul>
              {guide.nextSteps.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                  <p>{link.reason}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
      <div className={styles.endNotes}>
        <section aria-labelledby="sources">
          <h2 id="sources">Further reading</h2>
          <ul>{guide.sources.map((source) => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}</ul>
        </section>
        <section aria-labelledby="related">
          <h2 id="related">Related checks</h2>
          <ul>{related.map((item) => <li key={item.slug}><a href={workshopGuidePath(item.slug)}>{item.title}</a></li>)}</ul>
        </section>
      </div>
      <ReferencePageFooter current={path} />
    </div>
  );
}
