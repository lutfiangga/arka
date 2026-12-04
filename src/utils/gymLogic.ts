import type { BillingCycle, DayOfWeek, Discipline, GymSession, PlanId } from '../data/gymData.ts';

export interface TrialFormInput {
  fullName: string;
  email: string;
  phone: string;
  goal: string;
  planId: PlanId;
}

export interface TrialFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function filterSessions(
  sessions: GymSession[],
  discipline: Discipline | 'Semua',
  day: DayOfWeek | 'Semua'
): GymSession[] {
  return sessions.filter((session) => {
    const matchesDiscipline = discipline === 'Semua' || session.discipline === discipline;
    const matchesDay = day === 'Semua' || session.day === day;
    return matchesDiscipline && matchesDay;
  });
}

export function toggleSessionReservation(
  bookedIds: string[],
  sessionId: string,
  sessions: GymSession[]
): { bookedIds: string[]; sessions: GymSession[]; error?: string } {
  const target = sessions.find((item) => item.id === sessionId);
  if (!target) {
    return { bookedIds, sessions, error: 'Sesi tidak ditemukan.' };
  }

  const alreadyBooked = bookedIds.includes(sessionId);
  if (alreadyBooked) {
    return {
      bookedIds: bookedIds.filter((id) => id !== sessionId),
      sessions: sessions.map((item) =>
        item.id === sessionId ? { ...item, booked: Math.max(0, item.booked - 1) } : item
      ),
    };
  }

  if (target.booked >= target.capacity) {
    return {
      bookedIds,
      sessions,
      error: 'Kapasitas sesi ini sudah penuh.',
    };
  }

  return {
    bookedIds: [...bookedIds, sessionId],
    sessions: sessions.map((item) =>
      item.id === sessionId ? { ...item, booked: item.booked + 1 } : item
    ),
  };
}

export function calculateMembershipPrice(
  monthlyPriceIdr: number,
  billingCycle: BillingCycle
): {
  effectiveMonthlyIdr: number;
  billedTotalIdr: number;
  annualSavingsIdr: number;
} {
  if (billingCycle === 'monthly') {
    return {
      effectiveMonthlyIdr: monthlyPriceIdr,
      billedTotalIdr: monthlyPriceIdr,
      annualSavingsIdr: 0,
    };
  }

  const discountedMonthly = Math.round(monthlyPriceIdr * 0.8);
  const billedTotalIdr = discountedMonthly * 12;
  const annualSavingsIdr = monthlyPriceIdr * 12 - billedTotalIdr;

  return {
    effectiveMonthlyIdr: discountedMonthly,
    billedTotalIdr,
    annualSavingsIdr,
  };
}

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function validateTrialForm(input: TrialFormInput): {
  valid: boolean;
  errors: TrialFormErrors;
} {
  const errors: TrialFormErrors = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();
  const digitsOnlyPhone = input.phone.replace(/[^\d+]/g, '');

  if (trimmedName.length < 2) {
    errors.fullName = 'Masukkan nama lengkap minimal 2 karakter.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Masukkan alamat email yang valid.';
  }

  const cleanDigits = digitsOnlyPhone.replace(/\+/g, '');
  if (cleanDigits.length < 9 || cleanDigits.length > 15) {
    errors.phone = 'Masukkan nomor WhatsApp aktif (9–15 digit).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
