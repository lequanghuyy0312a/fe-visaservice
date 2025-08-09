export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  created_at: string;
  updated_at: string;
}

export interface National {
  id: number;
  national: string;
  notify_id: number;
  expiration_date: string;
  created_at: string;
  updated_at: string;
  status: number;
}

export interface NotifyContent {
  id: number;
  content: string;
  created_at: string;
  updated_at: string;
  status: number;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  thumbnail_url?: string;
  category_id: number;
  is_published: boolean;
  published_at?: string;
  created_at: string;
  updated_at: string;
  category?: BlogCategory;
  tags?: BlogTag[];
  author?: string;
  reading_time?: number;
  view_count?: number;
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  color?: string;
  created_at: string;
  updated_at: string;
  post_count?: number;
}

export interface BlogTag {
  id: number;
  name: string;
  slug: string;
  color?: string;
  created_at: string;
  updated_at: string;
  post_count?: number;
}

export interface BlogStats {
  total_posts: number;
  published_posts: number;
  draft_posts: number;
  total_categories: number;
  total_tags: number;
  total_views: number;
}

export interface QATopic {
  id: number;
  your_name: string;
  email: string;
  nationality: string;
  title: string;
  content: string;
  created_at: string;
  status: 'pending' | 'answered' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  reply_count?: number;
  last_reply_at?: string;
  is_featured?: boolean;
  comments?: QAComment[];
}

export interface QAComment {
  id: number;
  topic_id: number;
  reply_by_admin: number;
  your_name: string;
  content: string;
  created_at: string;
  admin_id?: string;
  is_solution?: boolean;
}

export interface QAStats {
  total_topics: number;
  pending_topics: number;
  answered_topics: number;
  closed_topics: number;
  total_comments: number;
  admin_replies: number;
  avg_response_time: string;
  satisfaction_rate: number;
}

export interface QAFilter {
  search?: string;
  status?: string;
  priority?: string;
  nationality?: string;
}

export interface PageContent {
  id: number;
  position: string;
  title: string;
  content: string;
  meta_title?: string;
  meta_description?: string;
  keywords?: string;
  status: 'published' | 'draft' | 'archived';
  created_at: string;
  updated_at: string;
  updated_by: string;
  version: number;
  slug?: string;
}

export interface PageContentStats {
  total_pages: number;
  published_pages: number;
  draft_pages: number;
  archived_pages: number;
  last_updated: string;
}

export const PAGE_POSITIONS = {
  'arrival-fast-track': 'Arrival Fast-Track',
  'departure-fast-track': 'Departure Fast-Track',
  'other-visa-service': 'Other Visa Service',
  'about-contact': 'About Us - Contact',
  'about-terms': 'About Us - Terms & Conditions',
  'about-privacy': 'About Us - Privacy Policy'
} as const;

export type PagePosition = keyof typeof PAGE_POSITIONS;

// Expedite Pending E-Visa Types
export interface ExpeditePendingEvisa {
  id: number;
  number_person: number;
  entry_port: string;
  processing_time_id: number;
  contact_customer_name: string;
  contact_email: string;
  contact_phone_number: string;
  created_at: string;
  updated_at: string;
  details?: ExpeditePendingEvisaDetail[];
  processing_time_name?: string;
  status?: 'pending' | 'processing' | 'completed' | 'cancelled';
}

export interface ExpeditePendingEvisaDetail {
  id: number;
  expedited_pending_evisa_id: number;
  evisa_code: string;
  email: string;
  birth_day: string;
  created_at: string;
  updated_at: string;
}

export interface ExpeditePendingEvisaStats {
  total_applications: number;
  pending_applications: number;
  processing_applications: number;
  completed_applications: number;
  cancelled_applications: number;
  total_persons: number;
  avg_processing_time: string;
}

export interface ProcessingTime {
  id: number;
  name: string;
  hours: number;
  price: number;
  description?: string;
}

export const PROCESSING_TIMES: ProcessingTime[] = [
  { id: 1, name: 'Standard (3-5 days)', hours: 120, price: 25, description: 'Normal processing time' },
  { id: 2, name: 'Urgent (1-2 days)', hours: 48, price: 50, description: 'Expedited processing' },
  { id: 3, name: 'Super Urgent (4-8 hours)', hours: 8, price: 100, description: 'Emergency processing' }
];

