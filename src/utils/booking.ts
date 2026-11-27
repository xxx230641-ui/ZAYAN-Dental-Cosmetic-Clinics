export type Language = 'ar' | 'en';

export interface BookingInput {
  patientName: string;
  phone: string;
  preferredDate: string;
  service: string;
  message: string;
}

export type BookingField = keyof BookingInput;

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<BookingField, string>>;
}

export const CLINIC_WHATSAPP_NUMBER = '966554418872';
export const CLINIC_DISPLAY_PHONE = '+966 55 441 8872';
export const CLINIC_GOOGLE_MAPS_URL = 'https://maps.google.com/?cid=410547849324685095';

export function normalizePhoneNumber(phone: string): string {
  return phone.replace(/[\s\-().]/g, '').trim();
}

export function isValidPhoneNumber(phone: string): boolean {
  const normalized = normalizePhoneNumber(phone);
  const digitsOnly = normalized.replace(/^\+/, '');
  return /^\d{8,15}$/.test(digitsOnly);
}

export function validateBookingInput(
  input: BookingInput,
  lang: Language,
  todayIsoDate: string = new Date().toISOString().split('T')[0],
): BookingValidationResult {
  const errors: Partial<Record<BookingField, string>> = {};
  const trimmedName = input.patientName.trim();
  const trimmedService = input.service.trim();
  const trimmedDate = input.preferredDate.trim();

  if (trimmedName.length < 2) {
    errors.patientName =
      lang === 'ar'
        ? 'يرجى إدخال اسم المريض الكامل.'
        : 'Please enter the patient’s full name.';
  }

  if (!isValidPhoneNumber(input.phone)) {
    errors.phone =
      lang === 'ar'
        ? 'يرجى إدخال رقم هاتف صحيح (٨ أرقام على الأقل).'
        : 'Please enter a valid phone number (at least 8 digits).';
  }

  if (!trimmedDate) {
    errors.preferredDate =
      lang === 'ar'
        ? 'يرجى اختيار التاريخ المفضل للموعد.'
        : 'Please select a preferred appointment date.';
  } else if (trimmedDate < todayIsoDate) {
    errors.preferredDate =
      lang === 'ar'
        ? 'يرجى اختيار تاريخ اليوم أو تاريخ قادم.'
        : 'Please choose today or an upcoming date.';
  }

  if (!trimmedService) {
    errors.service =
      lang === 'ar'
        ? 'يرجى اختيار الخدمة المطلوبة.'
        : 'Please select a requested service.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatWhatsAppBookingText(input: BookingInput, lang: Language): string {
  const cleanName = input.patientName.trim();
  const cleanPhone = normalizePhoneNumber(input.phone);
  const cleanDate = input.preferredDate.trim();
  const cleanService = input.service.trim();
  const cleanMessage = input.message.trim();

  if (lang === 'ar') {
    const lines = [
      'السلام عليكم، أرغب بطلب حجز موعد في عيادات زيان لطب وتقويم الأسنان:',
      `الاسم: ${cleanName}`,
      `رقم الجوال: ${cleanPhone}`,
      `التاريخ المفضل: ${cleanDate}`,
      `الخدمة المطلوبة: ${cleanService}`,
    ];
    if (cleanMessage) {
      lines.push(`ملاحظات: ${cleanMessage}`);
    }
    lines.push('يرجى التواصل لتأكيد الموعد حسب التوفر.');
    return lines.join('\n');
  }

  const lines = [
    'Hello ZAYAN Dental Cosmetic Clinics, I would like to request an appointment:',
    `Patient Name: ${cleanName}`,
    `Phone Number: ${cleanPhone}`,
    `Preferred Date: ${cleanDate}`,
    `Requested Service: ${cleanService}`,
  ];
  if (cleanMessage) {
    lines.push(`Notes: ${cleanMessage}`);
  }
  lines.push('Please confirm availability with me.');
  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(input: BookingInput, lang: Language): string {
  const message = formatWhatsAppBookingText(input, lang);
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function isFridayDayKey(dayKey: string): boolean {
  return dayKey.toLowerCase() === 'friday';
}

export function isKnownAppRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
}
