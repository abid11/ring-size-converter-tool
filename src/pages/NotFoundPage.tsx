import { Link } from '../components/Link';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
        We couldn&rsquo;t find that page
      </h1>
      <p className="mt-3 text-base text-ink-muted">
        The link may be outdated or mistyped. Return to the ring size converter or browse our ten sizing guides.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-hover"
        >
          Go to Converter
        </Link>
        <Link
          to="/blog"
          className="inline-flex min-h-[44px] items-center rounded-md border border-line-strong bg-white px-5 py-2.5 text-sm font-medium text-ink hover:bg-surface"
        >
          Browse Guides
        </Link>
      </div>
    </div>
  );
}
