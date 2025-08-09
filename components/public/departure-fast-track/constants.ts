import { ServiceOption } from './types';

export const SERVICE_OPTIONS: ServiceOption[] = [
  { 
    value: 'vip-departure', 
    label: 'VIP Departure Service', 
    price: 40,
    description: 'Premium departure service with dedicated assistance'
  },
  { 
    value: 'fast-track-departure', 
    label: 'Fast Track Departure', 
    price: 20,
    description: 'Skip the regular queues for faster processing'
  },
  { 
    value: 'lounge-access', 
    label: 'Lounge Access', 
    price: 30,
    description: 'Access to premium departure lounge facilities'
  }
];

export const NATIONALITIES = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'kr', label: 'South Korea' },
  { value: 'cn', label: 'China' },
  { value: 'in', label: 'India' },
  { value: 'sg', label: 'Singapore' },
  { value: 'th', label: 'Thailand' },
  { value: 'my', label: 'Malaysia' },
  { value: 'id', label: 'Indonesia' },
  { value: 'ph', label: 'Philippines' }
];

export const AIRPORTS = [
  { value: 'sgn', label: 'Tan Son Nhat Airport (SGN) - Ho Chi Minh City' },
  { value: 'han', label: 'Noi Bai Airport (HAN) - Hanoi' },
  { value: 'dad', label: 'Da Nang Airport (DAD) - Da Nang' },
  { value: 'cam', label: 'Cam Ranh Airport (CXR) - Nha Trang' },
  { value: 'phu', label: 'Phu Quoc Airport (PQC) - Phu Quoc' }
];
