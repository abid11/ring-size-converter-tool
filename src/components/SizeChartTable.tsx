import { RING_CHART_ROWS } from '../lib/ringSizes';

interface SizeChartTableProps {
  highlightedUs: number | null;
}

export function SizeChartTable({ highlightedUs }: SizeChartTableProps) {
  // Clamp highlighted row to table range 3–13 if valid
  const nearestUsRow =
    highlightedUs !== null && highlightedUs >= 2.75 && highlightedUs <= 13.25
      ? Math.min(13, Math.max(3, Math.round(highlightedUs * 2) / 2))
      : null;

  return (
    <section id="size-chart" aria-labelledby="size-chart-heading" className="scroll-mt-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Complete Reference Table
        </p>
        <h2 id="size-chart-heading" className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
          Ring Size Chart (US 3–13 Half Sizes)
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          The row closest to your current measurement above is highlighted automatically. All millimeter values reflect standard inner dimensions.
        </p>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <th scope="col" className="px-4 py-3.5">US Size</th>
              <th scope="col" className="px-4 py-3.5">UK / AU</th>
              <th scope="col" className="px-4 py-3.5">EU (ISO)</th>
              <th scope="col" className="px-4 py-3.5">JP</th>
              <th scope="col" className="px-4 py-3.5 text-right">Diameter (mm)</th>
              <th scope="col" className="px-4 py-3.5 text-right">Diameter (in)</th>
              <th scope="col" className="px-4 py-3.5 text-right">Circumference (mm)</th>
              <th scope="col" className="px-4 py-3.5 text-right">Circumference (in)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line font-mono tabular-nums">
            {RING_CHART_ROWS.map((row) => {
              const isHighlighted = nearestUsRow !== null && Math.abs(row.us - nearestUsRow) < 0.01;
              return (
                <tr
                  key={row.us}
                  aria-current={isHighlighted ? 'true' : undefined}
                  className={
                    isHighlighted
                      ? 'bg-accent-soft font-semibold text-ink'
                      : 'text-ink-muted transition-colors hover:bg-surface'
                  }
                >
                  <td className="px-4 py-3 font-sans font-semibold text-ink">
                    US {row.usLabel}
                    {isHighlighted && (
                      <span className="ml-2 text-xs font-medium text-accent">Nearest</span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-sans text-ink">{row.uk}</td>
                  <td className="px-4 py-3">{row.eu}</td>
                  <td className="px-4 py-3">{row.jp}</td>
                  <td className="px-4 py-3 text-right">{row.diameterMm.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right">{row.diameterIn.toFixed(3)}</td>
                  <td className="px-4 py-3 text-right">{row.circumferenceMm.toFixed(1)}</td>
                  <td className="px-4 py-3 text-right">{row.circumferenceIn.toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
