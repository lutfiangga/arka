import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_SESSIONS } from '../data/gymData.ts';
import {
  calculateMembershipPrice,
  filterSessions,
  toggleSessionReservation,
  validateTrialForm,
} from './gymLogic.ts';

test('filterSessions filters by discipline and day accurately', () => {
  const strengthOnly = filterSessions(INITIAL_SESSIONS, 'Strength', 'Semua');
  assert.equal(strengthOnly.length, 3);
  assert.ok(strengthOnly.every((s) => s.discipline === 'Strength'));

  const mondayConditioning = filterSessions(INITIAL_SESSIONS, 'Conditioning', 'Senin');
  assert.equal(mondayConditioning.length, 1);
  assert.equal(mondayConditioning[0].id, 'mon-cnd-1830');
});

test('toggleSessionReservation books available session, prevents overbooking, and cancels cleanly', () => {
  const firstPass = toggleSessionReservation([], 'mon-str-0630', INITIAL_SESSIONS);
  assert.deepEqual(firstPass.bookedIds, ['mon-str-0630']);
  assert.equal(firstPass.sessions.find((s) => s.id === 'mon-str-0630')?.booked, 12);

  const cancelPass = toggleSessionReservation(
    firstPass.bookedIds,
    'mon-str-0630',
    firstPass.sessions
  );
  assert.deepEqual(cancelPass.bookedIds, []);
  assert.equal(cancelPass.sessions.find((s) => s.id === 'mon-str-0630')?.booked, 11);

  const fullAttempt = toggleSessionReservation([], 'wed-str-1900', INITIAL_SESSIONS);
  assert.equal(fullAttempt.bookedIds.length, 0);
  assert.ok(fullAttempt.error);
});

test('calculateMembershipPrice computes 20% annual savings accurately', () => {
  const monthly = calculateMembershipPrice(3400000, 'monthly');
  assert.equal(monthly.effectiveMonthlyIdr, 3400000);
  assert.equal(monthly.annualSavingsIdr, 0);

  const annual = calculateMembershipPrice(3400000, 'annual');
  assert.equal(annual.effectiveMonthlyIdr, 2720000);
  assert.equal(annual.billedTotalIdr, 32640000);
  assert.equal(annual.annualSavingsIdr, 8160000);
});

test('validateTrialForm rejects empty/invalid inputs and accepts valid data', () => {
  const invalid = validateTrialForm({
    fullName: 'A',
    email: 'bukan-email',
    phone: '123',
    goal: 'Kekuatan',
    planId: 'performance',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);

  const valid = validateTrialForm({
    fullName: 'Budi Santoso',
    email: 'budi@studio.id',
    phone: '+62 812 3456 7890',
    goal: 'Kekuatan & Komposisi Tubuh',
    planId: 'performance',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
