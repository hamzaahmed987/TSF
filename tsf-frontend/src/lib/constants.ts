/**
 * TSF Website - Centralized Configuration & Constants
 * Single source of truth for all configurable values
 * Updated for Classic Trust theme (Navy/Sky)
 */

// ============================================
// APP METADATA
// ============================================

export const APP_CONFIG = {
  name: "Tarannum Saeed Foundation",
  shortName: "TSF",
  tagline: "Karachi's dignity-to-earning trust",
  description:
    "Karachi's dignity-to-earning trust — we feed today, we pay the fee tomorrow, we teach the skill that pays next month. Track every rupee.",
  url: "https://tarannumsaeedfoundation.org",
  ogImage: "/images/og-default.jpg",
  twitterHandle: "@TSF_Karachi",
} as const;

// ============================================
// CONTACT INFORMATION
// ============================================

export const CONTACT = {
  phone: "+92 300 0000000",
  phoneRaw: "+923000000000",
  whatsapp: "+923000000000",
  email: "info@tarannumsaeedfoundation.org",
  address: {
    line1: "A-25, Bahadurabad Chowrangi",
    line2: "Karachi, Sindh, Pakistan",
    full: "A-25, Bahadurabad Chowrangi, Karachi, Sindh, Pakistan",
  },
  officeHours: "Mon–Sat 9:00 AM – 6:00 PM",
  mapUrl: "https://maps.app.goo.gl/TSF-Karachi",
} as const;

// ============================================
// BANK DETAILS
// ============================================

export const BANK_DETAILS = {
  accountTitle: "Tarannum Saeed Foundation",
  bankName: "HBL / Meezan Bank (confirm before publishing)",
  accountNumber: "XXXX-XXXX-XXXX",
  iban: "PKXXXXXXXXXXXXXXXX",
  branch: "Karachi Main Branch",
  zakatAccountTitle: "Tarannum Saeed Foundation - Zakat",
  sadqaAccountTitle: "Tarannum Saeed Foundation - Sadqa",
} as const;

export const BANK_ACCOUNTS = [
  {
    type: "general",
    title: BANK_DETAILS.accountTitle,
    bank: "HBL",
    accountNumber: "0001-00123456-01",
    iban: "PK00HABB00010012345601",
    branch: "Bahadurabad Branch, Karachi",
    qrCode: "/images/qr/hbl-general.png",
  },
  {
    type: "zakat",
    title: BANK_DETAILS.zakatAccountTitle,
    bank: "Meezan Bank",
    accountNumber: "0002-00123456-01",
    iban: "PK00MEZN00020012345601",
    branch: "Bahadurabad Branch, Karachi",
    qrCode: "/images/qr/meezan-zakat.png",
  },
  {
    type: "sadqa",
    title: BANK_DETAILS.sadqaAccountTitle,
    bank: "Meezan Bank",
    accountNumber: "0003-00123456-01",
    iban: "PK00MEZN00030012345601",
    branch: "Bahadurabad Branch, Karachi",
    qrCode: "/images/qr/meezan-sadqa.png",
  },
] as const;

// ============================================
// SOCIAL MEDIA
// ============================================

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/TSFKarachi",
  instagram: "https://instagram.com/TSFKarachi",
  twitter: "https://twitter.com/TSF_Karachi",
  youtube: "https://youtube.com/@TSFKarachi",
  tiktok: "https://tiktok.com/@TSFKarachi",
} as const;

// ============================================
// NAVIGATION
// ============================================

export const NAV_ITEMS = [
  { href: "/", label: "nav.home" },
  { href: "/about", label: "nav.about" },
  { href: "/programmes", label: "nav.programmes" },
  { href: "/impact", label: "nav.impact" },
  { href: "/stories", label: "nav.stories" },
  { href: "/donate", label: "nav.donate" },
  { href: "/track", label: "nav.track" },
  { href: "/apply", label: "nav.apply" },
  { href: "/volunteer", label: "nav.volunteer" },
  { href: "/transparency", label: "nav.transparency" },
  { href: "/contact", label: "nav.contact" },
  { href: "/news", label: "nav.news" },
  { href: "/faq", label: "nav.faq" },
  { href: "/zakat-calculator", label: "nav.zakatCalculator" },
] as const;

