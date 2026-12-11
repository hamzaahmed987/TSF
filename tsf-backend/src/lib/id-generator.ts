import crypto from 'crypto';

// Unambiguous uppercase alphanumeric set (matches /^[A-Z0-9]{4}$/, omits 0/O/1/I)
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function formatDateStamp(date = new Date()): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

function randomCode(length = 4): string {
  let result = '';
  for (let i = 0; i < length; i += 1) {
    result += ALPHABET[crypto.randomInt(0, ALPHABET.length)];
  }
  return result;
}

/** Matches frontend VALIDATION.donationIdPattern: /^TSF-\d{8}-[A-Z0-9]{4}$/ */
export function generateDonationId(date = new Date()): string {
  return `TSF-${formatDateStamp(date)}-${randomCode(4)}`;
}

/** Matches frontend VALIDATION.applicationIdPattern: /^TSF-APP-\d{8}-[A-Z0-9]{4}$/ */
export function generateApplicationId(date = new Date()): string {
  return `TSF-APP-${formatDateStamp(date)}-${randomCode(4)}`;
}

export function generateSponsorshipId(date = new Date()): string {
  return `TSF-SPN-${formatDateStamp(date)}-${randomCode(4)}`;
}

export function generateVolunteerId(date = new Date()): string {
  return `TSF-VOL-${formatDateStamp(date)}-${randomCode(4)}`;
}

export function generateContactId(date = new Date()): string {
  return `TSF-MSG-${formatDateStamp(date)}-${randomCode(4)}`;
}

export function generateConcernId(date = new Date()): string {
  return `TSF-CON-${formatDateStamp(date)}-${randomCode(4)}`;
}
