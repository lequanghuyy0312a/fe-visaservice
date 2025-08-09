export interface TravelerData {
  id: number;
  fullName: string;
  passportFile?: File;
  visaFile?: File;
}

export interface BookingData {
  serviceType: string;
  priority: string;
  meetLocation: string;
  flightNumber: string;
  date: string;
  time: string;
  travelers: number;
  visaStatus: string;
  contactName: string;
  email: string;
  confirmEmail: string;
  phone: string;
  specialRequest: string;
  travelersData: TravelerData[];
}

export interface ServiceType {
  value: string;
  label: string;
  price: number;
}

export interface Priority {
  value: string;
  label: string;
}

export interface Airport {
  value: string;
  label: string;
}

export interface VisaStatus {
  value: string;
  label: string;
}
