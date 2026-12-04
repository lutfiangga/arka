import { FormEvent, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  BillingCycle,
  MEMBERSHIP_PLANS,
  PlanId,
} from '../data/gymData';
import {
  calculateMembershipPrice,
  formatIdr,
  TrialFormErrors,
  validateTrialForm,
} from '../utils/gymLogic';

interface MembershipAndBookingProps {
  selectedPlanId: PlanId;
  onSelectPlan: (planId: PlanId) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export function MembershipAndBooking({
  selectedPlanId,
  onSelectPlan,
  nameInputRef,
}: MembershipAndBookingProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Kekuatan & Komposisi Tubuh');
  const [errors, setErrors] = useState<TrialFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    email: string;
    phone: string;
    goal: string;
    planName: string;
    billingCycle: BillingCycle;
  } | null>(null);

  const handlePlanChoose = (planId: PlanId) => {
    onSelectPlan(planId);
    const target = document.getElementById('daftar');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateTrialForm({
      fullName,
      email,
      phone,
      goal,
      planId: selectedPlanId,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const chosenPlan = MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanId);
    setSubmittedRecord({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      goal,
      planName: chosenPlan?.name ?? 'Performance',
      billingCycle,
    });
  };

  const handleResetSubmission = () => {
    setSubmittedRecord(null);
    setFullName('');
    setEmail('');
    setPhone('');
  };

  return (
    <>
      {/* Membership Tiers Section */}
      <section
        id="keanggotaan"
        className="bg-[#0B0C10] border-b border-white/10 py-20 lg:py-28"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#D4FF00] mb-3">
                Struktur Keanggotaan
              </p>
              <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-[#F4F5F7] text-balance">
                Akses Transparan Tanpa Biaya Tersembunyi
              </h2>
            </div>

            {/* Interactive Billing Toggle */}
            <div
              role="group"
              aria-label="Siklus penagihan keanggotaan"
              className="inline-flex items-center p-1 bg-[#12151C] border border-white/10 self-start md:self-auto"
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-[#F4F5F7] text-[#07080A]'
                    : 'text-[#949BA6] hover:text-[#F4F5F7]'
                }`}
              >
                Bulanan
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  billingCycle === 'annual'
                    ? 'bg-[#D4FF00] text-[#07080A]'
                    : 'text-[#949BA6] hover:text-[#F4F5F7]'
                }`}
              >
                Tahunan · Hemat 20%
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {MEMBERSHIP_PLANS.map((plan) => {
              const pricing = calculateMembershipPrice(plan.monthlyPriceIdr, billingCycle);
              const isSelected = selectedPlanId === plan.id;

              return (
                <article
                  key={plan.id}
                  className={`p-8 flex flex-col justify-between border transition-colors ${
                    plan.featured
                      ? 'bg-[#11141B] border-[#D4FF00]/60'
                      : 'bg-[#0E1015] border-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="text-xs text-[#8D95A2]">{plan.accessScope}</span>
                      {plan.featured && (
                        <span className="text-xs font-semibold text-[#D4FF00]">
                          Paling Diminati
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-3xl font-bold text-[#F4F5F7] mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-[#949BA6] mb-8 min-h-[40px]">
                      {plan.tagline}
                    </p>

                    <div className="pb-8 mb-8 border-b border-white/10">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-4xl font-bold text-[#F4F5F7] font-mono-tabular">
                          {formatIdr(pricing.effectiveMonthlyIdr)}
                        </span>
                        <span className="text-xs text-[#8D95A2]">/ bulan</span>
                      </div>
                      <p className="text-xs text-[#8D95A2] mt-2 font-mono-tabular">
                        {billingCycle === 'annual'
                          ? `Ditagih ${formatIdr(pricing.billedTotalIdr)}/tahun (Hemat ${formatIdr(
                              pricing.annualSavingsIdr
                            )})`
                          : 'Fleksibel bulanan, dapat dihentikan kapan saja'}
                      </p>
                    </div>

                    <ul className="space-y-3.5 mb-8">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-[#D0D5DD]"
                        >
                          <Check
                            className="w-4 h-4 text-[#D4FF00] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlanChoose(plan.id)}
                    className={`w-full py-3.5 px-5 text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected || plan.featured
                        ? 'bg-[#D4FF00] text-[#07080A] hover:bg-[#E2FF4D]'
                        : 'bg-[#171B24] text-[#F4F5F7] border border-white/15 hover:border-[#D4FF00] hover:text-[#D4FF00]'
                    }`}
                  >
                    <span>
                      {isSelected ? `Paket ${plan.name} Dipilih` : `Pilih Paket ${plan.name}`}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Validated Trial & Onboarding Lead Form */}
      <section id="daftar" className="bg-[#07080A] border-b border-white/10 py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#D4FF00] mb-3">
                Sesi Uji Coba &amp; Evaluasi Awal
              </p>
              <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-[#F4F5F7] text-balance mb-5">
                Jadwalkan Kunjungan Studio Anda
              </h2>
              <p className="text-base text-[#B8C0CC] leading-relaxed mb-8">
                Dapatkan satu kali akses arena lengkap bersama sesi orientasi 45 menit dan pemetaan kekuatan awal bersama pelatih kami sebelum berkomitmen pada keanggotaan.
              </p>

              <div className="border-t border-white/10 pt-6 space-y-4 text-sm text-[#949BA6]">
                <div>
                  <span className="block text-xs text-[#8D95A2]">Lokasi Klub</span>
                  <span className="text-[#F4F5F7]">
                    District 8, Lot 28 SCBD · Jakarta Selatan 12190
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#8D95A2]">Jam Operasional</span>
                  <span className="text-[#F4F5F7] font-mono-tabular">
                    Senin – Minggu · 05:00 – 22:30 WIB
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#0E1015] border border-white/10 p-8 lg:p-10">
              {submittedRecord ? (
                <div data-testid="trial-confirmation" className="py-4">
                  <p className="text-xs font-semibold text-[#D4FF00] mb-2">
                    Permintaan Uji Coba Diterima
                  </p>
                  <h3 className="font-display text-3xl font-bold text-[#F4F5F7] mb-4">
                    Sampai Jumpa di Arena, {submittedRecord.fullName}
                  </h3>
                  <p className="text-sm text-[#C5CBD4] leading-relaxed mb-8">
                    Tim concierge ARKA akan menghubungi Anda melalui WhatsApp ({submittedRecord.phone}) dan email ({submittedRecord.email}) dalam 2 jam kerja untuk mengonfirmasi slot evaluasi paket{' '}
                    <strong className="text-[#F4F5F7]">{submittedRecord.planName}</strong>.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-white/10 py-5 mb-8 text-xs">
                    <div>
                      <span className="block text-[#8D95A2] mb-1">Paket Diminati</span>
                      <span className="text-sm font-semibold text-[#F4F5F7]">
                        {submittedRecord.planName} (
                        {submittedRecord.billingCycle === 'annual' ? 'Tahunan' : 'Bulanan'})
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#8D95A2] mb-1">Fokus Latihan</span>
                      <span className="text-sm font-semibold text-[#F4F5F7]">
                        {submittedRecord.goal}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#8D95A2] mb-1">Durasi Uji Coba</span>
                      <span className="text-sm font-semibold text-[#D4FF00]">
                        1 Hari + Orientasi 45 mnt
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetSubmission}
                    className="px-5 py-2.5 text-xs font-semibold border border-white/20 text-[#F4F5F7] hover:border-[#D4FF00] hover:text-[#D4FF00] transition-colors cursor-pointer"
                  >
                    Daftarkan Tamu Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="trial-fullname"
                        className="block text-xs font-medium text-[#D0D5DD] mb-2"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        ref={nameInputRef}
                        id="trial-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Contoh: Reza Mahendra"
                        aria-invalid={Boolean(errors.fullName)}
                        className="w-full px-4 py-3 text-sm bg-[#07080A] border border-white/15 text-[#F4F5F7] placeholder:text-[#5E6673] focus:border-[#D4FF00] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-[#F87171] mt-1.5" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="trial-email"
                        className="block text-xs font-medium text-[#D0D5DD] mb-2"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="trial-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@perusahaan.id"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-4 py-3 text-sm bg-[#07080A] border border-white/15 text-[#F4F5F7] placeholder:text-[#5E6673] focus:border-[#D4FF00] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#F87171] mt-1.5" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="trial-phone"
                        className="block text-xs font-medium text-[#D0D5DD] mb-2"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        id="trial-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+62 812 3456 7890"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full px-4 py-3 text-sm bg-[#07080A] border border-white/15 text-[#F4F5F7] placeholder:text-[#5E6673] focus:border-[#D4FF00] focus:outline-none font-mono-tabular"
                      />
                      {errors.phone && (
                        <p className="text-xs text-[#F87171] mt-1.5" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="trial-plan"
                        className="block text-xs font-medium text-[#D0D5DD] mb-2"
                      >
                        Paket Keanggotaan Pilihan
                      </label>
                      <select
                        id="trial-plan"
                        value={selectedPlanId}
                        onChange={(e) => onSelectPlan(e.target.value as PlanId)}
                        className="w-full px-4 py-3 text-sm bg-[#07080A] border border-white/15 text-[#F4F5F7] focus:border-[#D4FF00] focus:outline-none"
                      >
                        {MEMBERSHIP_PLANS.map((plan) => (
                          <option key={plan.id} value={plan.id}>
                            {plan.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-goal"
                      className="block text-xs font-medium text-[#D0D5DD] mb-2"
                    >
                      Target Utama Latihan
                    </label>
                    <select
                      id="trial-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#07080A] border border-white/15 text-[#F4F5F7] focus:border-[#D4FF00] focus:outline-none"
                    >
                      <option value="Kekuatan & Komposisi Tubuh">
                        Kekuatan &amp; Komposisi Tubuh
                      </option>
                      <option value="Kapasitas Aerobik & HYROX">
                        Kapasitas Aerobik &amp; HYROX
                      </option>
                      <option value="Pemulihan Cedera & Mobilitas">
                        Pemulihan Cedera &amp; Mobilitas
                      </option>
                      <option value="Terapi Kontras & Umur Panjang">
                        Terapi Kontras &amp; Umur Panjang
                      </option>
                    </select>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#8D95A2]">
                      Tanpa kewajiban kontrak. Jadwal orientasi disesuaikan preferensi Anda.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold bg-[#D4FF00] text-[#07080A] hover:bg-[#E2FF4D] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Kirim Permintaan Uji Coba</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
