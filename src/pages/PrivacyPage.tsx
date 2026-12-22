import { CONTACT_EMAIL, SITE_NAME } from '../lib/seo';

interface PrivacyPageProps {
  onOpenCookieSettings: () => void;
}

export function PrivacyPage({ onOpenCookieSettings }: PrivacyPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-line pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Privacy Policy
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs text-ink-subtle">
          Effective date: March 4, 2026
        </p>
      </header>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-muted">
        <section>
          <h2 className="font-display text-2xl font-semibold text-ink">Client-Side Measurements Only</h2>
          <p className="mt-3">
            {SITE_NAME} runs entirely in your web browser. There is no user login, no backend database, no API key, and no camera access. Any circumference, diameter, or ring size you enter is processed strictly in memory on your device and is never transmitted to or stored on any server.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-ink">Cookies &amp; Local Storage</h2>
          <p className="mt-3">
            We store only your cookie consent choice (<code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">rsc_cookie_consent_v1</code>) in your browser&rsquo;s <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">localStorage</code> so the consent banner does not reappear on every page view. You can update or withdraw your choice at any time using the button below or the &ldquo;Cookie preferences&rdquo; link in the footer.
          </p>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-md border border-line-strong bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
          >
            Update cookie preferences
          </button>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-ink">Future Advertising Disclosure</h2>
          <p className="mt-3">
            No advertising network is currently active on this website and no advertising scripts are loaded. In the future, {SITE_NAME} may apply to display non-intrusive ads through Google AdSense. If enabled, third-party vendors (including Google) may use cookies to serve ads based on a user&rsquo;s prior visits to this or other websites, subject to your consent choice. Users would be able to opt out of personalized advertising through Google Ads Settings or industry opt-out portals.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-ink">Hosting Logs</h2>
          <p className="mt-3">
            Like standard static websites, our hosting provider may process minimal server access logs (such as IP address, requested path, and browser user agent) strictly for security, reliability, and abuse prevention.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-ink">Contact</h2>
          <p className="mt-3">
            For privacy questions or requests, email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
