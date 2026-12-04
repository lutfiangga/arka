import { useEffect, useRef, useState } from 'react';
import { TRAINING_PILLARS } from '../data/gymData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/gsapSetup';

export function KineticPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<SVGGElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=145%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const progress = self.progress;
          const idx = Math.min(
            TRAINING_PILLARS.length - 1,
            Math.floor(progress * TRAINING_PILLARS.length)
          );
          setActiveIndex(idx);

          if (ringRef.current) {
            gsap.set(ringRef.current, {
              rotation: progress * 180,
              transformOrigin: '50% 50%',
            });
          }

          if (progressLineRef.current) {
            gsap.set(progressLineRef.current, {
              scaleY: Math.max(0.08, progress),
            });
          }
        },
      });

      triggerRef.current = st;

      return () => {
        triggerRef.current = null;
        st.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleSelectPillar = (index: number) => {
    setActiveIndex(index);
    const st = triggerRef.current;
    if (st) {
      const targetProgress = (index + 0.15) / TRAINING_PILLARS.length;
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  const activePillar = TRAINING_PILLARS[activeIndex];

  return (
    <section
      id="filosofi"
      ref={sectionRef}
      className="relative bg-[#07080A] border-b border-white/10 min-h-[auto] md:min-h-screen flex items-center"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4FF00] mb-3">
              Metodologi Terintegrasi
            </p>
            <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-[#F4F5F7] text-balance">
              Empat Pilar Arsitektur Tubuh
            </h2>
          </div>
          <p className="text-sm text-[#949BA6] max-w-sm">
            Gulir halaman atau pilih pilar di bawah untuk meninjau bagaimana beban, metabolisme, mobilitas, dan pemulihan bekerja berurutan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Pillar Selector + Vertical Progress Track */}
          <div className="lg:col-span-5 relative flex gap-5">
            {/* Vertical Scrub Indicator (desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block w-[2px] bg-white/10 relative shrink-0"
            >
              <div
                ref={progressLineRef}
                className="w-full h-full bg-[#D4FF00] origin-top"
                style={{ transform: `scaleY(${(activeIndex + 1) / TRAINING_PILLARS.length})` }}
              />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
              {TRAINING_PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.index}
                    type="button"
                    onClick={() => handleSelectPillar(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full text-left py-5 px-4 transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                      isActive
                        ? 'bg-[#12151B] text-[#F4F5F7]'
                        : 'bg-transparent text-[#8D95A2] hover:bg-[#0D0F14] hover:text-[#D0D5DD]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono-tabular text-xs font-medium shrink-0 ${
                          isActive ? 'text-[#D4FF00]' : 'text-[#5E6673]'
                        }`}
                      >
                        {pillar.index}.
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-2xl font-semibold tracking-tight truncate">
                          {pillar.title}
                        </div>
                        <div className="text-xs text-[#8D95A2] mt-0.5 truncate">
                          {pillar.subtitle}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`font-mono-tabular text-xs shrink-0 ${
                        isActive ? 'text-[#D4FF00]' : 'text-[#5E6673]'
                      }`}
                    >
                      {pillar.metricValue}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Kinetic Calibration Panel + Geometric SVG Instrument */}
          <div className="lg:col-span-7 bg-[#0E1015] border border-white/10 p-8 lg:p-12 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
              <div className="sm:col-span-7">
                <div className="flex items-center gap-3 text-xs text-[#949BA6] mb-4 font-mono-tabular">
                  <span className="text-[#D4FF00]">Pilar {activePillar.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{activePillar.subtitle}</span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F5F7] mb-4 text-balance">
                  {activePillar.title}
                </h3>

                <p className="text-base text-[#C5CBD4] leading-relaxed mb-8">
                  {activePillar.description}
                </p>
              </div>

              {/* Architectural SVG Kinetic Reticle */}
              <div className="sm:col-span-5 flex items-center justify-center">
                <svg
                  viewBox="0 0 220 220"
                  className="w-44 h-44 sm:w-52 sm:h-52"
                  aria-hidden="true"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="96"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="72"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <g ref={ringRef}>
                    <circle
                      cx="110"
                      cy="110"
                      r="84"
                      fill="none"
                      stroke="#D4FF00"
                      strokeWidth="2"
                      strokeDasharray="72 456"
                      strokeLinecap="butt"
                    />
                    <line
                      x1="110"
                      y1="8"
                      x2="110"
                      y2="24"
                      stroke="#D4FF00"
                      strokeWidth="2"
                    />
                    <line
                      x1="110"
                      y1="196"
                      x2="110"
                      y2="212"
                      stroke="rgba(255,255,255,0.35)"
                      strokeWidth="1"
                    />
                  </g>
                  <text
                    x="110"
                    y="104"
                    textAnchor="middle"
                    fill="#8D95A2"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    STANDAR ARKA
                  </text>
                  <text
                    x="110"
                    y="128"
                    textAnchor="middle"
                    fill="#F4F5F7"
                    fontSize="24"
                    fontWeight="700"
                    fontFamily="Barlow Condensed, sans-serif"
                  >
                    {activePillar.index} / 04
                  </text>
                </svg>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-[#8D95A2] mb-1">{activePillar.metricLabel}</p>
                <p className="font-display text-3xl font-bold text-[#D4FF00] font-mono-tabular">
                  {activePillar.metricValue}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#8D95A2] mb-1">Protokol Pengukuran</p>
                <p className="text-sm font-medium text-[#E4E7EC]">
                  {activePillar.protocol}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
