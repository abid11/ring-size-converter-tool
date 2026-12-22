import { Link } from '../components/Link';
import { CONTACT_EMAIL, SITE_NAME } from '../lib/seo';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-line pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          About &amp; Methodology
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">
          About {SITE_NAME}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          A clear, ad-free-ready utility built to make international ring size conversion accurate, transparent, and effortless on any phone or desktop.
        </p>
      </header>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-muted">
        <section>
          <h2 className="font-display text-2xl font-semibold text-ink">Purpose</h2>
          <p className="mt-3">
            Shopping for rings across North American, British, European, and Japanese jewelers frequently turns a simple measurement into conflicting lookup tables. {SITE_NAME} computes every result directly from physical geometry—millimeters and inches—so you see consistent, verifiable conversions alongside a true-to-scale printable verification sheet.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-ink">Conversion Methodology</h2>
          <p className="mt-3">
            All calculations run locally in your browser using standard jewelry sizing geometry:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-accent">
            <li>
              <strong className="font-semibold text-ink">Length &amp; Circle Geometry:</strong> 1 inch = 25.4 mm exactly; Circumference = π × Inside Diameter.
            </li>
            <li>
              <strong className="font-semibold text-ink">US Scale:</strong> Standard mandrel progression anchored at US 0 ≈ 11.63 mm inside diameter, increasing by 0.8128 mm (0.032 in) per whole US size. Both exact decimal and nearest half size are shown.
            </li>
            <li>
              <strong className="font-semibold text-ink">EU Scale (ISO 8653):</strong> Inner circumference in millimeters rounded to the nearest whole number (for example, 54 mm circumference = EU 54).
            </li>
            <li>
              <strong className="font-semibold text-ink">UK / AU Scale:</strong> BS 6820-aligned alphabetical scale including half sizes, calibrated so 54 mm circumference maps to N 1/2.
            </li>
            <li>
              <strong className="font-semibold text-ink">JP Scale:</strong> Standard Japanese inner-circumference convention approximated by subtracting 40 from circumference in millimeters (54 mm = JP 14).
            </li>
          </ul>
          <p className="mt-3">
            Example check: a <strong className="font-semibold text-ink">54.0 mm circumference</strong> equals <strong className="font-semibold text-ink">EU 54</strong>, approximately <strong className="font-semibold text-ink">US 7</strong> (exact 6.84), <strong className="font-semibold text-ink">UK N 1/2</strong>, and <strong className="font-semibold text-ink">JP 14</strong>. An inside diameter of <strong className="font-semibold text-ink">0.68 inches</strong> (17.27 mm) converts to <strong className="font-semibold text-ink">US 6.94</strong> (nearest half: <strong className="font-semibold text-ink">US 7</strong>).
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-ink">Accuracy Note</h2>
          <p className="mt-3">
            Individual jewelers and handmade rings can vary slightly (±0.2 to 0.4 mm) depending on band width, comfort-fit interior rounding, and mandrel tolerances. For non-resizable metals such as tungsten or titanium, or full-eternity diamond bands, always confirm your size with a physical ring sizer or bench jeweler before finalizing the order.
          </p>
        </section>

        <section className="border-t border-line pt-6">
          <p className="text-sm">
            Spot a typo or have a sizing question? Email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              {CONTACT_EMAIL}
            </a>{' '}
            or return to the{' '}
            <Link to="/" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
              Ring Size Converter
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
