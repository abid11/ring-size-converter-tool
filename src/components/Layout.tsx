import { Menu, X } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { CONTACT_EMAIL, SITE_NAME } from '../lib/seo';
import { Link } from './Link';

interface LayoutProps {
  currentPath: string;
  onOpenCookieSettings: () => void;
  children: ReactNode;
}

const NAV_ITEMS = [
  { label: 'Converter', to: '/' },
  { label: 'Size Chart', to: '/#size-chart' },
  { label: 'Printable', to: '/#printable-sizer' },
  { label: 'Guides', to: '/blog' },
  { label: 'About', to: '/about' },
];

export function Layout({ currentPath, onOpenCookieSettings, children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  const isActive = (to: string) => {
    if (to === '/') return currentPath === '/';
    if (to.startsWith('/#')) return false;
    return currentPath === to || (to === '/blog' && currentPath.startsWith('/blog/'));
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <header className="no-print sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
            aria-label={`${SITE_NAME} home`}
          >
            <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#182230" />
              <circle cx="32" cy="34" r="17" stroke="#E8DEC9" strokeWidth="5.5" />
              <path d="M24 14h16l-3.5 5h-9L24 14Z" fill="#C49A5C" />
              <line x1="15" y1="34" x2="49" y2="34" stroke="#C49A5C" strokeWidth="2.5" strokeDasharray="3 3" />
            </svg>
            <span className="font-display text-lg font-semibold tracking-tight whitespace-nowrap">
              {SITE_NAME}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap text-sm font-medium transition-colors ${
                  isActive(item.to)
                    ? 'text-ink underline decoration-accent decoration-2 underline-offset-[10px]'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center md:flex">
            <Link
              to="/#printable-sizer"
              className="whitespace-nowrap rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
            >
              Print Sizer
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md text-ink hover:bg-surface md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-line bg-white px-4 pb-5 pt-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-base font-medium ${
                    isActive(item.to)
                      ? 'bg-surface text-ink'
                      : 'text-ink-muted hover:bg-surface hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-ink-muted hover:bg-surface hover:text-ink"
              >
                Contact
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="no-print border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link to="/" className="inline-flex items-center gap-2.5 text-ink">
                <svg width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <rect width="64" height="64" rx="14" fill="#182230" />
                  <circle cx="32" cy="34" r="17" stroke="#E8DEC9" strokeWidth="5.5" />
                  <path d="M24 14h16l-3.5 5h-9L24 14Z" fill="#C49A5C" />
                </svg>
                <span className="font-display text-base font-semibold">{SITE_NAME}</span>
              </Link>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                Precision client-side ring size conversion from inches or millimeters to US, UK, EU (ISO 8653), and JP scales. Includes a verified 1:1 printable sizer and full US 3–13 chart.
              </p>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink">
                Tools &amp; Guides
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                <li>
                  <Link to="/" className="hover:text-ink hover:underline underline-offset-4">
                    Ring Size Converter
                  </Link>
                </li>
                <li>
                  <Link to="/#size-chart" className="hover:text-ink hover:underline underline-offset-4">
                    US 3–13 Size Chart
                  </Link>
                </li>
                <li>
                  <Link to="/#printable-sizer" className="hover:text-ink hover:underline underline-offset-4">
                    Printable Ring Sizer
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-ink hover:underline underline-offset-4">
                    Sizing Guides (10 Articles)
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink">
                Information
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                <li>
                  <Link to="/about" className="hover:text-ink hover:underline underline-offset-4">
                    About &amp; Methodology
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-ink hover:underline underline-offset-4">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-ink hover:underline underline-offset-4">
                    Contact
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="break-all hover:text-ink hover:underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {SITE_NAME}. All calculations run locally in your browser.</p>
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="w-fit cursor-pointer text-left font-medium text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              Cookie preferences
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
