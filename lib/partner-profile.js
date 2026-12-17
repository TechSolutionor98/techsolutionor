import { COUNTRY_DIAL_CODES, validatePhoneNumber } from './country-phone';

export function isWorkEmail(email) {
  return typeof email === 'string' && email.length <= 254
    && /^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(email);
}

export function partnerCountry(name) {
  return COUNTRY_DIAL_CODES.find((country) => country.name === name);
}

// Preserve national numbers that happen to start with the same digits as the dial code.
export function nationalPhone(value, country) {
  const compact = value.trim().replace(/[\s()-]/g, '').replace(/^00/, '+');
  if (!country) return compact;
  if (compact.startsWith('+')) {
    return compact.startsWith(country.code) ? compact.slice(country.code.length) : compact;
  }
  const prefix = country.code.slice(1);
  if (compact.length > country.maxDigits && compact.startsWith(prefix)) return compact.slice(prefix.length);
  return compact;
}

export function validatePartnerPhone(value, countryName) {
  const country = partnerCountry(countryName);
  if (!country) return { valid: false, error: 'Select your country first.' };
  const number = nationalPhone(value, country);
  if (number.startsWith('+')) return { valid: false, error: 'Use the dialing code for your selected country.' };
  if (!/^\d+$/.test(number)) return { valid: false, error: 'Enter your phone number using digits only.' };
  return validatePhoneNumber(country.code + number, countryName);
}
