export interface VisaData {
  id: number;
  eVisaCode: string;
  email: string;
  dateOfBirth: string;
}

export interface ProcessingOption {
  value: string;
  label: string;
  price: number;
  deliveryTime: string;
  recommended?: boolean;
}

export interface EntryPort {
  value: string;
  label: string;
}

export interface CountryCode {
  value: string;
  label: string;
}

export interface ExpediteFormData {
  numberOfVisas: number;
  entryPort: string;
  processingTime: string;
  visas: VisaData[];
  customerName: string;
  primaryEmail: string;
  confirmEmail: string;
  countryCode: string;
  phoneNumber: string;
  acceptTerms: boolean;
}
