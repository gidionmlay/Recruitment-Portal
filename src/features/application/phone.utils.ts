/**
 * Tanzanian and regional telephone validation and normalization utility.
 * Supports all Tanzanian mobile and fixed-line prefixes without restricting
 * applicants to a specific mobile operator.
 */

const FORMATTING_CHARS = /[\s\-().]/g;

export function stripPhoneFormatting(raw: string): string {
  return raw.trim().replace(FORMATTING_CHARS, '');
}

/**
 * Normalizes valid Tanzanian local or international phone numbers into E.164 (`+255XXXXXXXXX`),
 * while preserving valid international E.164 numbers (`+[country][digits]`) if provided.
 */
export function normalizePhoneNumber(raw: string): string {
  const cleaned = stripPhoneFormatting(raw);

  // Local Tanzanian format: 07XXXXXXXX, 06XXXXXXXX, or 02XXXXXXXX (10 digits starting with 0)
  if (/^0[267]\d{8}$/.test(cleaned)) {
    return `+255${cleaned.slice(1)}`;
  }

  // Missing leading plus with 255 country code: 2557XXXXXXXX
  if (/^255[267]\d{8}$/.test(cleaned)) {
    return `+${cleaned}`;
  }

  // Already E.164 Tanzanian: +2557XXXXXXXX
  if (/^\+255[267]\d{8}$/.test(cleaned)) {
    return cleaned;
  }

  // Other valid international E.164 (e.g. regional East African student roaming SIM)
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) {
    return cleaned;
  }

  return raw.trim();
}

export function isValidApplicantPhone(raw: string): boolean {
  const cleaned = stripPhoneFormatting(raw);
  if (!cleaned) return false;

  // Tanzanian formats (0[267]xxxxxxxx, 255[267]xxxxxxxx, +255[267]xxxxxxxx)
  if (/^(?:0|\+?255)[267]\d{8}$/.test(cleaned)) {
    return true;
  }

  // Explicit international format starting with + (excluding malformed +255 lengths)
  if (cleaned.startsWith('+255')) {
    return false;
  }

  return /^\+[1-9]\d{8,14}$/.test(cleaned);
}

