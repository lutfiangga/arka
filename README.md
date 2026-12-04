# ARKA Performance Club

Website resmi ARKA — klub performa & kekuatan di SCBD, Jakarta Selatan. Landing page satu halaman dengan SEO penuh (canonical, sitemap, OG, JSON-LD, FAQ, `llms.txt`).

![Tangkapan layar beranda ARKA](docs/screenshot.png)

## Tech Stack

- [Astro 7](https://astro.build) — static site, `format: 'file'`, inline stylesheets
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- GSAP — animasi scroll
- `@lucide/astro` — ikon
- TypeScript

## Perintah

```bash
bun install     # atau npm install
bun run dev     # dev server di http://localhost:4321
bun run build   # build statis ke dist/
bun run preview # pratinjau hasil build
bun run lint    # type-check (tsc --noEmit)
bun run test    # unit test gymLogic
```

## Konfigurasi

| Env | Default | Fungsi |
| --- | --- | --- |
| `SITE_URL` | `https://arka.kuntjonghouse.site` | Domain produksi — dipakai canonical, sitemap, OG, dan JSON-LD |

```bash
SITE_URL=https://arka.club bun run build
```

## Struktur

```
src/
├── pages/        # index.astro, robots.txt.ts, llms.txt.ts
├── layouts/      # Layout.astro — head, meta, JSON-LD
├── components/   # Navbar, HeroSection, KineticPhilosophy, TrainingZones, LeadershipProof, TrialSection, Footer
├── data/         # gymData.ts — konten (zona, paket, FAQ, testimoni)
├── utils/        # gymLogic.ts + test
└── lib/          # helper gambar
```
