import { ProcessingOption, EntryPort, CountryCode } from './types';

export const processingOptions: ProcessingOption[] = [
  { value: 'urgent-3-days', label: 'Urgent 3 Working Days (Mon-Fri)', price: 40, deliveryTime: '3 working days' },
  { value: 'urgent-2-days', label: 'Urgent 2 Working Days (Mon-Fri)', price: 60, deliveryTime: '2 working days' },
  { value: 'urgent-1-day', label: 'Urgent 1 Working Day (Mon-Fri)', price: 80, deliveryTime: '1 working day' },
  { value: 'urgent-4-hours', label: 'Urgent 4 Working Hours (Mon-Fri)', price: 120, deliveryTime: '4 working hours' },
  { value: 'urgent-2-hours', label: 'Urgent 2 Working Hours (Mon-Fri, Within 120 Minutes)', price: 160, deliveryTime: '2 working hours', recommended: true },
  { value: 'urgent-1-hour', label: 'Urgent 1 Working Hour (Mon-Fri, Within 60 Minutes)', price: 200, deliveryTime: '1 working hour' }
];

export const entryPorts: EntryPort[] = [
  { value: 'noi-bai', label: 'Noi Bai Airport (Hanoi)' },
  { value: 'tan-son-nhat', label: 'Tan Son Nhat Airport (Ho Chi Minh)' },
  { value: 'da-nang', label: 'Da Nang Airport' },
  { value: 'cam-ranh', label: 'Cam Ranh Airport' }
];

export const countryCodes: CountryCode[] = [
  { value: '+1', label: 'US (+1)' },
  { value: '+44', label: 'UK (+44)' },
  { value: '+61', label: 'AU (+61)' },
  { value: '+49', label: 'DE (+49)' },
  { value: '+33', label: 'FR (+33)' },
  { value: '+81', label: 'JP (+81)' },
  { value: '+82', label: 'KR (+82)' },
  { value: '+55', label: 'BR (+55)' }
];
