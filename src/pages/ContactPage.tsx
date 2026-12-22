import { Mail } from 'lucide-react';
import { Link } from '../components/Link';
import { CONTACT_EMAIL, SITE_NAME } from '../lib/seo';

export function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-line pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Contact
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">
          Get in Touch
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Questions about a specific conversion, feedback on the printable sizer, or corrections to a guide are always welcome.
        </p>
      </header>

      <div className="mt-10 rounded-xl border border-line bg-surface-warm p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Email Support</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Send us a message directly via email. Because {SITE_NAME} has no accounts or backend form storage, emailing keeps your message out of third-party form processors.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-md bg-brand px-5 py-2.5 font-mono text-sm font-medium text-white transition-colors hover:bg-brand-hover break-all"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-4 text-sm leading-relaxed text-ink-muted">
        <h2 className="font-display text-xl font-semibold text-ink">Helpful details to include</h2>
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
          <li>The measurement you entered (circumference or diameter, and mm or inches).</li>
          <li>The target regional scale (US, UK, EU, or JP) if checking a conversion discrepancy.</li>
          <li>Your browser and paper size (A4 or US Letter) if reporting a printable sizer issue.</li>
        </ul>
        <p className="pt-4">
          Most sizing questions are already answered in our{' '}
          <Link to="/#faq" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
            homepage FAQ
          </Link>{' '}
          and{' '}
          <Link to="/blog" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
            sizing guides
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
