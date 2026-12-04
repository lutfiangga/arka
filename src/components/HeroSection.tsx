import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_MEDIA, STUDIO_SPECS } from '../data/gymData';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

interface HeroSectionProps {
  onStartTrial: () => void;
}

export function HeroSection({ onStartTrial }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaRef.current,
        { scale: 1.0, y: 0 },
        {
          scale: 1.09,
          y: 48,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        contentRef.current,
        { y: 0, opacity: 1 },
        {
          y: -28,
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative pt-16 bg-[#07080A] overflow-hidden"
    >
      {/* Main Hero Canvas */}
      <div className="relative min-h-[68vh] lg:min-h-[75vh] flex items-end lg:items-center">
        {/* Background Media with Parallax Scrub */}
        <div
          ref={mediaRef}
          className="absolute inset-0 will-change-transform bg-[#0E1014]"
        >
          {!imageFailed ? (
            <img
              src={HERO_MEDIA.imagePath}
              alt={HERO_MEDIA.alt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#14171D] via-[#0B0C10] to-[#07080A] bg-architectural-grid" />
          )}
          {/* Measured Contrast Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#07080A] via-[#07080A]/80 to-[#07080A]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07080A] via-transparent to-[#07080A]/45"
          />
        </div>

        {/* Architectural Grid Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-architectural-grid pointer-events-none opacity-65"
        />

        {/* Foreground Typography */}
        <div
          ref={contentRef}
          className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-12 py-14 lg:py-20"
        >
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#A3ABB7] mb-5">
              <span>SCBD Jakarta Selatan</span>
              <span aria-hidden="true" className="text-[#D4FF00]">·</span>
              <span className="font-mono-tabular">05:00 – 22:30 WIB</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#D4FF00]">·</span>
              <span className="hidden sm:inline">Klub Performa &amp; Kekuatan</span>
            </div>

            <h1 className="font-display font-bold text-[#F4F5F7] text-[clamp(2.85rem,6vw,5.15rem)] leading-[0.96] tracking-[-0.015em] text-balance mb-6">
              Rekayasa Tubuh Untuk Performa Maksimal
            </h1>

            <p className="text-base sm:text-lg text-[#C5CBD4] leading-relaxed max-w-xl mb-9">
              Ruang latihan arsitektural seluas 2.400 m² yang menggabungkan angkat beban terkalibrasi, lintasan pengondisian metabolik, dan pemulihan kontras termal dalam satu ekosistem presisi.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartTrial}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-[#D4FF00] text-[#07080A] hover:bg-[#E2FF4D] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Mulai Uji Coba Gratis</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#filosofi"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#F4F5F7] hover:text-[#D4FF00] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Eksplorasi Sistem Latihan</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Full-Width Studio Specs Strip */}
      <div className="relative z-10 border-t border-b border-white/10 bg-[#0B0C10]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {STUDIO_SPECS.map((spec) => (
            <div key={spec.label} className="py-4 lg:py-5 px-4 lg:px-8 first:pl-0">
              <p className="text-xs text-[#8D95A2] mb-1">{spec.label}</p>
              <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[#F4F5F7] tracking-tight font-mono-tabular whitespace-nowrap">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
