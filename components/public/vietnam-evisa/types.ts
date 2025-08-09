export interface PersonData {
  id: number;
  photo?: File;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationality: string;
  occupation: string;
  passportNumber: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  dateOfBirth: string;
  placeOfBirth: string;
  gender: string;
  maritalStatus: string;
  fatherName: string;
  motherName: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
}

export interface VisaType {
  value: string;
  label: string;
  price: number;
}

export interface Purpose {
  value: string;
  label: string;
}

export interface Airport {
  value: string;
  label: string;
}

export interface Nationality {
  value: string;
  label: string;
}

export interface ApplicationData {
  numberOfPersons: number;
  visaType: string;
  purposeOfEntry: string;
  entryDate: string;
  exitDate: string;
  arrivalPort: string;
  exitCheckpoint: string;
  processingTime: string;
  persons: PersonData[];
}
