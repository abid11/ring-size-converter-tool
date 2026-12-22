export interface MeasureStep {
  number: string;
  title: string;
  description: string;
  tip: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOW_TO_MEASURE_STEPS: MeasureStep[] = [
  {
    number: '01',
    title: 'Choose the right time of day',
    description:
      'Measure at the end of the day when your hands are at a comfortable, neutral temperature. Cold weather shrinks fingers slightly while heat, exercise, and salty meals can temporarily add up to half a ring size.',
    tip: 'Avoid measuring right after waking up or coming indoors from freezing air.',
  },
  {
    number: '02',
    title: 'Wrap a non-stretch strip around the finger base',
    description:
      'Cut a narrow strip of printer paper (about 6–8 mm wide) and wrap it snugly around the base of the exact finger you plan to wear the ring on. Leave enough slack so the paper loop can still slide past your knuckle.',
    tip: 'Do not use sewing thread or stretchy ribbon — tension distorts the reading by 1–2 mm.',
  },
  {
    number: '03',
    title: 'Mark the overlap cleanly',
    description:
      'With the strip lying flat against the skin, draw a crisp vertical line with a fine-tip pen where the overlapping edges meet. Flatten the strip next to a ruler and read the length to the nearest half millimeter or sixteenth of an inch.',
    tip: 'Repeat the process twice and average the two numbers for higher consistency.',
  },
  {
    number: '04',
    title: 'Enter the measurement or check an existing ring',
    description:
      'Plug your circumference into the converter above—or measure the inside edge-to-edge diameter of a ring that already fits that same finger (excluding the metal wall thickness). If you sit between sizes, follow the band-width guidance.',
    tip: 'Double-check your ruler against the printable 50 mm calibration bar below.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What ring size is a 54 mm circumference?',
    answer:
      'A 54 mm inner circumference corresponds exactly to EU size 54 (ISO 8653), approximately US size 7 (exact mathematical value 6.84), UK size N 1/2, and JP size 14. The inside diameter is 17.19 mm (0.677 inches).',
  },
  {
    question: 'What US ring size is 0.68 inches in diameter?',
    answer:
      'An inside ring diameter of 0.68 inches equals 17.27 mm in diameter and 54.26 mm in circumference, which converts to approximately US size 7 (exact value 6.94), UK size N 1/2, EU size 54, and JP size 14.',
  },
  {
    question: 'Should I measure finger circumference or inside diameter?',
    answer:
      'Measure circumference when sizing a bare finger with a paper strip or soft tape. Measure inside diameter when copying the size of an existing ring that already fits that finger well—always measure strictly inside the metal walls, never across the outer edge.',
  },
  {
    question: 'How do I print the true-to-scale ring sizer accurately?',
    answer:
      'Open the print dialog and select Scale: 100% or Actual Size. Disable options labeled Fit to Page or Shrink to Printable Area. After printing, verify the 50 mm calibration bar with a ruler and lay a standard credit card over the 85.60 × 53.98 mm outline before matching any ring.',
  },
  {
    question: 'What should I do if my measurement falls between two ring sizes?',
    answer:
      'Most jewelers recommend sizing up to the larger half size—especially if the ring band is 4 mm or wider, your knuckle is noticeably wider than the finger base, or you live in a warm climate. Only round down for ultra-slim bands under 2.5 mm measured on a warm hand.',
  },
  {
    question: 'Are US, UK, EU, and JP ring sizes interchangeable across all jewelers?',
    answer:
      'The underlying millimeter circumference is universal, so EU (ISO 8653) is the most consistent benchmark. Minor variations of about 0.2 to 0.4 mm can still appear between individual mandrel brands or handmade rings, so confirm critical engagement purchases with a physical sizer.',
  },
  {
    question: 'Does a wider band require a larger ring size?',
    answer:
      'Yes. Wide bands (6 mm or broader) grip more surface area and push flesh toward the knuckle, making them feel noticeably tighter than thin 2 mm bands of the exact same diameter. Plan to add a quarter to a half US size for wide cigar bands or men’s comfort-fit rings.',
  },
  {
    question: 'Does this Ring Size Converter store or upload my measurements?',
    answer:
      'No. All conversions run locally in your browser with no backend, no user account, no camera access, and no transmission of your measurements. Only your cookie consent choice is saved in localStorage.',
  },
];
