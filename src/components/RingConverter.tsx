import { Check, Copy, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import {
  LIMITS,
  type MeasureMode,
  type RingConversionResult,
  type Unit,
  convertModeValue,
  convertUnitValue,
  formatCopySummary,
  validateInput,
} from '../lib/ringSizes';

interface RingConverterProps {
  mode: MeasureMode;
  unit: Unit;
  rawInput: string;
  onModeChange: (mode: MeasureMode, nextValue: string) => void;
  onUnitChange: (unit: Unit, nextValue: string) => void;
  onInputChange: (nextValue: string) => void;
  result: RingConversionResult | null;
}

const QUICK_PRESETS: Array<{ label: string; mode: MeasureMode; unit: Unit; value: string }> = [
  { label: '54 mm circ.', mode: 'circumference', unit: 'mm', value: '54.0' },
  { label: '0.68 in dia.', mode: 'diameter', unit: 'in', value: '0.68' },
  { label: '57 mm circ.', mode: 'circumference', unit: 'mm', value: '57.0' },
  { label: '62 mm circ.', mode: 'circumference', unit: 'mm', value: '62.0' },
];

export function RingConverter({
  mode,
  unit,
  rawInput,
  onModeChange,
  onUnitChange,
  onInputChange,
  result,
}: RingConverterProps) {
  const [copied, setCopied] = useState(false);

  const limits = LIMITS[mode][unit];
  const validation = validateInput(rawInput, mode, unit);
  const sliderValue = validation.valid && validation.value !== null ? validation.value : limits.defaultVal;

  const handleToggleMode = (nextMode: MeasureMode) => {
    if (nextMode === mode) return;
    if (validation.valid && validation.value !== null) {
      const converted = convertModeValue(validation.value, mode, nextMode, unit);
      onModeChange(nextMode, converted.toString());
    } else {
      onModeChange(nextMode, LIMITS[nextMode][unit].defaultVal.toString());
    }
  };

  const handleToggleUnit = (nextUnit: Unit) => {
    if (nextUnit === unit) return;
    if (validation.valid && validation.value !== null) {
      const converted = convertUnitValue(validation.value, unit, nextUnit);
      onUnitChange(nextUnit, converted.toString());
    } else {
      onUnitChange(nextUnit, LIMITS[mode][nextUnit].defaultVal.toString());
    }
  };

  const handlePreset = (preset: { mode: MeasureMode; unit: Unit; value: string }) => {
    onModeChange(preset.mode, preset.value);
    onUnitChange(preset.unit, preset.value);
    onInputChange(preset.value);
  };

  const handleReset = () => {
    onModeChange('circumference', '54.0');
    onUnitChange('mm', '54.0');
    onInputChange('54.0');
  };

  const handleCopy = async () => {
    if (!result || !validation.valid || validation.value === null) return;
    const text = formatCopySummary(result, validation.value, mode, unit);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      aria-label="Ring size converter"
      className="no-print overflow-hidden rounded-xl border border-line bg-white shadow-[0_2px_18px_rgba(17,24,39,0.04)]"
    >
      <div className="grid lg:grid-cols-12">
        {/* Controls Column */}
        <div className="flex flex-col justify-between border-b border-line p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="space-y-6">
            {/* Measure Type Toggle */}
            <div>
              <span id="measure-type-label" className="block text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                What did you measure?
              </span>
              <div
                role="group"
                aria-labelledby="measure-type-label"
                className="mt-2.5 grid grid-cols-2 rounded-lg border border-line bg-surface p-1"
              >
                <button
                  type="button"
                  onClick={() => handleToggleMode('circumference')}
                  aria-pressed={mode === 'circumference'}
                  className={`min-h-[42px] cursor-pointer rounded-md px-3 text-sm font-medium transition-colors ${
                    mode === 'circumference'
                      ? 'bg-white text-ink shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Circumference
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleMode('diameter')}
                  aria-pressed={mode === 'diameter'}
                  className={`min-h-[42px] cursor-pointer rounded-md px-3 text-sm font-medium transition-colors ${
                    mode === 'diameter'
                      ? 'bg-white text-ink shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Diameter
                </button>
              </div>
            </div>

            {/* Unit Toggle */}
            <div>
              <span id="unit-label" className="block text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Measurement unit
              </span>
              <div
                role="group"
                aria-labelledby="unit-label"
                className="mt-2.5 grid grid-cols-2 rounded-lg border border-line bg-surface p-1"
              >
                <button
                  type="button"
                  onClick={() => handleToggleUnit('mm')}
                  aria-pressed={unit === 'mm'}
                  className={`min-h-[42px] cursor-pointer rounded-md px-3 text-sm font-medium transition-colors ${
                    unit === 'mm'
                      ? 'bg-white text-ink shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Millimeters (mm)
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleUnit('in')}
                  aria-pressed={unit === 'in'}
                  className={`min-h-[42px] cursor-pointer rounded-md px-3 text-sm font-medium transition-colors ${
                    unit === 'in'
                      ? 'bg-white text-ink shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Inches (in)
                </button>
              </div>
            </div>

            {/* Numeric Input + Slider */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="ring-measurement-input" className="text-sm font-semibold text-ink">
                  {mode === 'circumference' ? 'Finger circumference' : 'Inside ring diameter'}
                </label>
                <span className="font-mono text-xs text-ink-subtle tabular-nums">
                  {limits.min}–{limits.max} {unit}
                </span>
              </div>

              <div className="relative mt-2.5">
                <input
                  id="ring-measurement-input"
                  type="number"
                  inputMode="decimal"
                  min={limits.min}
                  max={limits.max}
                  step={limits.step}
                  value={rawInput}
                  onChange={(e) => onInputChange(e.target.value)}
                  aria-invalid={!validation.valid}
                  aria-describedby={validation.error ? 'ring-input-error' : 'ring-input-hint'}
                  className={`w-full rounded-lg border bg-white py-3.5 pl-4 pr-14 font-mono text-2xl font-medium tabular-nums text-ink transition-colors focus:border-accent focus:outline-none ${
                    validation.valid ? 'border-line-strong' : 'border-red-600'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm font-medium text-ink-subtle"
                >
                  {unit}
                </span>
              </div>

              {validation.error ? (
                <p id="ring-input-error" role="alert" className="mt-2 text-xs font-medium text-red-700">
                  {validation.error}
                </p>
              ) : (
                <p id="ring-input-hint" className="mt-2 text-xs text-ink-subtle">
                  {mode === 'circumference'
                    ? 'Length around the base of your finger using a non-stretch strip.'
                    : 'Span strictly inside the metal edges of a ring that fits.'}
                </p>
              )}

              <div className="mt-5">
                <label htmlFor="ring-measurement-slider" className="sr-only">
                  Adjust {mode} in {unit}
                </label>
                <input
                  id="ring-measurement-slider"
                  type="range"
                  min={limits.min}
                  max={limits.max}
                  step={limits.step}
                  value={sliderValue}
                  onChange={(e) => onInputChange(e.target.value)}
                  className="precision-slider"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-ink-subtle tabular-nums">
                  <span>{limits.min} {unit}</span>
                  <span>{limits.max} {unit}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Benchmarks & Reset */}
          <div className="mt-6 border-t border-line pt-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-ink-subtle">Common benchmarks</span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handlePreset(preset)}
                  className="min-h-[36px] cursor-pointer rounded-md border border-line bg-surface px-2.5 font-mono text-xs text-ink-muted tabular-nums transition-colors hover:border-line-strong hover:text-ink"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Output Column */}
        <div className="flex flex-col justify-between bg-surface-warm p-6 sm:p-8 lg:col-span-7">
          {result ? (
            <>
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      Recommended US Size (nearest half)
                    </p>
                    <div className="mt-1 flex items-baseline gap-3">
                      <span
                        data-testid="output-us-half"
                        className="font-display text-5xl font-semibold tracking-tight text-ink tabular-nums sm:text-6xl"
                      >
                        US {result.usDisplay}
                      </span>
                      <span
                        data-testid="output-us-exact"
                        className="font-mono text-sm text-ink-muted tabular-nums"
                      >
                        exact {result.usExact.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-line-strong bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy results
                      </>
                    )}
                  </button>
                </div>

                {/* Regional Sizes Row */}
                <dl className="grid grid-cols-3 divide-x divide-line border-b border-line py-6">
                  <div className="pr-4">
                    <dt className="text-xs font-medium uppercase tracking-wider text-ink-subtle">UK / AU</dt>
                    <dd
                      data-testid="output-uk"
                      className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl"
                    >
                      {result.uk}
                    </dd>
                  </div>
                  <div className="px-4">
                    <dt className="text-xs font-medium uppercase tracking-wider text-ink-subtle">EU (ISO)</dt>
                    <dd
                      data-testid="output-eu"
                      className="mt-1 font-display text-2xl font-semibold text-ink tabular-nums sm:text-3xl"
                    >
                      {result.eu}
                    </dd>
                  </div>
                  <div className="pl-4">
                    <dt className="text-xs font-medium uppercase tracking-wider text-ink-subtle">JP / Asia</dt>
                    <dd
                      data-testid="output-jp"
                      className="mt-1 font-display text-2xl font-semibold text-ink tabular-nums sm:text-3xl"
                    >
                      {result.jp}
                    </dd>
                  </div>
                </dl>

                {/* Exact Dimensions */}
                <dl className="grid gap-4 border-b border-line py-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                      Inside Diameter
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-medium text-ink tabular-nums">
                      {result.diameterMm.toFixed(2)} mm
                      <span className="ml-2 text-sm text-ink-muted">
                        ({result.diameterIn.toFixed(3)} in)
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                      Inner Circumference
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-medium text-ink tabular-nums">
                      {result.circumferenceMm.toFixed(1)} mm
                      <span className="ml-2 text-sm text-ink-muted">
                        ({result.circumferenceIn.toFixed(2)} in)
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Between-Sizes Fit Guidance */}
              <div className="pt-6" aria-live="polite">
                <p className="text-sm font-semibold text-ink">{result.adviceTitle}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{result.adviceBody}</p>
              </div>
            </>
          ) : (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
              <p className="font-display text-xl font-semibold text-ink">Enter a valid measurement</p>
              <p className="mt-2 max-w-sm text-sm text-ink-muted">
                Adjust the number between {limits.min} and {limits.max} {unit} to view US, UK, EU, and JP conversions instantly.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
