export type MeasureMode = 'circumference' | 'diameter';
export type Unit = 'mm' | 'in';

export const MM_PER_INCH = 25.4;

// Practical human ring sizing limits for validation (covers below US 1 through above US 16)
export const LIMITS: Record<MeasureMode, Record<Unit, { min: number; max: number; step: number; defaultVal: number }>> = {
  circumference: {
    mm: { min: 38, max: 78, step: 0.1, defaultVal: 54.0 },
    in: { min: 1.5, max: 3.07, step: 0.01, defaultVal: 2.13 },
  },
  diameter: {
    mm: { min: 12.1, max: 24.8, step: 0.05, defaultVal: 17.2 },
    in: { min: 0.48, max: 0.98, step: 0.005, defaultVal: 0.68 },
  },
};

export const UK_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
] as const;

export interface RingConversionResult {
  diameterMm: number;
  diameterIn: number;
  circumferenceMm: number;
  circumferenceIn: number;
  usExact: number;
  usNearestHalf: number;
  usDisplay: string;
  uk: string;
  eu: number;
  jp: number;
  deltaFromHalf: number; // usExact - usNearestHalf (positive means slightly above nearest half)
  isBetweenSizes: boolean;
  adviceTitle: string;
  adviceBody: string;
  lowerHalfUs: number;
  upperHalfUs: number;
}

export interface RingChartRow {
  us: number;
  usLabel: string;
  uk: string;
  eu: number;
  jp: number;
  diameterMm: number;
  diameterIn: number;
  circumferenceMm: number;
  circumferenceIn: number;
}

export function circumferenceToDiameterMm(circumferenceMm: number): number {
  return circumferenceMm / Math.PI;
}

export function diameterToCircumferenceMm(diameterMm: number): number {
  return diameterMm * Math.PI;
}

export function mmToInches(mm: number): number {
  return mm / MM_PER_INCH;
}

export function inchesToMm(inches: number): number {
  return inches * MM_PER_INCH;
}

export function formatUsSize(size: number): string {
  if (Math.abs(size - Math.round(size)) < 0.001) {
    return `${Math.round(size)}`;
  }
  return size.toFixed(1).replace(/\.0$/, '');
}

/**
 * Converts inner circumference (mm) to UK ring size (BS 6820-aligned scale, including half sizes).
 * Calibrated so 54.0 mm circumference (EU 54 / JP 14 / ~US 7) maps to N 1/2.
 */
export function circumferenceToUk(circumferenceMm: number): string {
  const halfStep = Math.round((circumferenceMm - 37.35) / 0.625);
  if (halfStep < 0) return 'Under A';
  if (halfStep <= 51) {
    const letterIndex = Math.floor(halfStep / 2);
    const isHalf = halfStep % 2 === 1;
    const letter = UK_LETTERS[letterIndex];
    return isHalf ? `${letter} 1/2` : letter;
  }
  const extraSteps = halfStep - 50; // Z = 50, Z+1 = 52
  const extraWhole = Math.round(extraSteps / 2);
  return `Z+${Math.max(1, extraWhole)}`;
}

/**
 * Converts inner diameter (mm) to exact US ring size using standard mandrel geometry:
 * US 0 ≈ 11.63 mm diameter, each US size adds 0.8128 mm (0.032 in) to diameter.
 */
export function diameterToUsExact(diameterMm: number): number {
  return (diameterMm - 11.63) / 0.8128;
}

export function usToDiameterMm(us: number): number {
  return 11.63 + us * 0.8128;
}

export function circumferenceToJp(circumferenceMm: number): number {
  return Math.max(1, Math.round(circumferenceMm - 40));
}

export function circumferenceToEu(circumferenceMm: number): number {
  return Math.round(circumferenceMm);
}

export function convertUnitValue(value: number, fromUnit: Unit, toUnit: Unit): number {
  if (fromUnit === toUnit) return value;
  const converted = fromUnit === 'mm' ? mmToInches(value) : inchesToMm(value);
  return toUnit === 'mm' ? Number(converted.toFixed(1)) : Number(converted.toFixed(2));
}

export function convertModeValue(value: number, fromMode: MeasureMode, toMode: MeasureMode, unit: Unit): number {
  if (fromMode === toMode) return value;
  const converted =
    fromMode === 'circumference'
      ? circumferenceToDiameterMm(value)
      : diameterToCircumferenceMm(value);
  return unit === 'mm' ? Number(converted.toFixed(1)) : Number(converted.toFixed(2));
}

export function validateInput(raw: string, mode: MeasureMode, unit: Unit): { valid: boolean; value: number | null; error: string | null } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, value: null, error: 'Enter a measurement to calculate your ring size.' };
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) {
    return { valid: false, value: null, error: 'Enter a positive number using digits and a decimal point.' };
  }
  const { min, max } = LIMITS[mode][unit];
  if (num < min || num > max) {
    const modeLabel = mode === 'circumference' ? 'circumference' : 'inside diameter';
    return {
      valid: false,
      value: null,
      error: `Enter a ${modeLabel} between ${min} and ${max} ${unit} (roughly US 1 to US 16).`,
    };
  }
  return { valid: true, value: num, error: null };
}

