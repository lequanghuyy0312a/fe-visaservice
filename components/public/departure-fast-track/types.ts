export interface TravelerData {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationality: string;
  passportNumber: string;
  flightNumber: string;
  departureTime: string;
}

export interface ServiceOption {
  value: string;
  label: string;
  price: number;
  description?: string;
}

export interface DepartureFastTrackData {
  numberOfTravelers: number;
  serviceType: string;
  travelers: TravelerData[];
  contactEmail: string;
  contactPhone: string;
  specialRequests?: string;
}
