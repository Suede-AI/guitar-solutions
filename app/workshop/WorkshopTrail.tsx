import { GUITAR_SERVICES_ORIGIN, WORKSHOP_PAGE, canonicalUrl, workshopGuidePath } from '@/lib/guitar-services-pages';
import type { WorkshopGuide } from '@/lib/workshop-guides';
import styles from './workshop.module.css';

export function WorkshopTrail({ guide }: { guide?: WorkshopGuide }) {
  const crumbs = [
    { name: 'Guitar Services', path: '/' },
    { name: WORKSHOP_PAGE.navLabel, path: WORKSHOP_PAGE.path },
  ];
  if (guide) crumbs.push({ name: guide.title, path: workshopGuidePath(guide.slug) });
  const url = guide ? GUITAR_SERVICES_ORIGIN + workshopGuidePath(guide.slug) : canonicalUrl(WORKSHOP_PAGE);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem', position: index + 1, name: crumb.name,
      item: GUITAR_SERVICES_ORIGIN + crumb.path,
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className={styles.trail}>
        <ol>
          {crumbs.map((crumb, index) => (
            <li key={crumb.path}>
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === crumbs.length - 1
                ? <span aria-current="page">{crumb.name}</span>
                : <a href={crumb.path}>{crumb.name}</a>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
