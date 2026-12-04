import { useState } from 'react';
import {
  ATHLETE_TESTIMONIALS,
  LAB_HARDWARE_MEDIA,
  PROOF_METRICS,
} from '../data/gymData';

export function LeadershipProof() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="pelatih"
      className="bg-[#07080A] border-b border-white/10 py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Precision Hardware Column (Zero People) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[420px] bg-[#0E1015] border border-white/10 overflow-hidden">
              {!imageFailed ? (
                <img
                  src={LAB_HARDWARE_MEDIA.imagePath}
                  alt={LAB_HARDWARE_MEDIA.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-sm text-[#8D95A2] bg-architectural-grid">
                  Laboratorium Diagnostik &amp; Standar Kepelatihan ARKA
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#07080A] via-[#07080A]/80 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                <p className="text-xs text-[#D4FF00] font-medium mb-1">
                  Tim Kepelatihan &amp; Standar Kalibrasi
                </p>
                <p className="font-display text-3xl font-bold text-[#F4F5F7]">
                  Metodologi CSCS &amp; Force-Plate
                </p>
                <p className="text-xs text-[#C5CBD4] mt-1">
                  Dipimpin Direktur Performa Raka Pratama bersama 8 Pelatih Kekuatan Tersertifikasi
                </p>
              </div>
            </div>
          </div>

          {/* Quantified Proof & Testimonials Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs font-medium text-[#D4FF00] mb-3">
                Hasil Terverifikasi
              </p>
              <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-[#F4F5F7] text-balance mb-5">
                Kepelatihan Berbasis Data, Bukan Sekadar Keringat
              </h2>
              <p className="text-base text-[#B8C0CC] leading-relaxed max-w-2xl">
                Setiap anggota memulai dari pemetaan kekuatan dan mobilitas dasar. Kemajuan dinilai setiap kuartal menggunakan metrik objektif agar hasil latihan terasa di arena maupun aktivitas harian.
              </p>
            </div>

            {/* 3 Quantitative Proof Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-b border-white/10 py-8">
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-4xl font-bold text-[#D4FF00] font-mono-tabular mb-1.5">
                    {metric.value}
                  </p>
                  <p className="text-sm font-semibold text-[#F4F5F7] mb-1">
                    {metric.label}
                  </p>
                  <p className="text-xs text-[#8D95A2] leading-relaxed">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>

            {/* Attributable Testimonials */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ATHLETE_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.name}
                  className="bg-[#0E1015] border border-white/10 p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <p className="text-xs font-medium text-[#D4FF00] mb-3">
                      {item.outcome}
                    </p>
                    <p className="text-sm text-[#D0D5DD] leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-white/10">
                    <p className="text-sm font-semibold text-[#F4F5F7]">{item.name}</p>
                    <p className="text-xs text-[#8D95A2]">
                      {item.role} · {item.organization}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