export const ENTRY_PORTS = [
  'Noi Bai International Airport (Hanoi)',
  'Tan Son Nhat International Airport (Ho Chi Minh City)',
  'Da Nang International Airport',
  'Cam Ranh International Airport',
  'Cat Bi International Airport (Hai Phong)',
  'Phu Quoc International Airport',
  'Can Tho International Airport',
  'Dong Dang Border Gate',
  'Lao Cai Border Gate',
  'Mong Cai Border Gate',
  'Dong Ha Border Gate',
  'Lao Bao Border Gate',
  'Bo Y Border Gate',
  'Xa Mat Border Gate',
  'Tinh Bien Border Gate',
  'Ha Tien Border Gate',
  'Hon Chong Border Gate',
  'Cua Lo Port',
  'Hai Phong Port',
  'Ho Chi Minh Port',
  'Da Nang Port'
];

// New Visa Types (3-level hierarchy)
export interface NewVisa {
  id: number;
  number_person: number;
  type_visa_id: number;
  entry_date: string;
  exit_date: string;
  arrival_port: string;
  exit_through_checkpoint: string;
  processing_time_id: number;
  contact_customer_name: string;
  contact_email: string;
  contact_phone_number: string;
  created_at: string;
  updated_at: string;
  details?: NewVisaDetail[];
  type_visa_name?: string;
  processing_time_name?: string;
  status?: 'pending' | 'processing' | 'approved' | 'rejected' | 'completed';
}

export interface NewVisaDetail {
  id: number;
  new_visa_id: number;
  passport_img: string;
  permanent_residential_address: string;
  contact_address: string;
  phone_number: string;
  full_name: string;
  current_resident_address: string;
  relationship: string;
  occupation: string;
  occupation_info: string;
  address_company_agency_school: string;
  number_company_agency_school: string;
  name_company_agency_school: string;
  created_at: string;
  updated_at: string;
  plan_to_contacts?: NewVisaDetailPlanToContact[];
}

export interface NewVisaDetailPlanToContact {
  id: number;
  new_visa_detail_id: number;
  name_hosting: string;
  phone_number: string;
  address: string;
  purpose: string;
  created_at: string;
  updated_at: string;
}

export interface NewVisaStats {
  total_applications: number;
  pending_applications: number;
  processing_applications: number;
  approved_applications: number;
  rejected_applications: number;
  completed_applications: number;
  total_persons: number;
  total_contacts: number;
  avg_processing_time: string;
}

export interface VisaType {
  id: number;
  name: string;
  code: string;
  description?: string;
  duration_days: number;
  price: number;
  is_multiple_entry: boolean;
}

export const VISA_TYPES: VisaType[] = [
  { id: 1, name: 'Tourist Visa (DL)', code: 'DL', description: 'For tourism purposes', duration_days: 30, price: 25, is_multiple_entry: false },
  { id: 2, name: 'Business Visa (DN)', code: 'DN', description: 'For business purposes', duration_days: 90, price: 50, is_multiple_entry: true },
  { id: 3, name: 'Transit Visa (C1)', code: 'C1', description: 'For transit purposes', duration_days: 5, price: 15, is_multiple_entry: false },
  { id: 4, name: 'Work Visa (LD)', code: 'LD', description: 'For work purposes', duration_days: 365, price: 135, is_multiple_entry: true },
  { id: 5, name: 'Student Visa (DH)', code: 'DH', description: 'For study purposes', duration_days: 365, price: 65, is_multiple_entry: true },
  { id: 6, name: 'Investment Visa (DT)', code: 'DT', description: 'For investment purposes', duration_days: 365, price: 100, is_multiple_entry: true }
];

export const RELATIONSHIPS = [
  'Spouse',
  'Child',
  'Parent',
  'Sibling',
  'Friend',
  'Business Partner',
  'Colleague',
  'Relative',
  'Other'
];

export const OCCUPATIONS = [
  'Student',
  'Teacher',
  'Engineer',
  'Doctor',
  'Lawyer',
  'Business Owner',
  'Manager',
  'Employee',
  'Retired',
  'Unemployed',
  'Other'
];

// Airport Services Types
export interface AirportService {
  id: number;
  type_of_service: string;
  airport_fee_id: number;
  flight_number: string;
  number_of_travelers: number;
  contact_full_name: string;
  contact_email_address: string;
  contact_phone_number: string;
  contact_special_request: string;
  flight_ticket_image: string;
  created_at: string;
  updated_at: string;
  status: number;
  details?: AirportServiceDetail[];
  airport_fee?: AirportFee;
  total_fee?: number;
}

