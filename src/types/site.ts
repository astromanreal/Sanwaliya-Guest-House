export type PageRoute =
  | 'home'
  | 'rooms'
  | 'pricing'
  | 'amenities'
  | 'location'
  | 'policies'
  | 'contact';

export type RoomCategory = 'private' | 'family' | 'group';

export interface RoomOption {
  id: string;
  name: string;
  category: RoomCategory;
  categoryLabel: string;
  occupancy: string;
  bedding: string;
  maxGuests: number;
  indicativeRateMin: number;
  indicativeRateMax: number;
  rateUnit: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export interface AmenityItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  customizable?: boolean;
}

export interface TeamContact {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappEnabled: boolean;
  email?: string;
}

export interface SocialLink {
  platform: 'Instagram' | 'Facebook' | 'YouTube';
  handlePlaceholder: string;
  statusNote: string;
}

export interface HouseRule {
  id: string;
  title: string;
  description: string;
  priority: 'Required' | 'Guideline';
}

export interface StayPolicyConfig {
  checkInTime: string;
  checkOutTime: string;
  earlyCheckInNote: string;
  lateCheckOutNote: string;
  advanceBookingNote: string;
  rules: HouseRule[];
  lastUpdated: string;
}

export interface InquiryDraft {
  fullName: string;
  phone: string;
  email: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomsNeeded: number;
  needsTransport: boolean;
  needsEarlyCheckIn: boolean;
  notes: string;
}
