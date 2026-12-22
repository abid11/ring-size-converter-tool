# Ring Size Converter

A fast, accurate, client-side ring size converter that translates finger **circumference** or **inside ring diameter** in **inches** or **millimeters** into **US** (exact decimal and nearest half size), **UK**, **EU**, and **JP** ring sizes.

Live canonical URL: `https://ring-size-converter-tool.vercel.app`

## Features

- **Instant Converter**: Toggle between circumference and diameter, inches and millimeters, with synchronized numeric input, range slider, input validation, copy-to-clipboard summary, and contextual between-sizes advice.
- **True-to-Scale Printable Sizer**: Print-ready SVG circles for US sizes 5–10 sized in real CSS millimeters, paired with a 50 mm calibration bar and ISO/IEC 7810 ID-1 credit card outline (85.60 × 53.98 mm) plus a dedicated `@media print` stylesheet.
- **Complete Size Chart**: Interactive table covering US 3–13 in half sizes (21 entries) with UK, EU, JP, diameter (mm/in), and circumference (mm/in). Automatically highlights the row closest to your current measurement.
- **Guides & Help**: Step-by-step measuring instructions, FAQ with structured data, and 10 in-depth sizing guides under `/blog`.
- **Privacy First**: 100% client-side computation. No backend, no API keys, no user accounts, and no camera access. Cookie consent preference is stored locally in `localStorage`.
- **SEO & Hosting Ready**: Clean-path History API routing with `vercel.json` SPA rewrite, per-route `<title>`, meta description, canonical URL, OpenGraph, Twitter Card tags, JSON-LD structured data, `sitemap.xml` (15 URLs), and `robots.txt`.

## Conversion Reference

- Circumference ↔ Diameter: `C = π × D` (`D = C / π`)
- Inches ↔ Millimeters: `1 in = 25.4 mm`
- EU (ISO 8653): rounded inner circumference in millimeters (e.g., `54 mm` circumference = **EU 54**)
- US: anchored to standard jewelry mandrel sizing (`US ≈ (D_mm − 11.63) / 0.8128`, verified so `54 mm` circumference ≈ **US 7**, **UK N 1/2**, **JP 14**, and `0.68 in` diameter ≈ **US 7**)
- JP: standard Japanese inner-circumference scale (`JP ≈ round(C_mm − 40)`)

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Contact

Questions or corrections: [m.huzaifa1abid@gmail.com](mailto:m.huzaifa1abid@gmail.com)
