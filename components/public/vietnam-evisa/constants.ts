import { VisaType, Purpose, Airport, Nationality } from './types';

export const visaTypes: VisaType[] = [
  { value: 'electronic-90', label: 'Electronic Visa - Stay up to 90 days single entry', price: 25 },
  { value: 'electronic-30', label: 'Electronic Visa - Stay up to 30 days single entry', price: 25 },
  { value: 'electronic-multiple', label: 'Electronic Visa - Multiple entry (90 days)', price: 50 }
];

export const purposes: Purpose[] = [
  { value: 'tourist', label: 'For tourist' },
  { value: 'business', label: 'For business' },
  { value: 'transit', label: 'For transit' }
];

export const airports: Airport[] = [
  { value: 'noi-bai', label: 'Noi Bai International Airport (Ha Noi)' },
  { value: 'tan-son-nhat', label: 'Tan Son Nhat International Airport (Ho Chi Minh)' },
  { value: 'cam-ranh', label: 'Cam Ranh International Airport' }
];

export const nationalities: Nationality[] = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'kr', label: 'South Korea' }
];
