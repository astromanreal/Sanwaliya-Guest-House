import {
  AmenityItem,
  HouseRule,
  PageRoute,
  RoomOption,
  SocialLink,
  StayPolicyConfig,
  TeamContact,
} from '../types/site';

export const IMAGES = {
  heroHills: '/src/assets/images/hero_shikharji_hills_1798564990039.jpg',
  courtyard: '/src/assets/images/courtyard_guest_house_1798564990997.jpg',
  doubleRoom: '/src/assets/images/room_deluxe_double_1798564990312.jpg',
  familySuite: '/src/assets/images/room_family_suite_1798564989864.jpg',
  groupHall: '/src/assets/images/room_group_hall_1798564991045.jpg',
  bhojanalay: '/src/assets/images/bhojanalay_dining_1798564991094.jpg',
} as const;

export const PROPERTY_INFO = {
  name: 'Sanwaliya Guest House',
  shortTagline: 'A quiet, budget-friendly pilgrim stay in Madhuban, Shikharji',
  addressLine1: 'House No. 21, Main Road',
  addressLine2: 'Opposite Tera Panthi Kothi',
  cityStatePin: 'Madhuban, Shikharji, Giridih, Jharkhand 825329',
  fullAddress:
    'Sanwaliya Guest House, House No. 21, Main Road, Opposite Tera Panthi Kothi, Madhuban, Shikharji, Giridih, Jharkhand 825329',
  mapQuery:
    'Sanwaliya Guest House, Madhuban, Shikharji, Giridih, Jharkhand 825329',
  googleMapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Sanwaliya+Guest+House+Madhuban+Shikharji+Giridih+Jharkhand+825329',
  primaryPhoneDisplay: '+91 97163 82080',
  primaryPhoneRaw: '+919716382080',
  primaryWhatsappNumber: '919716382080',
  primaryEmail: 'prankuljain29@gmail.com',
  ratingLabel: '4.5 / 5',
  ratingSource: 'Directory listings',
  rateDisclaimer: 'Indicative tariff — subject to confirmation by phone.',
} as const;

export const NAV_ITEMS: Array<{ route: PageRoute; label: string; headerLabel?: string; showInHeader?: boolean }> = [
  { route: 'home', label: 'Home', showInHeader: false },
  { route: 'rooms', label: 'Rooms & Stays', headerLabel: 'Rooms', showInHeader: true },
  { route: 'pricing', label: 'Pricing', headerLabel: 'Pricing', showInHeader: true },
  { route: 'amenities', label: 'Amenities', headerLabel: 'Amenities', showInHeader: true },
  { route: 'location', label: 'Location & Nearby', headerLabel: 'Location', showInHeader: true },
  { route: 'policies', label: 'Policies', headerLabel: 'Policies', showInHeader: true },
  { route: 'contact', label: 'Contact & Inquiry', showInHeader: false },
];