export const FOOTER_QUICK_LINKS = [
  { href: "/", label: "nav.home" },
  { href: "/about", label: "nav.about" },
  { href: "/programmes", label: "nav.programmes" },
  { href: "/impact", label: "nav.impact" },
  { href: "/donate", label: "nav.donate" },
  { href: "/transparency", label: "nav.transparency" },
  { href: "/contact", label: "nav.contact" },
] as const;

export const FOOTER_PROGRAMME_LINKS = [
  { href: "/programmes/dastarkhwan", label: "programmes.dastarkhwan" },
  { href: "/programmes/ration", label: "programmes.ration" },
  { href: "/programmes/taleem", label: "programmes.taleem" },
  { href: "/programmes/hunar", label: "programmes.hunar" },
] as const;

export const FOOTER_TRUST_LINKS = [
  { href: "/transparency", label: "footer.trustIndicators" },
  { href: "/faq", label: "nav.faq" },
  { href: "/news", label: "nav.news" },
  { href: "/track", label: "nav.track" },
  { href: "/apply", label: "nav.apply" },
  { href: "/volunteer", label: "nav.volunteer" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { href: "/privacy", label: "footer.privacyPolicy" },
  { href: "/terms", label: "footer.termsOfService" },
  { href: "/refund-policy", label: "footer.refundPolicy" },
] as const;

// ============================================
// PROGRAMMES
// ============================================

export const PROGRAMMES = [
  {
    id: "dastarkhwan",
    name: "Tarannum Dastarkhwan",
    shortName: "Dastarkhwan",
    description: "Free daily cooked meals served with dignity in community kitchens across Karachi.",
    icon: "🍲",
    color: "navy",
    href: "/programmes/dastarkhwan",
    costPerUnit: 200,
    unitLabel: "meal",
    howItWorks: [
      "Donations fund ingredients and kitchen operations",
      "Meals prepared fresh daily in TSF community kitchens",
      "Served to anyone in need — no questions, no conditions",
      "Every meal logged with photo and timestamp for transparency",
    ],
    impactStats: [
      { label: "Meals Served This Month", value: "312" },
      { label: "Active Kitchens", value: "2" },
      { label: "Families Served Daily", value: "48" },
    ],
    galleryImages: [
      "/images/programmes/dastarkhwan-1.jpg",
      "/images/programmes/dastarkhwan-2.jpg",
      "/images/programmes/dastarkhwan-3.jpg",
    ],
  },
  {
    id: "ration",
    name: "Tarannum Ration",
    shortName: "Ration",
    description: "Monthly ration bags delivered to verified families — flour, rice, dal, oil, sugar, tea.",
    icon: "🛍️",
    color: "sky",
    href: "/programmes/ration",
    costPerUnit: 9000,
    unitLabel: "family/month",
    howItWorks: [
      "Families verified through door-to-door surveys",
      "Ration bags packed with 15+ essential items",
      "Delivered monthly to doorstep — preserving dignity",
      "Distribution documented with photos and recipient signatures",
    ],
    impactStats: [
      { label: "Ration Bags Delivered", value: "18" },
      { label: "Family Members Supported", value: "108" },
      { label: "Months Running", value: "6" },
    ],
    galleryImages: [
      "/images/programmes/ration-1.jpg",
      "/images/programmes/ration-2.jpg",
      "/images/programmes/ration-3.jpg",
    ],
  },
  {
    id: "taleem",
    name: "Tarannum Taleem",
    shortName: "Taleem",
    description: "College and university fees paid directly to institutions — receipts published.",
    icon: "🎓",
    color: "navy",
    href: "/programmes/taleem",
    costPerUnit: 0,
    unitLabel: "semester",
    howItWorks: [
      "Students apply with admission offer and fee challan",
      "Merit + need assessment by TSF team",
      "Fees paid directly to institution via bank transfer",
      "Official receipt and challan published on Track page",
    ],
    impactStats: [
      { label: "Fees Paid This Year", value: "6" },
      { label: "Students Supported", value: "6" },
      { label: "Institutions Partnered", value: "4" },
    ],
    galleryImages: [
      "/images/programmes/taleem-1.jpg",
      "/images/programmes/taleem-2.jpg",
      "/images/programmes/taleem-3.jpg",
    ],
  },
  {
    id: "hunar",
    name: "Tarannum Hunar",
    shortName: "Hunar",
    description: "Free 3-month skill courses (tailoring, IT, beauty, cooking) with toolkit + market linkage.",
    icon: "💼",
    color: "sky",
    href: "/programmes/hunar",
    costPerUnit: 5000,
    unitLabel: "course",
    howItWorks: [
      "Applicants screened for commitment and aptitude",
      "3-month hands-on training with certified instructors",
      "Graduates receive toolkit (sewing machine, laptop, etc.)",
      "Market linkage support: job placement or micro-enterprise setup",
    ],
    impactStats: [
      { label: "Students Enrolled", value: "22" },
      { label: "Graduates Earning", value: "14" },
      { label: "Courses Completed", value: "3" },
    ],
    galleryImages: [
      "/images/programmes/hunar-1.jpg",
      "/images/programmes/hunar-2.jpg",
      "/images/programmes/hunar-3.jpg",
    ],
  },
] as const;

// ============================================
// DONATION CONFIGURATION
// ============================================

export const DONATION_AMOUNTS = [500, 1000, 2500, 5000, 10000] as const;

export const DONATION_CAUSES = [
  { value: "dastarkhwan", label: "Dastarkhwan (Meals)" },
  { value: "ration", label: "Ration (Family Support)" },
  { value: "taleem", label: "Taleem (Education Fees)" },
  { value: "hunar", label: "Hunar (Skill Courses)" },
  { value: "zakat", label: "Zakat (Separate Ledger)" },
] as const;

export const FUND_TYPES = [
  { value: "zakat", label: "Zakat", description: "For Zakat-eligible recipients only" },
  { value: "sadqa", label: "Sadqa", description: "General charitable giving" },
  { value: "general", label: "General", description: "Any programme, any need" },
] as const;

export const PAYMENT_METHODS = [
  { value: "card", label: "Credit/Debit Card", icon: "💳", online: true },
  { value: "jazzcash", label: "JazzCash", icon: "📱", online: true },
  { value: "easypaisa", label: "Easypaisa", icon: "📱", online: true },
  { value: "bank_transfer", label: "Bank Transfer / Raast", icon: "🏦", online: false },
  { value: "cash", label: "Cash / Doorstep Collection", icon: "🏠", online: false },
] as const;

// ============================================
// IMPACT STATS (Replace with real data from CMS/API)
// ============================================

export const IMPACT_STATS = [
  { key: "meals", label: "Meals Served", value: "312", period: "Dec 2026" },
  { key: "rationBags", label: "Ration Bags", value: "18", period: "Dec 2026" },
  { key: "feesPaid", label: "Fees Paid", value: "6", period: "Dec 2026" },
  { key: "hunarStudents", label: "Hunar Students", value: "22", period: "Dec 2026" },
  { key: "hunarEarning", label: "Graduates Earning", value: "14", period: "Dec 2026" },
] as const;

export const MONTHLY_IMPACT_TABLE = [
  { month: "Dec 2026", meals: 312, rationBags: 18, feesPaid: 2, hunarStudents: 8, hunarEarning: 5 },
  { month: "Nov 2026", meals: 298, rationBags: 18, feesPaid: 1, hunarStudents: 8, hunarEarning: 5 },
  { month: "Oct 2026", meals: 285, rationBags: 15, feesPaid: 1, hunarStudents: 6, hunarEarning: 4 },
  { month: "Sep 2026", meals: 260, rationBags: 15, feesPaid: 1, hunarStudents: 6, hunarEarning: 3 },
  { month: "Aug 2026", meals: 240, rationBags: 12, feesPaid: 1, hunarStudents: 4, hunarEarning: 2 },
] as const;

// ============================================
// CAMPAIGN DATA
// ============================================

export interface Campaign {
  id: string;
  title: string;
  description: string;
  raised: number;
  goal: number;
  supporters: number;
  daysLeft: number;
  href: string;
  image: string;
  category: string;
  categoryColor: string;
}

export const CAMPAIGNS: Campaign[] = [
  {
    id: "first-kitchen",
    title: "First Community Kitchen — Dastarkhwan",
    description: "Help us build our first community kitchen in Lyari, Karachi. Every rupee is tracked and every meal documented with photos.",
    raised: 245000,
    goal: 600000,
    supporters: 521,
    daysLeft: 45,
    href: "/campaigns/first-kitchen",
    image: "/images/campaigns/first-kitchen.jpg",
    category: "Dastarkhwan",
    categoryColor: "bg-sky-100 text-sky-700",
  },
  {
    id: "ramadan-ration",
    title: "Ramadan Ration Drive 2027",
    description: "Provide monthly ration bags to 200 families across Karachi for the holy month. Each bag feeds a family of 6 for 30 days.",
    raised: 890000,
    goal: 1800000,
    supporters: 1240,
    daysLeft: 32,
    href: "/campaigns/ramadan-ration",
    image: "/images/campaigns/ramadan-ration.jpg",
    category: "Ration",
    categoryColor: "bg-navy-100 text-navy-700",
  },
  {
    id: "taleem-scholarships",
    title: "Taleem Scholarships — Fall 2026",
    description: "Fund university fees for 50 deserving students. Fees paid directly to institutions with receipts published.",
    raised: 1200000,
    goal: 2500000,
    supporters: 340,
    daysLeft: 60,
    href: "/campaigns/taleem-scholarships",
    image: "/images/campaigns/taleem-scholarships.jpg",
    category: "Taleem",
    categoryColor: "bg-sky-100 text-sky-700",
  },
  {
    id: "hunar-tailoring",
    title: "Hunar Tailoring Course — Batch 3",
    description: "Free 3-month tailoring course for 30 women in Korangi. Includes sewing machine kit and market linkage support.",
    raised: 150000,
    goal: 300000,
    supporters: 89,
    daysLeft: 28,
    href: "/campaigns/hunar-tailoring",
    image: "/images/campaigns/hunar-tailoring.jpg",
    category: "Hunar",
    categoryColor: "bg-navy-100 text-navy-700",
  },
] as const;

export const FEATURED_CAMPAIGN = CAMPAIGNS[0];

// ============================================
// TESTIMONIALS
// ============================================

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  image: string;
  programme?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Amir Hassan",
    role: "Monthly Donor",
    location: "DHA, Karachi",
    quote: "I've never seen a charity this transparent. Every donation I make gets a receipt with a Donation ID, and I can track exactly which family received my ration bag. That's trust earned.",
    image: "/images/testimonials/amir.jpg",
    programme: "Ration",
  },
  {
    id: "t2",
    name: "Dr. Sanaullah",
    role: "Volunteer Doctor",
    location: "Lyari, Karachi",
    quote: "The Dastarkhwan kitchen serves fresh, nutritious food with dignity. No lines that shame people — just a warm meal and respect. I bring my medical students here to see how charity should work.",
    image: "/images/testimonials/sanaullah.jpg",
    programme: "Dastarkhwan",
  },
  {
    id: "t3",
    name: "Ayesha's Father",
    role: "Taleem Beneficiary Family",
    location: "Korangi, Karachi",
    quote: "My daughter got into NED University but we couldn't afford the fees. TSF paid the full semester directly to the university. The challan is on their website. Ayesha is now in her 2nd year, Computer Science.",
    image: "/images/testimonials/ayesha-father.jpg",
    programme: "Taleem",
  },
  {
    id: "t4",
    name: "Fatima Bibi",
    role: "Hunar Graduate",
    location: "Korangi, Karachi",
    quote: "The tailoring course gave me a sewing machine and skills. Now I stitch clothes for neighbours and earn Rs 15,000/month from home. My children go to school. This changed our life.",
    image: "/images/testimonials/fatima.jpg",
    programme: "Hunar",
  },
] as const;