export function calculateRingSize(value: number, mode: MeasureMode, unit: Unit): RingConversionResult {
  const mmValue = unit === 'mm' ? value : inchesToMm(value);
  const diameterMm = mode === 'diameter' ? mmValue : circumferenceToDiameterMm(mmValue);
  const circumferenceMm = mode === 'circumference' ? mmValue : diameterToCircumferenceMm(mmValue);
  const diameterIn = mmToInches(diameterMm);
  const circumferenceIn = mmToInches(circumferenceMm);

  const usExact = diameterToUsExact(diameterMm);
  const usNearestHalf = Math.round(usExact * 2) / 2;
  const deltaFromHalf = usExact - usNearestHalf;

  // Between sizes when more than ~0.12 away from a standard half size (around 0.3 mm circumference)
  const lowerHalfUs = Math.floor(usExact * 2) / 2;
  const upperHalfUs = Math.ceil(usExact * 2) / 2;
  const isBetweenSizes = Math.abs(deltaFromHalf) >= 0.12;

  const eu = circumferenceToEu(circumferenceMm);
  const jp = circumferenceToJp(circumferenceMm);
  const uk = circumferenceToUk(circumferenceMm);

  let adviceTitle: string;
  let adviceBody: string;

  if (isBetweenSizes) {
    adviceTitle = `Between US ${formatUsSize(lowerHalfUs)} and US ${formatUsSize(upperHalfUs)}`;
    adviceBody =
      `Your measurement sits near US ${usExact.toFixed(2)}, between standard half sizes. ` +
      `Choose US ${formatUsSize(upperHalfUs)} for bands wider than 4 mm, warm climates, or larger knuckles; ` +
      `choose US ${formatUsSize(lowerHalfUs)} only for slim bands (under 2.5 mm) or if your finger is warm right now.`;
  } else {
    adviceTitle = `Close match to US ${formatUsSize(usNearestHalf)}`;
    adviceBody =
      `Your measurement lands right on US ${formatUsSize(usNearestHalf)} (${eu} EU). ` +
      `If the band you plan to wear is 6 mm or wider, consider going up half a size to US ${formatUsSize(usNearestHalf + 0.5)} for comfortable daily wear.`;
  }

  return {
    diameterMm,
    diameterIn,
    circumferenceMm,
    circumferenceIn,
    usExact,
    usNearestHalf,
    usDisplay: formatUsSize(usNearestHalf),
    uk,
    eu,
    jp,
    deltaFromHalf,
    isBetweenSizes,
    adviceTitle,
    adviceBody,
    lowerHalfUs,
    upperHalfUs,
  };
}

export function buildRingChartRows(): RingChartRow[] {
  const rows: RingChartRow[] = [];
  for (let us = 3; us <= 13; us += 0.5) {
    const diameterMm = usToDiameterMm(us);
    const circumferenceMm = diameterToCircumferenceMm(diameterMm);
    rows.push({
      us,
      usLabel: formatUsSize(us),
      uk: circumferenceToUk(circumferenceMm),
      eu: circumferenceToEu(circumferenceMm),
      jp: circumferenceToJp(circumferenceMm),
      diameterMm,
      diameterIn: mmToInches(diameterMm),
      circumferenceMm,
      circumferenceIn: mmToInches(circumferenceMm),
    });
  }
  return rows;
}

export const RING_CHART_ROWS: RingChartRow[] = buildRingChartRows();

export const PRINTABLE_SIZES: Array<{ us: number; uk: string; eu: number; diameterMm: number; circumferenceMm: number }> = [5, 6, 7, 8, 9, 10].map((us) => {
  const diameterMm = usToDiameterMm(us);
  const circumferenceMm = diameterToCircumferenceMm(diameterMm);
  return {
    us,
    uk: circumferenceToUk(circumferenceMm),
    eu: circumferenceToEu(circumferenceMm),
    diameterMm,
    circumferenceMm,
  };
});

export function formatCopySummary(result: RingConversionResult, sourceValue: number, mode: MeasureMode, unit: Unit): string {
  const modeLabel = mode === 'circumference' ? 'circumference' : 'diameter';
  return [
    `Ring Size Conversion (${sourceValue} ${unit} ${modeLabel})`,
    `US: ${result.usDisplay} (exact: ${result.usExact.toFixed(2)})`,
    `UK: ${result.uk}`,
    `EU: ${result.eu}`,
    `JP: ${result.jp}`,
    `Diameter: ${result.diameterMm.toFixed(2)} mm (${result.diameterIn.toFixed(3)} in)`,
    `Circumference: ${result.circumferenceMm.toFixed(1)} mm (${result.circumferenceIn.toFixed(2)} in)`,
    `Via https://ring-size-converter-tool.vercel.app`,
  ].join('\n');
}
