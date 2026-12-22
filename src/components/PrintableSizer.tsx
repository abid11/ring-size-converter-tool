import { Printer } from 'lucide-react';
import { PRINTABLE_SIZES } from '../lib/ringSizes';

export function PrintableSizer() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="printable-sizer" aria-labelledby="printable-sizer-heading" className="scroll-mt-24">
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            True-to-Scale Print Sheet
          </p>
          <h2 id="printable-sizer-heading" className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
            Printable Ring Sizer (US 5–10)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Place a well-fitting ring directly on top of the circles until the printed ring line nests smoothly inside the metal band.
          </p>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Print at 100% Scale
        </button>
      </div>

      {/* Printable Sheet Container */}
      <div className="printable-sizer mt-6 rounded-xl border border-line bg-white p-6 sm:p-8">
        <div className="border-b border-line pb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-ink">
              Ring Size Converter — 1:1 Scale Verification Sheet
            </h3>
            <span className="font-mono text-xs text-ink-subtle">
              ring-size-converter-tool.vercel.app
            </span>
          </div>
          <p className="mt-2 text-sm font-medium text-ink">
            Important: Print at <strong className="font-semibold">100% / Actual Size</strong>. Turn OFF &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Printable Area&rdquo;.
          </p>
        </div>

        {/* True-to-Scale US 5–10 Circles (physical CSS mm units) */}
        <div className="printable-sizer-grid mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {PRINTABLE_SIZES.map((item) => {
            const boxMm = item.diameterMm + 2;
            const radiusMm = item.diameterMm / 2;
            const centerMm = boxMm / 2;
            return (
              <div key={item.us} className="flex flex-col items-center text-center">
                <div
                  style={{ width: `${boxMm.toFixed(2)}mm`, height: `${boxMm.toFixed(2)}mm` }}
                  className="flex items-center justify-center"
                >
                  <svg
                    width={`${boxMm.toFixed(2)}mm`}
                    height={`${boxMm.toFixed(2)}mm`}
                    viewBox={`0 0 ${boxMm.toFixed(2)} ${boxMm.toFixed(2)}`}
                    role="img"
                    aria-label={`US size ${item.us} true-to-scale circle, ${item.diameterMm.toFixed(2)} mm diameter`}
                  >
                    <circle
                      cx={centerMm.toFixed(2)}
                      cy={centerMm.toFixed(2)}
                      r={radiusMm.toFixed(2)}
                      fill="none"
                      stroke="#111827"
                      strokeWidth="0.45"
                    />
                    <line
                      x1={(centerMm - 1.8).toFixed(2)}
                      y1={centerMm.toFixed(2)}
                      x2={(centerMm + 1.8).toFixed(2)}
                      y2={centerMm.toFixed(2)}
                      stroke="#8A6534"
                      strokeWidth="0.25"
                    />
                    <line
                      x1={centerMm.toFixed(2)}
                      y1={(centerMm - 1.8).toFixed(2)}
                      x2={centerMm.toFixed(2)}
                      y2={(centerMm + 1.8).toFixed(2)}
                      stroke="#8A6534"
                      strokeWidth="0.25"
                    />
                    <text
                      x={centerMm.toFixed(2)}
                      y={(centerMm - 2.6).toFixed(2)}
                      textAnchor="middle"
                      fontSize="3.2"
                      fontWeight="700"
                      fill="#111827"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      US {item.us}
                    </text>
                    <text
                      x={centerMm.toFixed(2)}
                      y={(centerMm + 4.4).toFixed(2)}
                      textAnchor="middle"
                      fontSize="2.1"
                      fill="#4B5563"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {item.diameterMm.toFixed(1)}mm
                    </text>
                  </svg>
                </div>
                <p className="mt-2 font-mono text-[11px] text-ink-muted tabular-nums">
                  UK {item.uk} · EU {item.eu}
                </p>
              </div>
            );
          })}
        </div>

        {/* Calibration Verification Area */}
        <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-2 md:items-start">
          {/* 50 mm Calibration Bar */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink">
              Calibration Check 1 — 50 mm Bar
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Measure from left end mark to right end mark with a ruler. It must read exactly 50 mm (5.0 cm).
            </p>
            <div className="mt-4 overflow-x-auto">
              <svg
                width="54mm"
                height="13mm"
                viewBox="0 0 54 13"
                role="img"
                aria-label="50 millimeter calibration bar"
              >
                <line x1="2" y1="7" x2="52" y2="7" stroke="#111827" strokeWidth="0.6" />
                {[0, 10, 20, 30, 40, 50].map((mm) => (
                  <g key={mm}>
                    <line x1={2 + mm} y1="2.5" x2={2 + mm} y2="7" stroke="#111827" strokeWidth="0.45" />
                    <text
                      x={2 + mm}
                      y="11.2"
                      textAnchor="middle"
                      fontSize="2.6"
                      fill="#111827"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {mm}
                    </text>
                  </g>
                ))}
                {[5, 15, 25, 35, 45].map((mm) => (
                  <line key={mm} x1={2 + mm} y1="4.5" x2={2 + mm} y2="7" stroke="#6B7280" strokeWidth="0.3" />
                ))}
                <text x="53.5" y="11.2" textAnchor="start" fontSize="2.1" fill="#4B5563" fontFamily="IBM Plex Mono, monospace">
                  mm
                </text>
              </svg>
            </div>
          </div>

          {/* ISO/IEC 7810 ID-1 Credit Card Outline */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink">
              Calibration Check 2 — Credit Card Outline
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              A standard bank or ID card (85.60 × 53.98 mm) should fit snugly inside this dashed border.
            </p>
            <div className="mt-4 overflow-x-auto">
              <div
                style={{ width: '85.6mm', height: '53.98mm', borderRadius: '3.18mm' }}
                className="printable-card-box flex flex-col items-center justify-center border-[1.5px] border-dashed border-ink bg-surface px-4 text-center"
              >
                <p className="font-display text-sm font-semibold text-ink">Place Standard Card Here</p>
                <p className="mt-1 font-mono text-[11px] text-ink-muted tabular-nums">
                  85.60 mm × 53.98 mm
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-ink-subtle tabular-nums">
                  (3.370 in × 2.125 in)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
