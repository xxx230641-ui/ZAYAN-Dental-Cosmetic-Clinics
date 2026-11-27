import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingUrl,
  formatWhatsAppBookingText,
  isFridayDayKey,
  isKnownAppRoute,
  isValidPhoneNumber,
  normalizePhoneNumber,
  validateBookingInput,
} from './booking';

test('normalizePhoneNumber strips formatting characters', () => {
  assert.equal(normalizePhoneNumber('+966 55-441 (8872)'), '+966554418872');
});

test('isValidPhoneNumber validates realistic phone numbers and rejects short values', () => {
  assert.equal(isValidPhoneNumber('+966 55 441 8872'), true);
  assert.equal(isValidPhoneNumber('0554418872'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('abc-12345'), false);
});

test('validateBookingInput catches missing and past-date inputs in Arabic and English', () => {
  const emptyResult = validateBookingInput(
    {
      patientName: '',
      phone: '123',
      preferredDate: '',
      service: '',
      message: '',
    },
    'ar',
    '2026-11-26',
  );
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.patientName);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.preferredDate);
  assert.ok(emptyResult.errors.service);

  const pastDateResult = validateBookingInput(
    {
      patientName: 'Sarah Al-Mansour',
      phone: '0554418872',
      preferredDate: '2026-11-25',
      service: 'Orthodontics',
      message: '',
    },
    'en',
    '2026-11-26',
  );
  assert.equal(pastDateResult.valid, false);
  assert.equal(pastDateResult.errors.preferredDate, 'Please choose today or an upcoming date.');
});

test('validateBookingInput accepts valid booking request', () => {
  const validResult = validateBookingInput(
    {
      patientName: 'سارة المنصور',
      phone: '+966 55 441 8872',
      preferredDate: '2026-11-28',
      service: 'تقويم الأسنان',
      message: 'الفترة المسائية',
    },
    'ar',
    '2026-11-26',
  );
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildWhatsAppBookingUrl generates encoded link to clinic WhatsApp number', () => {
  const input = {
    patientName: 'Noura',
    phone: '+966 55 441 8872',
    preferredDate: '2026-12-01',
    service: 'Dental Veneers',
    message: 'Afternoon consultation',
  };
  const text = formatWhatsAppBookingText(input, 'en');
  assert.match(text, /Patient Name: Noura/);
  assert.match(text, /Please confirm availability/);

  const url = buildWhatsAppBookingUrl(input, 'en');
  assert.ok(url.startsWith('https://wa.me/966554418872?text='));
  assert.ok(url.includes(encodeURIComponent('Dental Veneers')));
});

test('working hours and route helpers distinguish Friday and unknown routes', () => {
  assert.equal(isFridayDayKey('friday'), true);
  assert.equal(isFridayDayKey('saturday'), false);
  assert.equal(isKnownAppRoute('/'), true);
  assert.equal(isKnownAppRoute('/index.html'), true);
  assert.equal(isKnownAppRoute('/unknown-page'), false);
});
