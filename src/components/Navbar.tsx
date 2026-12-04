import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

interface NavbarProps {
  onSelectTrial: () => void;
}

const NAV_LINKS = [
  { href: '#filosofi', label: 'Filosofi' },
  { href: '#zona', label: 'Zona' },
  { href: '#jadwal', label: 'Jadwal' },
  { href: '#pelatih', label: 'Pelatih' },
  { href: '#keanggotaan', label: 'Paket' },
];

export function Navbar({ onSelectTrial }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !progressBarRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleMobileCta = () => {
    setMobileMenuOpen(false);
    onSelectTrial();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#07080A]/88 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-[0.06em] text-[#F4F5F7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          ARKA
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#949BA6]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#F4F5F7] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#D4FF00] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSelectTrial}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide bg-[#D4FF00] text-[#07080A] hover:bg-[#E2FF4D] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Uji Coba Gratis
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4F5F7] border border-white/15 hover:border-white/30 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ScrollTrigger scroll progress hairline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="h-[2px] w-full bg-[#D4FF00] origin-left scale-x-0"
      />

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0C10] border-b border-white/10 px-6 py-5">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-base font-medium text-[#D0D5DD] hover:text-[#D4FF00] border-b border-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileCta}
              className="mt-2 w-full py-3 px-4 text-sm font-semibold bg-[#D4FF00] text-[#07080A] hover:bg-[#E2FF4D] transition-colors cursor-pointer"
            >
              Uji Coba Gratis
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
