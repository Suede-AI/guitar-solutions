import { GUITAR_SERVICES_PAGES } from '@/lib/guitar-services-pages';

export function GuitarServicesNav({ current }: { current: string }) {
  return (
    <nav aria-label="guitar.services" className="mb-9 border-b border-current/20 pb-4">
      <a href="/" className="mb-4 inline-block text-2xl font-bold tracking-tight" aria-label="Guitar Services home">
        guitar<span className="text-paper-mute">.services</span>
      </a>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {GUITAR_SERVICES_PAGES.map((page) => (
          <li key={page.path}>
            <a
              href={page.path}
              aria-current={page.path === current ? 'page' : undefined}
              className={page.path === current ? 'font-semibold underline underline-offset-4' : 'text-paper-mute hover:underline'}
            >
              {page.navLabel}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
