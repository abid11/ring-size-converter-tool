import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { Link } from '../components/Link';
import { type BlogPost, getRelatedPosts } from '../data/blogPosts';

interface BlogPostPageProps {
  post: BlogPost;
}

export function BlogPostPage({ post }: BlogPostPageProps) {
  const related = getRelatedPosts(post);

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-8 text-xs font-medium text-ink-subtle">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-ink">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/blog" className="hover:text-ink">Guides</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink-muted">{post.category}</li>
        </ol>
      </nav>

      <header className="border-b border-line pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          {post.category} · {post.readTime}
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {post.excerpt}
        </p>
        <p className="mt-4 font-mono text-xs text-ink-subtle">
          Published {post.publishedDate} · Updated {post.updatedDate}
        </p>
      </header>

      <AdSlot slotId={`post-top-${post.slug}`} format="horizontal" className="mt-8" />

      <div className="mt-10 space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-ink-muted">
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>

            {section.bullets && (
              <ul className="mt-4 space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink-muted list-disc marker:text-accent">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className="mt-6 overflow-x-auto rounded-lg border border-line bg-white">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {section.table.headers.map((header) => (
                        <th key={header} scope="col" className="px-4 py-3">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line tabular-nums">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="text-ink-muted hover:bg-surface">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${cIdx === 0 ? 'font-medium text-ink' : ''}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Inline Tool CTA */}
      <div className="mt-12 rounded-xl border border-line bg-surface-warm p-6 sm:flex sm:items-center sm:justify-between sm:p-7">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink">
            Try your numbers in the converter
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Switch between circumference and diameter, inches and millimeters, and print the 1:1 sizer.
          </p>
        </div>
        <Link
          to="/"
          className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-hover sm:mt-0"
        >
          Open Converter
        </Link>
      </div>

      {/* Related Guides */}
      {related.length > 0 && (
        <aside aria-labelledby="related-heading" className="mt-12 border-t border-line pt-10">
          <h2 id="related-heading" className="font-display text-2xl font-semibold text-ink">
            Related Sizing Guides
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <div key={item.slug} className="rounded-lg border border-line bg-white p-5">
                <p className="text-xs font-medium text-ink-subtle">{item.category}</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-ink">
                  <Link to={`/blog/${item.slug}`} className="hover:text-accent">
                    {item.title}
                  </Link>
                </h3>
                <Link
                  to={`/blog/${item.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent"
                >
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </aside>
      )}

      <div className="mt-10 border-t border-line pt-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all sizing guides
        </Link>
      </div>
    </article>
  );
}
