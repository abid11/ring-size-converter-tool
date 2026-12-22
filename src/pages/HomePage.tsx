import { ArrowRight, ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import { Link } from '../components/Link';
import { PrintableSizer } from '../components/PrintableSizer';
import { RingConverter } from '../components/RingConverter';
import { SizeChartTable } from '../components/SizeChartTable';
import { BLOG_POSTS } from '../data/blogPosts';
import { HOME_FAQS, HOW_TO_MEASURE_STEPS } from '../data/ringContent';
import {
  type MeasureMode,
  type Unit,
  calculateRingSize,
  validateInput,
} from '../lib/ringSizes';

export function HomePage() {
  const [mode, setMode] = useState<MeasureMode>('circumference');
  const [unit, setUnit] = useState<Unit>('mm');
  const [rawInput, setRawInput] = useState<string>('54.0');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const result = useMemo(() => {
    const check = validateInput(rawInput, mode, unit);
    if (!check.valid || check.value === null) return null;
    return calculateRingSize(check.value, mode, unit);
  }, [rawInput, mode, unit]);

  const handleModeChange = (nextMode: MeasureMode, nextValue: string) => {
    setMode(nextMode);
    setRawInput(nextValue);
  };

  const handleUnitChange = (nextUnit: Unit, nextValue: string) => {
    setUnit(nextUnit);
    setRawInput(nextValue);
  };

  return (
    <div className="bg-canvas">
      {/* Hero + Converter */}
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <header className="no-print max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Precision Jewelry Sizing Tool · Client-Side Only
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            Ring Size Converter
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Convert inches or millimeters—finger circumference or inside ring diameter—into exact US, UK, EU (ISO 8653), and JP ring sizes. Check your fit with our true-to-scale printable sizer and full US 3–13 chart.
          </p>
        </header>

        <div className="mt-8">
          <RingConverter
            mode={mode}
            unit={unit}
            rawInput={rawInput}
            onModeChange={handleModeChange}
            onUnitChange={handleUnitChange}
            onInputChange={setRawInput}
            result={result}
          />
        </div>

        <AdSlot slotId="home-below-converter" format="horizontal" className="mt-8" />
      </div>

      {/* Size Chart */}
      <div className="no-print border-t border-line bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SizeChartTable highlightedUs={result ? result.usExact : null} />
        </div>
      </div>

      {/* Printable True-to-Scale Sizer */}
      <div className="border-t border-line bg-canvas py-16 print:border-0 print:py-0">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
          <PrintableSizer />
        </div>
      </div>

      {/* How to Measure Guide */}
      <section
        id="how-to-measure"
        aria-labelledby="how-to-measure-heading"
        className="no-print border-t border-line bg-surface py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Step-by-Step Guide
            </p>
            <h2 id="how-to-measure-heading" className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
              How to Measure Your Finger Accurately
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              A 1 mm error changes your ring size noticeably. Follow these four checks for consistent results before ordering.
            </p>
          </div>

          <ol className="mt-8 grid gap-6 md:grid-cols-2">
            {HOW_TO_MEASURE_STEPS.map((step) => (
              <li key={step.number} className="rounded-xl border border-line bg-white p-6">
                <span className="font-mono text-xs font-semibold text-accent">{step.number}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
                <p className="mt-4 border-t border-line pt-3 text-xs text-ink-subtle">
                  <strong className="font-semibold text-ink">Tip:</strong> {step.tip}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-sm text-ink-muted">
            Want deeper walkthroughs? Read our{' '}
            <Link to="/blog/how-to-measure-ring-size-at-home" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
              complete at-home measuring guide
            </Link>{' '}
            or learn how to handle{' '}
            <Link to="/blog/between-ring-sizes-what-to-choose" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
              between-size measurements
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="no-print border-t border-line bg-canvas py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Common Questions
            </p>
            <h2 id="faq-heading" className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
              Ring Size Converter FAQ
            </h2>
          </div>

          <div className="mt-8 divide-y divide-line border-y border-line">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-sans text-base font-semibold text-ink">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-ink-subtle transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${idx}`} className="pb-5 pr-8 text-sm leading-relaxed text-ink-muted">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sizing Guides Preview */}
      <section
        aria-labelledby="guides-heading"
        className="no-print border-t border-line bg-surface py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Sizing Library
              </p>
              <h2 id="guides-heading" className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
                In-Depth Ring Sizing Guides
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent"
            >
              View all 10 guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.slice(0, 6).map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-colors hover:border-line-strong"
              >
                <div>
                  <p className="text-xs font-medium text-ink-subtle">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink">
                    <Link to={`/blog/${post.slug}`} className="hover:text-accent">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  to={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent"
                >
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              More Guides
            </p>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {BLOG_POSTS.slice(6).map((post) => (
                <li key={post.slug}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
