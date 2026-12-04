import { useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const fitWordmark = () => {
      const el = wordmarkRef.current;
      const parent = el?.parentElement;
      if (!el || !parent) return;

      const range = document.createRange();
      range.selectNodeContents(el);

      const measureWidth = () => range.getBoundingClientRect().width || 1;

      const styles = getComputedStyle(parent);
      const targetWidth =
        parent.clientWidth -
        parseFloat(styles.paddingLeft) -
        parseFloat(styles.paddingRight);

      el.style.fontSize = '100px';
      let size = (targetWidth / measureWidth()) * 100;
      el.style.fontSize = `${size}px`;

      // Second pass for non-linear glyph bounds
      size = (size * targetWidth) / measureWidth();
      el.style.fontSize = `${size}px`;
    };

    fitWordmark();
    document.fonts?.ready.then(fitWordmark);

    const observer = new ResizeObserver(fitWordmark);
    if (wordmarkRef.current?.parentElement) {
      observer.observe(wordmarkRef.current.parentElement);
    }
    window.addEventListener('resize', fitWordmark, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fitWordmark);
    };
  }, []);

  return (
    <footer className="bg-[#07080A] border-t border-white/10">
      {/* Top Split Editorial Grid (Arsipta-inspired layout) */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid gap-12 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-[#F4F5F7] hover:text-[#D4FF00] transition-colors group"
          >
            <svg
              className="w-6 h-6 shrink-0 text-current"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2.75"
                y="2.75"
                width="18.5"
                height="18.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M7 16L12 7.5L17 16M9.2 12.5H14.8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>
            <span className="font-display text-xl font-bold tracking-[0.04em]">
              ARKA
            </span>
          </a>

          <p className="mt-5 text-sm leading-relaxed text-[#949BA6] max-w-md">
            Klub performa dan kekuatan arsitektural di District 8 SCBD, Jakarta Selatan. Dirancang untuk latihan beban terkalibrasi, pengondisian metabolik, dan pemulihan kontras termal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="font-mono-tabular text-[11px] tracking-[0.1em] text-[#6B7380] uppercase">
              Operasional
            </span>
            <span className="font-mono-tabular text-xs text-[#F4F5F7] bg-[#12151C] border border-white/15 px-3 py-1">
              05:00 – 22:30 WIB · Senin–Minggu
            </span>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:justify-items-end">
          <div>
            <h2 className="font-mono-tabular text-[11px] tracking-[0.12em] text-[#6B7380] uppercase">
              Eksplorasi
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C5CBD4]">
              <li>
                <a
                  href="#filosofi"
                  className="hover:text-[#D4FF00] underline-offset-4 hover:underline transition-colors"
                >
                  Empat Pilar Latihan
                </a>
              </li>
              <li>
                <a
                  href="#zona"
                  className="hover:text-[#D4FF00] underline-offset-4 hover:underline transition-colors"
                >
                  Zona Performa
                </a>
              </li>
              <li>
                <a
                  href="#jadwal"
                  className="hover:text-[#D4FF00] underline-offset-4 hover:underline transition-colors"
                >
                  Jadwal Kelompok
                </a>
              </li>
              <li>
                <a
                  href="#keanggotaan"
                  className="hover:text-[#D4FF00] underline-offset-4 hover:underline transition-colors"
                >
                  Paket Keanggotaan
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono-tabular text-[11px] tracking-[0.12em] text-[#6B7380] uppercase">
              Klub &amp; Lokasi
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C5CBD4]">
              <li>
                <a
                  href="#pelatih"
                  className="hover:text-[#D4FF00] underline-offset-4 hover:underline transition-colors"
                >
                  Standar &amp; Hasil
                </a>
              </li>
              <li>
                <a
                  href="#daftar"
                  className="hover:text-[#D4FF00] underline-offset-4 hover:underline transition-colors"
                >
                  Jadwalkan Uji Coba
                </a>
              </li>
              <li className="text-[#8D95A2]">District 8, Lot 28 SCBD</li>
              <li className="text-[#8D95A2]">Jakarta Selatan 12190</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Fitted Monumental Wordmark Band */}
      <div className="overflow-hidden select-none">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <p
            ref={wordmarkRef}
            aria-hidden="true"
            className="font-display font-bold leading-[0.82] tracking-[-0.02em] text-[#1D2129] whitespace-nowrap m-0 p-0"
          >
            ARKA CLUB
          </p>
        </div>
      </div>

      {/* Quiet Bottom Legal & Back-to-Top Row */}
      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 flex flex-col gap-3 text-xs text-[#8D95A2] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © 2026 <span className="text-[#F4F5F7]">ARKA Performance Club</span>
          </span>

          <div className="flex items-center justify-between sm:justify-end gap-6">
            <span className="font-mono-tabular text-[11px] tracking-[0.08em] uppercase text-[#6B7380]">
              SCBD · Jakarta Selatan
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 font-mono-tabular text-[11px] tracking-[0.08em] uppercase text-[#F4F5F7] hover:border-[#D4FF00] hover:text-[#D4FF00] transition-colors"
            >
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
