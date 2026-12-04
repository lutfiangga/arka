import { useEffect, useRef, useState } from 'react';
import { TRAINING_ZONES } from '../data/gymData';
import { gsap, prefersReducedMotion } from '../lib/gsapSetup';

export function TrainingZones() {
  const sectionRef = useRef<HTMLElement>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.zone-card');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0.85 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: (index % 2) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="zona"
      ref={sectionRef}
      className="bg-[#07080A] border-b border-white/10 py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4FF00] mb-3">
              Arsitektur Fasilitas
            </p>
            <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-[#F4F5F7] text-balance">
              Empat Zona Performa Spesifik
            </h2>
          </div>
          <p className="text-sm text-[#949BA6] max-w-md">
            Setiap lantai dirancang dengan akustik teredam, sirkulasi udara terfilter, dan peralatan standar kompetisi tanpa penumpukan alat.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TRAINING_ZONES.map((zone) => {
            const hasImage = Boolean(zone.imagePath) && !failedImages[zone.id];

            return (
              <article
                key={zone.id}
                className={`zone-card ${zone.spanClass} bg-[#0E1015] border border-white/10 flex flex-col justify-between overflow-hidden`}
              >
                {hasImage ? (
                  <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden bg-[#13161D]">
                    <img
                      src={zone.imagePath!}
                      alt={zone.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [zone.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0E1015] via-transparent to-transparent opacity-80"
                    />
                  </div>
                ) : (
                  /* Bespoke Architectural Diagnostic Vector Visual for Biomechanics Lab */
                  <div className="relative h-64 sm:h-72 lg:h-80 bg-[#0B0D12] border-b border-white/10 p-6 sm:p-8 flex flex-col justify-between bg-architectural-grid overflow-hidden">
                    <div className="flex items-center justify-between text-xs font-mono-tabular text-[#8D95A2]">
                      <span>Protokol Evaluasi Kuartalan</span>
                      <span className="text-[#D4FF00]">Dual Force-Plate 1000 Hz</span>
                    </div>

                    <div className="my-auto py-4">
                      <svg
                        viewBox="0 0 640 140"
                        className="w-full h-28"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="115"
                          x2="640"
                          y2="115"
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="1"
                        />
                        <line
                          x1="0"
                          y1="65"
                          x2="640"
                          y2="65"
                          stroke="rgba(255,255,255,0.06)"
                          strokeDasharray="4 6"
                          strokeWidth="1"
                        />
                        <path
                          d="M 10 115 C 85 115, 110 24, 175 24 C 240 24, 270 92, 335 78 C 400 64, 445 18, 515 28 C 565 35, 595 115, 630 115"
                          fill="none"
                          stroke="#D4FF00"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M 10 115 C 95 115, 125 48, 190 48 C 255 48, 285 102, 350 90 C 415 78, 460 40, 525 46 C 575 50, 600 115, 630 115"
                          fill="none"
                          stroke="rgba(244,245,247,0.35)"
                          strokeWidth="1.5"
                        />
                        <circle cx="175" cy="24" r="4" fill="#D4FF00" />
                        <circle cx="515" cy="28" r="4" fill="#D4FF00" />
                      </svg>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-3 border-t border-white/10 text-xs font-mono-tabular">
                      <div>
                        <span className="block text-[#8D95A2]">Peak Force</span>
                        <span className="text-sm font-semibold text-[#F4F5F7]">3.420 N</span>
                      </div>
                      <div>
                        <span className="block text-[#8D95A2]">Asimetri L/R</span>
                        <span className="text-sm font-semibold text-[#D4FF00]">1.4%</span>
                      </div>
                      <div>
                        <span className="block text-[#8D95A2]">VO2 Max</span>
                        <span className="text-sm font-semibold text-[#F4F5F7]">58.4 mL/kg</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 text-xs text-[#8D95A2] mb-3 font-mono-tabular">
                      <span className="text-[#D4FF00]">{zone.index}.</span>
                      <span aria-hidden="true">·</span>
                      <span>{zone.category}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7] mb-3">
                      {zone.name}
                    </h3>

                    <p className="text-sm text-[#B8C0CC] leading-relaxed mb-6">
                      {zone.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 text-xs text-[#8D95A2]">
                    {zone.specs}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
