export interface NavItem {
  num: string;
  label: string;
  path: string;
}

export interface ConcernArea {
  id: string;
  num: string;
  title: string;
  description: string;
  image?: string;
  variant: 'photo' | 'sage' | 'stone';
  bentoSize?: 'hero' | 'wide' | 'third';
}

export interface VisitStep {
  num: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  category: 'Skin' | 'Child Health' | 'Allergies' | 'Stress & Sleep' | 'Digestive' | "Women's Health";
  featuredOnHome?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  cadence: string;
  featured?: boolean;
  badge?: string;
  inclusions: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  brandName: 'Aaral',
  brandSub: 'HOMOEOPATHY CLINIC',
  brandTamil: 'ஆரல் ஹோமியோபதி கிளினிக்',
  phoneDisplay: '6384151316',
  phoneHref: 'tel:6384151316',
  whatsappHref: 'https://wa.me/916384151316',
  email: 'aaralhomoeopathy@gmail.com',
  emailHref: 'mailto:aaralhomoeopathy@gmail.com',
  instagramHandle: '@aaralhomeopathy',
  instagramHref: 'https://www.instagram.com/aaralhomeopathy/',
  addressLines: ['No: 2/290, Shop No. 4', 'Srinivasa St, Nanmangalam', 'Kovilambakkam, Chennai - 600129'],
  addressInline: 'No: 2/290, Shop No. 4, Srinivasa St, Nanmangalam, Kovilambakkam, Chennai - 600129',
  mapsHref: 'https://maps.google.com/?q=No+2/290+Shop+No+4+Srinivasa+St+Nanmangalam+Kovilambakkam+Chennai+600129',
  hours: [
    { day: 'Mon – Fri', time: '7:00 PM – 9:00 PM' },
    { day: 'Sat – Sun (Morning)', time: '10:00 AM – 1:00 PM' },
    { day: 'Sat – Sun (Evening)', time: '5:00 PM – 8:00 PM' },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { num: '01', label: 'Home', path: '/' },
  { num: '02', label: 'About', path: '/about' },
  { num: '03', label: 'Services', path: '/services' },
  { num: '04', label: 'Pricing', path: '/pricing' },
  { num: '05', label: 'Testimonials', path: '/testimonials' },
  { num: '06', label: 'Contact', path: '/contact' },
];

export const PRINCIPLES_MARQUEE: string[] = [
  'Like cures like',
  'The minimum dose',
  'One remedy at a time',
  'The whole person',
  'Unhurried listening',
  'Gentle by design',
];

export const HOME_STATS = [
  { value: '7+', label: 'Years in practice' },
  { value: '100+', label: 'Patients seen' },
  { value: 'BHMS', label: 'Dr. S. Abinaya · Lead practitioner' },
  { value: 'In-clinic & online', label: 'Consultations' },
];

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1608571702600-5a5419d31475?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400';

export const CONSULTATION_IMAGE =
  'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400';

export const CONCERN_AREAS: ConcernArea[] = [
  {
    id: 'skin-hair',
    num: '01',
    title: 'Skin & Hair',
    description:
      'Individualised care for recurring skin and scalp complaints such as eczema, acne and hair fall.',
    image:
      'https://images.unsplash.com/photo-1793100123514-0396f06a0474?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1000',
    variant: 'photo',
    bentoSize: 'hero',
  },
  {
    id: 'allergies-respiratory',
    num: '02',
    title: 'Allergies & Respiratory',
    description:
      'Support for seasonal allergies, sinus trouble and recurrent coughs and colds.',
    image:
      'https://images.pexels.com/photos/4021780/pexels-photo-4021780.jpeg?auto=compress&cs=tinysrgb&w=1200',
    variant: 'sage',
    bentoSize: 'wide',
  },
  {
    id: 'child-health',
    num: '03',
    title: 'Child Health',
    description:
      'Gentle, child-friendly consultations for frequent infections, sleep and appetite concerns.',
    image:
      'https://images.unsplash.com/photo-1573883431205-98b5f10aaedb?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1000',
    variant: 'photo',
    bentoSize: 'wide',
  },
  {
    id: 'womens-health',
    num: '04',
    title: "Women's Health",
    description:
      'Constitutional care around menstrual, hormonal and menopausal concerns.',
    image:
      'https://images.unsplash.com/photo-1564316911608-6b51e3a3cf3d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1200',
    variant: 'stone',
    bentoSize: 'third',
  },
  {
    id: 'digestive-care',
    num: '05',
    title: 'Digestive Care',
    description:
      'Help for acidity, bloating and irregular digestion, alongside lifestyle guidance.',
    image:
      'https://images.pexels.com/photos/4021780/pexels-photo-4021780.jpeg?auto=compress&cs=tinysrgb&w=1200',
    variant: 'photo',
    bentoSize: 'third',
  },
  {
    id: 'stress-sleep',
    num: '06',
    title: 'Stress & Sleep',
    description:
      'Consultations for stress, low mood and disturbed sleep, with a whole-person approach.',
    image:
      'https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1200',
    variant: 'photo',
    bentoSize: 'third',
  },
  {
    id: 'joint-chronic',
    num: '07',
    title: 'Joint & Chronic Care',
    description:
      'Long-term follow-up plans for ongoing joint pain and chronic conditions.',
    image:
      'https://images.unsplash.com/photo-1608571702600-5a5419d31475?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1000',
    variant: 'photo',
  },
];

export const VISIT_STEPS: VisitStep[] = [
  {
    num: '01',
    title: 'Call or request',
    description: 'Phone the clinic or send a request online. We call back to agree a time.',
  },
  {
    num: '02',
    title: 'Detailed consultation',
    description:
      'A long first conversation about your health, history, sleep, diet and temperament.',
  },
  {
    num: '03',
    title: 'Your remedy plan',
    description:
      'An individual prescription with clear guidance on how and when to take it.',
  },
  {
    num: '04',
    title: 'Follow-up',
    description: 'Regular reviews to track progress and adjust your plan when needed.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Sample testimonial — the doctor listened to everything, not just my symptoms. I felt genuinely cared for from the first visit.',
    author: '[Patient A.] · Skin',
    category: 'Skin',
    featuredOnHome: true,
  },
  {
    id: 't2',
    quote:
      'Sample testimonial — calm, patient and very good with our child. The clinic always called back the same day.',
    author: '[Parent of B.] · Child Health',
    category: 'Child Health',
    featuredOnHome: true,
  },
  {
    id: 't3',
    quote:
      'Sample testimonial — clear explanations and regular follow-ups. Booking by phone was quick and simple.',
    author: '[Patient C.] · Allergies',
    category: 'Allergies',
  },
  {
    id: 't4',
    quote:
      'Sample testimonial — a peaceful clinic and an unhurried consultation. I appreciated the lifestyle advice too.',
    author: '[Patient D.] · Stress & Sleep',
    category: 'Stress & Sleep',
  },
  {
    id: 't5',
    quote:
      'Sample testimonial — friendly staff, clear pricing and an online follow-up that fitted my work schedule.',
    author: '[Patient E.] · Digestive',
    category: 'Digestive',
  },
  {
    id: 't6',
    quote:
      'Sample testimonial — I felt comfortable discussing everything. The doctor explained each step of the plan.',
    author: "[Patient F.] · Women's Health",
    category: "Women's Health",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'first-consultation',
    name: 'First Consultation',
    duration: '[60–90] min',
    price: '₹400',
    cadence: 'per visit',
    inclusions: [
      'Detailed case-taking',
      'Constitutional assessment',
      'Initial remedy plan',
      'Diet & lifestyle notes',
    ],
  },
  {
    id: 'follow-up-visit',
    name: 'Follow-up Visit',
    duration: '[20–30] min',
    price: '₹200',
    cadence: 'per visit',
    inclusions: [
      'Progress review',
      'Remedy adjustment',
      'Remedies for [x] weeks',
      'In-clinic or online',
    ],
  },
  {
    id: 'online-consultation',
    name: 'Online Consultation',
    duration: '[45] min',
    price: '₹500',
    cadence: 'per session',
    inclusions: [
      'Video consultation',
      'Remedies by courier',
      'Same care as in-clinic',
      'Follow-up by phone',
    ],
  },
];

export const PRICING_FAQS: FaqItem[] = [
  {
    question: 'Are remedies included in the fee?',
    answer:
      'Remedies for the initial course are included in the consultation fee. Please call the clinic if you have specific questions.',
  },
  {
    question: 'How long is the first consultation?',
    answer:
      'Usually [60–90] minutes, as we take a detailed history. Follow-ups are shorter.',
  },
  {
    question: 'Do you offer online consultations?',
    answer:
      'Yes. Online video consultations are available, and prescribed remedies can be couriered directly to you.',
  },
  {
    question: 'Which payment methods do you accept?',
    answer: 'We accept cash, UPI, bank transfer, and major cards.',
  },
];

export const ABOUT_PRINCIPLES: VisitStep[] = [
  {
    num: '01',
    title: 'Listening first',
    description:
      'A first consultation gives time to understand your full story, not just the main complaint.',
  },
  {
    num: '02',
    title: 'Individual prescribing',
    description:
      'Remedies are chosen for you as a person, following classical homeopathic principles.',
  },
  {
    num: '03',
    title: 'Working alongside your doctor',
    description:
      'Homeopathy complements conventional care. We never ask you to stop prescribed medication.',
  },
  {
    num: '04',
    title: 'Clear, honest guidance',
    description:
      'Transparent fees, realistic expectations and regular reviews of your progress.',
  },
];
