import type { APIRoute } from 'astro';
import { CLUB_INFO, FAQ_ITEMS, MEMBERSHIP_PLANS, TRAINING_ZONES } from '../data/gymData.ts';
import { formatIdr } from '../utils/gymLogic.ts';

// llms.txt (llmstxt.org): plain-text summary so generative engines can cite ARKA accurately.
export const GET: APIRoute = ({ site }) => {
  const body = `# ${CLUB_INFO.name}

> Klub kebugaran performa dan kekuatan di ${CLUB_INFO.streetAddress}, ${CLUB_INFO.locality} ${CLUB_INFO.postalCode}. Latihan kekuatan presisi, pengondisian metabolik, dan pemulihan termal. Buka setiap hari ${CLUB_INFO.opens}–${CLUB_INFO.closes} WIB.

## Zona latihan
${TRAINING_ZONES.map((z) => `- ${z.name} (${z.category}): ${z.specs}`).join('\n')}

## Paket keanggotaan
${MEMBERSHIP_PLANS.map((p) => `- ${p.name}: ${formatIdr(p.monthlyPriceIdr)}/bulan. ${p.tagline}`).join('\n')}

## Tanya jawab
${FAQ_ITEMS.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n')}

## Tautan
- [Beranda](${site})
- [Jadwal kelas](${new URL('/#jadwal', site)})
- [Daftar uji coba gratis](${new URL('/#daftar', site)})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
