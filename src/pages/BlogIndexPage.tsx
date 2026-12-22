import { ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { Link } from '../components/Link';
import { BLOG_POSTS } from '../data/blogPosts';

export function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl border-b border-line pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Ring Sizing Library · {BLOG_POSTS.length} Guides
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">
          Ring Sizing Guides &amp; Conversion Articles
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Practical, measurement-first articles covering US, UK, EU, and JP conversion charts, inches and millimeters, printable sizer calibration, wide bands, and surprise ring sizing.
        </p>
      </header>

      <AdSlot slotId="blog-index-top" format="horizontal" className="mt-8" />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-colors hover:border-line-strong sm:p-7"
          >
            <div>
              <p className="text-xs font-medium text-ink-subtle">
                {post.category} · {post.readTime}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-ink">
                <Link to={`/blog/${post.slug}`} className="hover:text-accent">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {post.excerpt}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
              <span className="font-mono text-xs text-ink-subtle">
                Updated {post.updatedDate}
              </span>
              <Link
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent"
              >
                Read article
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-line bg-surface p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink">Ready to convert a measurement?</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Jump straight back to the interactive converter, US 3–13 chart, and printable 1:1 sizer.
          </p>
        </div>
        <Link
          to="/"
          className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-hover sm:mt-0"
        >
          Open Converter
        </Link>
      </div>
    </div>
  );
}