// ============================================
// STORIES (Beneficiary stories for Impact/Stories page)
// ============================================

export interface Story {
  id: string;
  name: string;
  area: string;
  programme: string;
  before: string;
  after: string;
  image: string;
  consent: boolean;
  donationId: string;
}

export const STORIES: Story[] = [
  {
    id: "s1",
    name: "Ayesha",
    area: "Lyari, Karachi",
    programme: "Taleem",
    before: "Could not pay college fees",
    after: "Now in 2nd year, Computer Science at NED",
    image: "/images/stories/ayesha.jpg",
    consent: true,
    donationId: "TSF-20261209-0042",
  },
  {
    id: "s2",
    name: "Muhammad Ali",
    area: "Korangi, Karachi",
    programme: "Hunar",
    before: "Unemployed after matric",
    after: "Running mobile repair shop, earning Rs 22,000/month",
    image: "/images/stories/ali.jpg",
    consent: true,
    donationId: "TSF-20261115-0018",
  },
  {
    id: "s3",
    name: "Razia Begum",
    area: "Ibrahim Hyderi, Karachi",
    programme: "Ration",
    before: "Widow, 4 children, no steady income",
    after: "Monthly ration bag covers 80% of food needs",
    image: "/images/stories/razia.jpg",
    consent: true,
    donationId: "TSF-20261020-0055",
  },
  {
    id: "s4",
    name: "Daily wage workers",
    area: "Lyari Dastarkhwan",
    programme: "Dastarkhwan",
    before: "Skipping meals on low-income days",
    after: "Guaranteed hot meal every day at 1 PM",
    image: "/images/stories/dastarkhwan-group.jpg",
    consent: true,
    donationId: "TSF-20261201-0001",
  },
] as const;

