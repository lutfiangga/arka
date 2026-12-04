import { useMemo, useState } from 'react';
import { Calendar, Check, Clock } from 'lucide-react';
import {
  DayOfWeek,
  Discipline,
  GymSession,
  INITIAL_SESSIONS,
} from '../data/gymData';
import { filterSessions, toggleSessionReservation } from '../utils/gymLogic';

const DISCIPLINES: Array<Discipline | 'Semua'> = [
  'Semua',
  'Strength',
  'Conditioning',
  'Recovery',
];

const DAYS: Array<DayOfWeek | 'Semua'> = [
  'Semua',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

export function ScheduleSection() {
  const [sessions, setSessions] = useState<GymSession[]>(INITIAL_SESSIONS);
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline | 'Semua'>('Semua');
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | 'Semua'>('Semua');
  const [bookedIds, setBookedIds] = useState<string[]>([]);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const visibleSessions = useMemo(
    () => filterSessions(sessions, selectedDiscipline, selectedDay),
    [sessions, selectedDiscipline, selectedDay]
  );

  const handleToggleBooking = (sessionId: string) => {
    const result = toggleSessionReservation(bookedIds, sessionId, sessions);
    if (result.error) {
      setFeedbackMsg(result.error);
      return;
    }
    setBookedIds(result.bookedIds);
    setSessions(result.sessions);
    const target = result.sessions.find((s) => s.id === sessionId);
    const isNowBooked = result.bookedIds.includes(sessionId);
    if (target) {
      setFeedbackMsg(
        isNowBooked
          ? `Tempat untuk "${target.title}" (${target.day}, ${target.time} WIB) berhasil diamankan.`
          : `Reservasi untuk "${target.title}" dibatalkan.`
      );
    }
  };

  const resetFilters = () => {
    setSelectedDiscipline('Semua');
    setSelectedDay('Semua');
  };

  return (
    <section
      id="jadwal"
      className="bg-[#0B0C10] border-b border-white/10 py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header & Live Booking Counter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4FF00] mb-3">
              Jadwal Kelompok Terarah
            </p>
            <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-[#F4F5F7] text-balance">
              Sesi Mingguan Berkapasitas Terbatas
            </h2>
          </div>

          <div className="flex items-center gap-6 border border-white/10 bg-[#111319] px-5 py-3.5 shrink-0">
            <div>
              <span className="block text-xs text-[#8D95A2]">Sesi Dipesan</span>
              <span
                data-testid="booked-count"
                className="font-display text-2xl font-bold text-[#D4FF00] font-mono-tabular"
              >
                {bookedIds.length} Sesi
              </span>
            </div>
            <div className="h-8 w-px bg-white/10" aria-hidden="true" />
            <div>
              <span className="block text-xs text-[#8D95A2]">Tersedia</span>
              <span className="font-display text-2xl font-bold text-[#F4F5F7] font-mono-tabular">
                {visibleSessions.length} Kelas
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/10">
          <div
            role="group"
            aria-label="Filter disiplin latihan"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#12151C] border border-white/10"
          >
            {DISCIPLINES.map((discipline) => {
              const active = selectedDiscipline === discipline;
              return (
                <button
                  key={discipline}
                  type="button"
                  onClick={() => setSelectedDiscipline(discipline)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#D4FF00] text-[#07080A]'
                      : 'text-[#949BA6] hover:text-[#F4F5F7]'
                  }`}
                >
                  {discipline}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filter hari latihan"
            className="flex flex-wrap items-center gap-1.5"
          >
            {DAYS.map((day) => {
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`px-3 py-2 text-xs font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#D4FF00] bg-[#181C12] text-[#D4FF00]'
                      : 'border-white/10 bg-[#0E1015] text-[#949BA6] hover:border-white/25 hover:text-[#F4F5F7]'
                  }`}
                >
                  {day === 'Semua' ? 'Semua Hari' : day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Feedback Banner */}
        {feedbackMsg && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 px-4 py-3 bg-[#131710] border border-[#D4FF00]/40 text-sm text-[#E8F5B5] flex items-center justify-between gap-4"
          >
            <span>{feedbackMsg}</span>
            <button
              type="button"
              onClick={() => setFeedbackMsg(null)}
              className="text-xs font-medium text-[#D4FF00] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Sessions List */}
        {visibleSessions.length === 0 ? (
          <div className="py-16 text-center border border-white/10 bg-[#0E1015] mt-8 px-6">
            <p className="font-display text-2xl text-[#F4F5F7] mb-2">
              Tidak ada sesi untuk kombinasi filter ini
            </p>
            <p className="text-sm text-[#949BA6] mb-6">
              Coba pilih hari lain atau tampilkan semua disiplin latihan.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 text-xs font-semibold bg-[#D4FF00] text-[#07080A] hover:bg-[#E2FF4D] transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="divide-y divide-white/10 border-b border-white/10 mt-2">
            {visibleSessions.map((session) => {
              const isBooked = bookedIds.includes(session.id);
              const isFull = session.booked >= session.capacity && !isBooked;
              const remaining = session.capacity - session.booked;

              return (
                <div
                  key={session.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center hover:bg-[#101218] px-3 -mx-3 transition-colors"
                >
                  <div className="md:col-span-3 flex items-center gap-4 font-mono-tabular">
                    <div>
                      <span className="block text-sm font-medium text-[#F4F5F7]">
                        {session.day}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-[#8D95A2] mt-0.5">
                        <Clock className="w-3.5 h-3.5 text-[#D4FF00]" aria-hidden="true" />
                        {session.time} WIB · {session.durationMin} mnt
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <div className="flex items-center gap-2 text-xs text-[#8D95A2] mb-1">
                      <span className="text-[#D4FF00] font-medium">{session.discipline}</span>
                      <span aria-hidden="true">·</span>
                      <span>{session.zone}</span>
                      <span aria-hidden="true">·</span>
                      <span>Intensitas {session.intensity}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F5F7]">
                      {session.title}
                    </h3>
                    <p className="text-xs text-[#949BA6] mt-0.5">
                      Pelatih: {session.coach}
                    </p>
                  </div>

                  <div className="md:col-span-2 font-mono-tabular">
                    <span className="block text-xs text-[#8D95A2]">Kapasitas</span>
                    <span
                      className={`text-sm font-medium ${
                        isFull ? 'text-[#F87171]' : 'text-[#F4F5F7]'
                      }`}
                    >
                      {session.booked}/{session.capacity} Terisi
                    </span>
                    <span className="block text-xs text-[#8D95A2]">
                      {isFull ? 'Penuh' : `Sisa ${remaining} slot`}
                    </span>
                  </div>

                  <div className="md:col-span-2 flex md:justify-end">
                    <button
                      type="button"
                      disabled={isFull}
                      onClick={() => handleToggleBooking(session.id)}
                      aria-label={`${isBooked ? 'Batalkan' : 'Pesan'} sesi ${session.title}`}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                        isBooked
                          ? 'bg-[#1A2011] border border-[#D4FF00] text-[#D4FF00] hover:bg-[#232B17]'
                          : isFull
                          ? 'bg-[#171A21] border border-white/10 text-[#8D95A2]'
                          : 'bg-[#F4F5F7] text-[#07080A] hover:bg-[#D4FF00]'
                      }`}
                    >
                      {isBooked ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Terdaftar</span>
                        </>
                      ) : isFull ? (
                        <span>Penuh</span>
                      ) : (
                        <>
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Pesan Sesi</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