export interface AirportServiceDetail {
  id: number;
  airport_service_id: number;
  full_name: string;
  passport_img: string;
  visa_img: string;
  created_at: string;
  updated_at: string;
  status: number;
}

export interface AirportFee {
  id: number;
  service_type: string;
  service_category: string;
  start_time: string;
  end_time: string;
  pax_range: string;
  fee_usd_per_pax: number;
  status: number;
}

export interface AirportServiceStats {
  total_bookings: number;
  active_bookings: number;
  completed_bookings: number;
  cancelled_bookings: number;
  total_travelers: number;
  total_revenue: number;
  avg_travelers_per_booking: number;
  popular_service_type: string;
}

export const SERVICE_TYPES = [
  'Arrival Fast-Track',
  'Departure Fast-Track'
];

export const SERVICE_CATEGORIES = [
  'VIP Service',
  'Standard Service',
  'Group Service',
  'Premium Service'
];

export const PAX_RANGES = [
  '1-2 pax',
  '3-5 pax',
  '6-10 pax',
  '11-20 pax',
  '21+ pax'
];

export const AIRPORTS = [
  'Noi Bai International Airport (HAN)',
  'Tan Son Nhat International Airport (SGN)',
  'Da Nang International Airport (DAD)',
  'Cam Ranh International Airport (CXR)',
  'Cat Bi International Airport (HPH)',
  'Phu Quoc International Airport (PQC)',
  'Can Tho International Airport (VCA)'
];

// Visa Service Price Types
export interface VisaServicePrice {
  id: number;
  visa_type: number;
  processing_time_option: string;
  service_fee_usd: number;
  government_fee_usd: number;
  note: string;
  created_at: string;
  updated_at: string;
  status: number;
  visa_type_name?: string;
  total_fee?: number;
}


export const VISA_TYPE_OPTIONS = [
  { id: 1, name: 'Tourist Visa (DL)', code: 'DL' },
  { id: 2, name: 'Business Visa (DN)', code: 'DN' },
  { id: 3, name: 'Transit Visa (C1)', code: 'C1' },
  { id: 4, name: 'Work Visa (LD)', code: 'LD' },
  { id: 5, name: 'Student Visa (DH)', code: 'DH' },
  { id: 6, name: 'Investment Visa (DT)', code: 'DT' }
];

export const PROCESSING_TIME_OPTIONS = [
  { id: 1, name: 'Normal 4-5 working days', code: '1' },
  { id: 2, name: 'Urgent 2 working days', code: '2' },
  { id: 3, name: 'Super Urgent 1 working day', code: '3' },
  { id: 4, name: 'Emergency 1 hour', code: '4' }
];

// Airport Service Configuration Types
export interface AirportServiceTimeRange {
  id: number;
  name: string;
  time_start: string;
  time_end: string;
  created_at: string;
  updated_at: string;
  status: number;
}

export interface AirportServicePriceConfig {
  id: number;
  option_id: number;
  time_range_id: number;
  multi_pax: number;
  price: number;
  note: string;
  type: string;
  created_at: string;
  updated_at: string;
  status: number;
  time_range?: AirportServiceTimeRange;
  option_name?: string;
}

export interface AirportConfigStats {
  total_time_ranges: number;
  active_time_ranges: number;
  total_price_configs: number;
  active_price_configs: number;
  avg_price: number;
  price_range: {
    min: number;
    max: number;
  };
}

export const AIRPORT_SERVICE_OPTIONS = [
  { id: 1, name: 'Arrival Fast-Track', code: 'arrival' },
  { id: 2, name: 'Departure Fast-Track', code: 'departure' },
  { id: 3, name: 'VIP Service', code: 'vip' }
];

export const MULTI_PAX_OPTIONS = [
  { id: 1, name: 'Single Person', code: '1' },
  { id: 2, name: 'Multiple Persons', code: '2' }
];

export const SERVICE_CONFIG_TYPES = [
  'Standard',
  'Premium',
  'VIP',
  'Group'
];

// Chat Contact Types
export interface ChatContact {
  id: number;
  name: string;
  icon: string;
  url: string;
  color: string;
  status: number;
  created_at: string;
  updated_at: string;
}