// ============================================
// NEWS / UPDATES
// ============================================

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  href: string;
  image: string;
  category: string;
}

export const NEWS: NewsItem[] = [
  {
    id: "n1",
    title: "TSF Community Kitchen Opens in Lyari",
    date: "2026-12-05",
    excerpt: "Our first Dastarkhwan kitchen began serving daily meals to 50 people. Every meal is photographed and logged.",
    href: "/news/lyari-kitchen-opens",
    image: "/images/news/lyari-kitchen.jpg",
    category: "Programme Launch",
  },
  {
    id: "n2",
    title: "Ramadan 2027 Ration Drive Announced",
    date: "2026-11-28",
    excerpt: "Targeting 200 families with monthly ration bags. Early donations matched by anonymous donor up to Rs 500,000.",
    href: "/news/ramadan-2027-ration",
    image: "/images/news/ramadan-ration.jpg",
    category: "Campaign",
  },
  {
    id: "n3",
    title: "Third Hunar Tailoring Batch Graduates",
    date: "2026-11-15",
    excerpt: "30 women completed the 3-month course. 18 already earning through home-based stitching work.",
    href: "/news/hunar-batch3-graduation",
    image: "/images/news/hunar-graduation.jpg",
    category: "Impact",
  },
] as const;

// ============================================
// FAQ
// ============================================

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "How does TSF ensure my donation reaches the right people?",
    answer: "Every donation gets a unique Donation ID. You can track it on our Track page — see when it was received, allocated to a programme, and distributed/paid. For Taleem, the university challan is published. For Ration, delivery photos with recipient signatures are uploaded.",
    category: "Transparency",
  },
  {
    question: "Can I donate Zakat specifically?",
    answer: "Yes. We maintain a completely separate Zakat ledger and bank account. Zakat funds are only used for Zakat-eligible recipients (verified through our survey process). Zakat never mixes with Sadqa or General funds.",
    category: "Donations",
  },
  {
    question: "How do you verify families for Ration support?",
    answer: "Our field team conducts door-to-door surveys collecting: CNIC copies, utility bills, family composition, income assessment, and home condition photos. A verification committee reviews each case. Approved families are re-verified every 6 months.",
    category: "Programmes",
  },
  {
    question: "What happens after a Hunar student graduates?",
    answer: "Graduates receive a toolkit (sewing machine, laptop, beauty kit, etc.) and 3 months of market linkage support: job interview prep, micro-enterprise setup guidance, and access to our buyer network for orders.",
    category: "Programmes",
  },
  {
    question: "Can I visit TSF projects in person?",
    answer: "Yes. We welcome donor visits by appointment. Contact us at +92 300 0000000 to schedule a visit to our kitchen, ration distribution, or training center. We believe seeing is believing.",
    category: "General",
  },
] as const;

