import { ServiceType, Priority, Airport, VisaStatus } from './types';

export const serviceTypes: ServiceType[] = [
  { value: 'standard', label: 'Standard Fast-Track', price: 45 },
  { value: 'vip', label: 'VIP Fast-Track', price: 85 }
];

export const priorities: Priority[] = [
  { value: 'normal', label: 'Normal Priority' },
  { value: 'urgent', label: 'Urgent Priority (+$20)' }
];

export const airports: Airport[] = [
  { value: 'noi-bai', label: 'Noi Bai International Airport' },
  { value: 'tan-son-nhat', label: 'Tan Son Nhat International Airport' },
  { value: 'da-nang', label: 'Da Nang International Airport' }
];

export const visaStatuses: VisaStatus[] = [
  { value: 'evisa', label: 'Visa (E-Visa, Visa exemption, Temporary residence card)' },
  { value: 'approval', label: 'Visa approval letter' },
  { value: 'other', label: 'Other visa type' }
];