export const ROOM_OPTIONS: RoomOption[] = [
  {
    id: 'standard-double',
    name: 'Standard Pilgrim Room',
    category: 'private',
    categoryLabel: 'Private Room',
    occupancy: '2 Guests',
    bedding: '1 Double Bed',
    maxGuests: 2,
    indicativeRateMin: 800,
    indicativeRateMax: 1200,
    rateUnit: 'per night',
    image: IMAGES.doubleRoom,
    imageAlt: 'Spotless double bedroom with crisp white cotton linen and warm morning light',
    summary:
      'A calm, well-ventilated room suited for couples or solo yatris seeking clean rest before and after the Shikharji mountain climb.',
    highlights: [
      'Freshly laundered cotton bedding',
      '24-hour electricity backup',
      'Attached clean washroom',
      'Luggage space & ceiling fan',
    ],
  },
  {
    id: 'family-quad',
    name: 'Family Pilgrim Suite',
    category: 'family',
    categoryLabel: 'Family Stay',
    occupancy: '4 Guests',
    bedding: '2 Double Beds',
    maxGuests: 4,
    indicativeRateMin: 1500,
    indicativeRateMax: 2200,
    rateUnit: 'per night',
    image: IMAGES.familySuite,
    imageAlt: 'Bright spacious family room with two neatly made double beds and luggage space',
    summary:
      'Generously laid out for families traveling together with elders or children, offering easy walking space and straightforward access to Main Road.',
    highlights: [
      'Two full double beds with clean sheets',
      'Generous luggage storage floor area',
      '24-hour electricity & ventilation',
      'Extra bedding on prior confirmation',
    ],
  },
  {
    id: 'extra-family',
    name: 'Extended Family Room',
    category: 'family',
    categoryLabel: 'Family Stay',
    occupancy: 'Up to 6 Guests',
    bedding: 'Flexible Beds / Extra Mattresses',
    maxGuests: 6,
    indicativeRateMin: 2000,
    indicativeRateMax: 2800,
    rateUnit: 'per night',
    image: IMAGES.courtyard,
    imageAlt: 'Welcoming three-story white plastered guest house facade on Main Road',
    summary:
      'Customizable sleeping setup designed for joint families who prefer staying close together under one roof near nearby bhojanalays.',
    highlights: [
      'Configurable extra floor mattresses',
      'Suited for senior yatris',
      'Close to ground-level verandah & road',
      'Luggage assistance on arrival',
    ],
  },
  {
    id: 'group-hall',
    name: 'Yatra Group Hall',
    category: 'group',
    categoryLabel: 'Group Stay',
    occupancy: '10 to 30+ Pilgrims',
    bedding: 'Orderly Single Beds / Mattresses',
    maxGuests: 30,
    indicativeRateMin: 300,
    indicativeRateMax: 450,
    rateUnit: 'per person / night',
    image: IMAGES.groupHall,
    imageAlt: 'Orderly well-ventilated pilgrim group stay hall with neatly aligned white beds',
    summary:
      'Clean, respectful hall accommodation tailored for Jain sanghs, bus groups, and community yatras visiting Madhuban together.',
    highlights: [
      'Clean individual bedding & blankets',
      'High-ceiling cross ventilation',
      'Coordinated group arrival & luggage care',
      'Custom group tariff upon phone confirmation',
    ],
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'electricity',
    index: '01',
    title: '24-Hour Electricity & Backup',
    category: 'Essential Comfort',
    description:
      'Uninterrupted power supply for lighting, ceiling fans, and device charging — reliable even during early morning 3:00 AM departures for the Shikharji climb.',
  },
  {
    id: 'transport',
    index: '02',
    title: 'Transportation Access',
    category: 'Transit Support',
    description:
      'Positioned directly on Main Road opposite Tera Panthi Kothi, with straightforward auto, cab, and bus pickup coordination for Parasnath Railway Station and local temple visits.',
  },
  {
    id: 'bhojanalay',
    index: '03',
    title: 'Nearby Bhojanalay Dining',
    category: 'Food & Yatra',
    description:
      'Walking distance from trusted pure vegetarian and sattvic Jain bhojanalays serving simple, freshly prepared meals suited to pilgrimage schedules.',
  },
  {
    id: 'market',
    index: '04',
    title: 'Easy Main Market Access',
    category: 'Convenience',
    description:
      'Step straight onto Madhuban Main Road for everyday travel essentials, walking sticks, warm layers, bottled drinking water, and medical stores.',
  },
  {
    id: 'bedding',
    index: '05',
    title: 'Clean Bedding & Linen',
    category: 'Housekeeping',
    description:
      'Freshly laundered cotton sheets, pillow covers, and blankets prepared for every incoming guest and group check-in.',
  },
  {
    id: 'luggage',
    index: '06',
    title: 'Luggage Assistance',
    category: 'Guest Support',
    description:
      'Practical help carrying bags inside on arrival and temporary safekeeping options during mountain parikrama on prior request.',
  },
  {
    id: 'custom-features',
    index: '07',
    title: 'Customizable Stay Features',
    category: 'Tailored for Yatris',
    description:
      'Flexible extra mattresses, combined room blocks for families, early dawn wake-up coordination, and group-friendly arrangements upon advance phone confirmation.',
    customizable: true,
  },
  {
    id: 'restrooms',
    index: '08',
    title: 'Clean Washrooms & Hot Water Support',
    category: 'Essential Comfort',
    description:
      'Well-maintained attached and shared washroom facilities with seasonal hot water availability confirmed during booking.',
  },
];

export const TEAM_CONTACTS: TeamContact[] = [
  {
    name: 'Prankul Jain',
    role: 'Primary Contact & Reservations',
    phoneDisplay: '+91 97163 82080',
    phoneRaw: '+919716382080',
    whatsappEnabled: true,
    email: 'prankuljain29@gmail.com',
  },
  {
    name: 'Abhay Jain',
    role: 'Guest Coordination',
    phoneDisplay: '+91 87896 32799',
    phoneRaw: '+918789632799',
    whatsappEnabled: true,
  },
  {
    name: 'Kunal Jain',
    role: 'Group Stays & Local Support',
    phoneDisplay: '+91 95465 98500',
    phoneRaw: '+919546598500',
    whatsappEnabled: true,
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'Instagram',
    handlePlaceholder: 'Official profile link pending confirmation',
    statusNote: 'Placeholder — share final Instagram URL before launch',
  },
  {
    platform: 'Facebook',
    handlePlaceholder: 'Official page link pending confirmation',
    statusNote: 'Placeholder — share final Facebook URL before launch',
  },
  {
    platform: 'YouTube',
    handlePlaceholder: 'Official channel link pending confirmation',
    statusNote: 'Placeholder — share final YouTube URL before launch',
  },
];