// ============================================
// MONEY USAGE (Illustrative until audit)
// ============================================

export const MONEY_USAGE_SEGMENTS = [
  {
    name: "Programmes (Dastarkhwan, Ration, Taleem, Hunar)",
    share: 85,
    color: "bg-sky-600",
  },
  {
    name: "Operations (staff, rent, transport, utilities)",
    share: 10,
    color: "bg-navy-600",
  },
  {
    name: "Fundraising & Admin",
    share: 5,
    color: "bg-gray-400",
  },
] as const;

// ============================================
// TRUST INDICATORS
// ============================================

export const TRUST_INDICATORS = [
  { label: "Trust Registration No.", status: "verified" },
  { label: "NTN (Tax Number)", status: "verified" },
  { label: "Sindh Charity Commission", status: "pending" },
  { label: "Bank Account Verified", status: "verified" },
  { label: "Audit: In Process", status: "pending" },
] as const;

// ============================================
// ZAKAT CALCULATOR
// ============================================

export const NISAB_VALUES = {
  goldPerTola: 0,
  silverPerTola: 0,
  lastUpdated: "2026-12-09",
} as const;

// ============================================
// API CONFIGURATION
// ============================================

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
  timeout: 30000,
  retryAttempts: 3,
} as const;

// ============================================
// ANALYTICS & TRACKING
// ============================================

