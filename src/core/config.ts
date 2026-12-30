export const site = {
  name: 'Natural Catering & Events',
  legalName: 'Natural Catering & Events',
  tagline: 'Catering, Wedding Planning & Complete Event Services in Ranchi',
  shortDescription:
    'Catering, wedding planning and complete event services in Ranchi, Jharkhand — weddings, birthdays, corporate events, décor and venue coordination.',
  location: 'Ranchi, Jharkhand, India',
  phone: '+91 91227 73406',
  email: 'naturalcateringevents@gmail.com',
  address: 'Dhumsa Toli, Upper Chutia, Ranchi, Jharkhand 834001, India',
  venueAddress: 'Upper Chutia, Ranchi (Jharkhand)',
  whatsapp: '919122773406',
  website: 'https://naturalcateringevents.com',
  currency: 'INR',
  locale: 'en-IN',
  logo: '/images/natural-catering-logo.svg',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/naturalcateringevents/' },
  ],
} as const;

export const bookingStatuses = ['draft', 'pending', 'confirmed', 'completed', 'cancelled', 'closed'] as const;
export type BookingStatus = (typeof bookingStatuses)[number];

export const enquiryStatuses = [
  'new',
  'reviewing',
  'contacted',
  'quoted',
  'accepted',
  'rejected',
  'confirmed',
  'archived',
] as const;
export type EnquiryStatus = (typeof enquiryStatuses)[number];

export const eventTypes = [
  'Wedding',
  'Reception',
  'Engagement',
  'Sangeet',
  'Haldi',
  'Mehendi',
  'Nikkah',
  'Anniversary',
  'Birthday',
  'Corporate Event',
  'Other',
] as const;

export const budgetRanges = [
  'Under ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹7,00,000',
  '₹7,00,000 – ₹15,00,000',
  'Above ₹15,00,000',
  'Not sure yet',
] as const;

export const preferredContactMethods = ['Phone', 'WhatsApp', 'Email'] as const;

export const roomAmenityFallback = ['Air Conditioning', 'High-Speed Wi-Fi', 'Attached Bathroom'];
