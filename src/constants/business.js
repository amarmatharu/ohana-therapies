// Authoritative business facts for Ohana Therapies.
// Prefer importing from here instead of hardcoding service area / phone / hours.

export const BUSINESS_NAME = 'Ohana Therapies';
export const BUSINESS_PHONE_DISPLAY = '(484) 985-0189';
export const BUSINESS_PHONE_TEL = '4849850189';
export const BUSINESS_PHONE_E164 = '+1-484-985-0189';
export const BUSINESS_EMAIL = 'info@ohanatherapies.com';
export const BUSINESS_URL = 'https://www.ohanatherapies.com';

/** Cities we actually serve. Do not add others without owner confirmation. */
export const SERVICE_CITIES = ['San Jose', 'Santa Clara', 'Fremont', 'Milpitas'];

export const SERVICE_AREA_SHORT = 'San Jose, Santa Clara, Fremont & Milpitas';
export const SERVICE_AREA_AND = 'San Jose, Santa Clara, Fremont and Milpitas';
export const SERVICE_AREA_DOT = 'San Jose · Santa Clara · Fremont · Milpitas';

/** Plans currently listed on the site. Do not invent additional carriers. */
export const INSURANCE_PLANS = [
  'Santa Clara Family Health Plan',
  'Cigna',
  'Anthem',
];

export const INSURANCE_PLANS_SHORT = 'Santa Clara Family Health Plan, Cigna & Anthem';

/** Match visible site hours (Mon–Fri 8 AM–6 PM). */
export const BUSINESS_HOURS = {
  daysLabel: 'Monday to Friday',
  opensDisplay: '8:00 AM',
  closesDisplay: '6:00 PM',
  opens: '08:00',
  closes: '18:00',
  weekendLabel: 'Saturday & Sunday',
  weekendStatus: 'Closed',
  footerLabel: 'Mon-Fri: 8:00 AM - 6:00 PM',
};

export const areaServedSchema = SERVICE_CITIES.map((name) => ({
  '@type': 'City',
  name,
  containedInPlace: {
    '@type': 'State',
    name: 'California',
  },
}));