export const ANALYTICS = {
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  hotjarId: process.env.NEXT_PUBLIC_HOTJAR_ID || "",
} as const;

// ============================================
// FEATURE FLAGS
// ============================================

export const FEATURES = {
  donationsEnabled: process.env.NEXT_PUBLIC_DONATIONS_ENABLED === "true",
  chatEnabled: process.env.NEXT_PUBLIC_CHAT_ENABLED === "true",
  zakatCalculatorEnabled: true,
  darkModeEnabled: false,
  volunteerSignupEnabled: true,
  applyFormEnabled: true,
} as const;

// ============================================
// VALIDATION LIMITS
// ============================================

export const VALIDATION = {
  minDonationAmount: 100,
  maxDonationAmount: 10000000,
  maxCustomAmountLength: 10,
  phonePattern: /^\+?92\d{10}$/,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  donationIdPattern: /^TSF-\d{8}-[A-Z0-9]{4}$/,
  applicationIdPattern: /^TSF-APP-\d{8}-[A-Z0-9]{4}$/,
} as const;

// ============================================
// UI CONSTANTS
// ============================================

export const UI = {
  headerHeight: "64px",
  stickyBarHeight: "64px",
  maxContentWidth: "80rem",
  borderRadius: "0.75rem",
  transitionDuration: "200ms",
  zIndex: {
    header: 50,
    mobileMenu: 51,
    stickyBar: 100,
    modal: 200,
    toast: 300,
  },
} as const;

// ============================================
// LANGUAGES (English Only)
// ============================================

export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", nativeName: "English", dir: "ltr" },
] as const;

export const DEFAULT_LANGUAGE = "en" as const;

// ============================================
// SEO DEFAULTS
// ============================================

export const SEO_DEFAULTS = {
  title: APP_CONFIG.name,
  description: APP_CONFIG.description,
  ogType: "website",
  twitterCard: "summary_large_image",
  robots: "index, follow",
} as const;

// ============================================
// TYPE EXPORTS
// ============================================

export type Programme = (typeof PROGRAMMES)[number];
export type NavItem = (typeof NAV_ITEMS)[number];
export type DonationCause = (typeof DONATION_CAUSES)[number];
export type FundType = (typeof FUND_TYPES)[number];
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
export type ImpactStat = (typeof IMPACT_STATS)[number];
export type Language = (typeof SUPPORTED_LANGUAGES)[number]["code"];
export type BankAccount = (typeof BANK_ACCOUNTS)[number];