export const DIRECTIONS_PRESETS = [
  {
    id: 'parasnath',
    label: 'Parasnath Railway Station',
    origin: 'Parasnath Railway Station, Isri Bazar, Jharkhand',
    note: 'Primary railhead for most Shikharji pilgrims arriving by train.',
  },
  {
    id: 'giridih',
    label: 'Giridih Railway Station',
    origin: 'Giridih Railway Station, Jharkhand',
    note: 'Direct road approach via Giridih–Dumri corridor into Madhuban.',
  },
  {
    id: 'ranchi',
    label: 'Ranchi Airport (IXR)',
    origin: 'Birsa Munda Airport, Ranchi, Jharkhand',
    note: 'Major regional airport with cab connections to Madhuban.',
  },
  {
    id: 'dhanbad',
    label: 'Dhanbad Junction',
    origin: 'Dhanbad Junction Railway Station, Jharkhand',
    note: 'Frequent rail connectivity with onward road transfer via NH-19.',
  },
] as const;

export const NEARBY_HIGHLIGHTS = [
  {
    title: 'Tera Panthi Kothi',
    relation: 'Directly opposite',
    description: 'Easy landmark right across Main Road — share this name with auto or cab drivers for effortless arrival.',
  },
  {
    title: 'Madhuban Main Market',
    relation: 'On Main Road',
    description: 'Immediate walking access to daily travel necessities, pharmacies, warm clothing, and yatra supplies.',
  },
  {
    title: 'Local Jain Bhojanalays',
    relation: 'Short walk nearby',
    description: 'Several pure vegetarian dining halls close by offering simple sattvic meals around pilgrimage timings.',
  },
  {
    title: 'Shikharji Yatra Foothills / Base Point',
    relation: 'Local transit access',
    description: 'Easy early-morning departure access toward the sacred Parasnath Hills climb and surrounding temples.',
  },
  {
    title: 'Parasnath Railway Station',
    relation: 'Direct road connectivity',
    description: 'Well-connected by taxis, autos, and buses running regularly between the station and Madhuban.',
  },
  {
    title: 'Nearby Dharamshalas & Kothis',
    relation: 'Same pilgrimage corridor',
    description: 'Situated in the established Madhuban pilgrim belt, ideal for visiting multiple shrines calmly on foot.',
  },
];

export const DEFAULT_HOUSE_RULES: HouseRule[] = [
  {
    id: 'gov-id',
    title: 'Valid Government ID Proof',
    description:
      'Every adult guest must present a valid government-issued photo ID (Aadhaar Card, Passport, Voter ID, or Driving License) at check-in.',
    priority: 'Required',
  },
  {
    id: 'advance-booking',
    title: 'Advance Booking Confirmation',
    description:
      'Rooms and group hall spaces are confirmed only after telephone or WhatsApp verification of dates, headcount, and final tariff.',
    priority: 'Required',
  },
  {
    id: 'quiet-hours',
    title: 'Quiet Hours for Fellow Yatris',
    description:
      'Maintain gentle volume between 10:00 PM and 5:00 AM so pilgrims resting before early-morning mountain climbs can sleep peacefully.',
    priority: 'Guideline',
  },
  {
    id: 'yatra-etiquette',
    title: 'Respectful Yatra Etiquette',
    description:
      'Sanwaliya Guest House welcomes pilgrims in a clean, vegetarian, alcohol-free, and smoke-free environment in keeping with Shikharji traditions.',
    priority: 'Required',
  },
];

export const DEFAULT_POLICY_CONFIG: StayPolicyConfig = {
  checkInTime: '12:00',
  checkOutTime: '11:00',
  earlyCheckInNote:
    'Early morning arrival after overnight trains may be accommodated based on room readiness and prior phone confirmation.',
  lateCheckOutNote:
    'Please inform the front desk in advance if returning late from the mountain parikrama; luggage storage may be arranged.',
  advanceBookingNote:
    'Peak festival dates, weekends, and large sangh bookings should be confirmed well in advance by phone at +91 97163 82080.',
  rules: DEFAULT_HOUSE_RULES,
  lastUpdated: new Date().toISOString(),
};

export function formatTime12Hour(time24: string): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = PROPERTY_INFO.primaryWhatsappNumber): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
