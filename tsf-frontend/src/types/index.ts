/**
 * TSF Website - TypeScript Types
 * Centralized type definitions for the entire application
 */

// ============================================
// BASE TYPES
// ============================================

export type Language = "en" | "ur";
export type Direction = "ltr" | "rtl";

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// TRANSLATION TYPES
// ============================================

export interface TranslationKeys {
  nav: Record<string, string>;
  common: Record<string, string>;
  home: Record<string, string>;
  about: Record<string, string>;
  programmes: Record<string, string>;
  donate: Record<string, string>;
  track: Record<string, string>;
  apply: Record<string, string>;
  volunteer: Record<string, string>;
  transparency: Record<string, string>;
  zakatCalculator: Record<string, string>;
  impact: Record<string, string>;
  stories: Record<string, string>;
  campaigns: Record<string, string>;
  footer: Record<string, string>;
}

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: Direction;
}

// ============================================
// PROGRAMME TYPES
// ============================================

export interface Programme {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  color: "teal" | "amber";
  href: string;
  costPerUnit: number;
  unitLabel: string;
  longDescription?: string;
  eligibility?: string[];
  documentsRequired?: string[];
  processSteps?: string[];
  faq?: Array<{ question: string; answer: string }>;
}

export interface ProgrammeDetail extends Programme {
  monthlyStats?: {
    month: string;
    value: number;
  }[];
  stories?: Story[];
  gallery?: string[];
}

// ============================================
// DONATION TYPES
// ============================================

export type FundType = "zakat" | "sadqa" | "general";
export type Frequency = "one-time" | "monthly";
export type PaymentMethod = "card" | "jazzcash" | "easypaisa" | "bank_transfer" | "cash";
export type DonationCause = "dastarkhwan" | "ration" | "taleem" | "hunar" | "zakat";

export interface DonationFormData {
  cause: DonationCause;
  amount: number;
  frequency: Frequency;
  fundType: FundType;
  donorName: string;
  donorPhone: string;
  donorEmail: string;
  isAnonymous: boolean;
  paymentMethod: PaymentMethod;
}

export interface DonationRequest extends DonationFormData {
  id: string;
  status: "pending" | "processing" | "completed" | "failed" | "refunded";
  transactionId?: string;
  receiptNumber?: string;
  receiptUrl?: string;
  allocatedProgramme?: string;
  allocatedAt?: string;
  distributedAt?: string;
  proofUrl?: string;
}

export interface DonationResponse {
  success: boolean;
  donationId: string;
  transactionId?: string;
  redirectUrl?: string;
  message?: string;
}

export interface DonationTracking {
  donationId: string;
  status: DonationRequest["status"];
  timeline: TrackingEvent[];
  amount: number;
  cause: DonationCause;
  fundType: FundType;
  createdAt: string;
}

export interface TrackingEvent {
  id: string;
  status: "received" | "allocated" | "distributed" | "proof" | "thank_you";
  title: string;
  description: string;
  date: string;
  proofUrl?: string;
  isCompleted: boolean;
}

// ============================================
// CAMPAIGN TYPES
// ============================================

export interface Campaign {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  raised: number;
  goal: number;
  supporters: number;
  daysLeft: number;
  startDate: string;
  endDate: string;
  image: string;
  gallery?: string[];
  isActive: boolean;
  isFeatured: boolean;
  programmeId?: string;
  fundType: FundType;
  updates?: CampaignUpdate[];
}

export interface CampaignUpdate {
  id: string;
  campaignId: string;
  title: string;
  content: string;
  date: string;
  image?: string;
}

// ============================================
// STORY TYPES
// ============================================

export interface Story {
  id: string;
  slug: string;
  name: string;
  area: string;
  programme: string;
  programmeId: string;
  before: string;
  after: string;
  fullStory: string;
  image: string;
  consent: boolean;
  isPublished: boolean;
  publishedAt: string;
  donationId?: string;
  tags?: string[];
}

// ============================================
// IMPACT TYPES
// ============================================

export interface ImpactStat {
  key: string;
  label: string;
  value: string | number;
  period: string;
  trend?: "up" | "down" | "stable";
  trendValue?: number;
}

export interface MonthlyImpact {
  month: string;
  meals: number;
  rationBags: number;
  feesPaid: number;
  hunarEnrolled: number;
  hunarEarning: number;
}

export interface AnnualReport {
  year: number;
  pdfUrl: string;
  summary: string;
  highlights: string[];
  financials: {
    totalDonations: number;
    zakatReceived: number;
    sadqaReceived: number;
    programmeSpending: number;
    operationalSpending: number;
  };
  impact: MonthlyImpact[];
}

// ============================================
// APPLICATION TYPES
// ============================================

export type ApplicationType = "ration" | "taleem" | "hunar";

export interface ApplicationFormData {
  type: ApplicationType;
  fullName: string;
  cnic: string;
  phone: string;
  email?: string;
  address: string;
  area: string;
  familyMembers: number;
  monthlyIncome: number;
  // Ration specific
  rationReason?: string;
  // Taleem specific
  studentName?: string;
  institution?: string;
  course?: string;
  semester?: string;
  feeAmount?: number;
  feeChallan?: File;
  // Hunar specific
  courseInterest?: string;
  educationLevel?: string;
  currentEmployment?: string;
  // Documents (stored separately, not in form data)
  cnicCopy?: File;
  incomeProof?: File;
  utilityBill?: File;
}

// Input type for validation (without File objects)
export interface ApplicationFormInput {
  type: ApplicationType;
  fullName: string;
  cnic: string;
  phone: string;
  email?: string;
  address: string;
  area: string;
  familyMembers: number;
  monthlyIncome: number;
  rationReason?: string;
  studentName?: string;
  institution?: string;
  course?: string;
  semester?: string;
  feeAmount?: number;
  courseInterest?: string;
  educationLevel?: string;
  currentEmployment?: string;
}

export interface Application {
  id: string;
  applicationId: string;
  type: ApplicationType;
  status: "submitted" | "under_review" | "approved" | "rejected" | "waitlisted";
  submittedAt: string;
  reviewedAt?: string;
  decidedAt?: string;
  formData: ApplicationFormData;
  notes?: string;
  assignedTo?: string;
}

// ============================================
// VOLUNTEER TYPES
// ============================================

export type VolunteerRole =
  | "kitchen"
  | "distribution"
  | "teaching"
  | "verification"
  | "fundraising"
  | "media"
  | "medical";

export interface VolunteerFormData {
  fullName: string;
  phone: string;
  email: string;
  area: string;
  skills: string[];
  availability: "weekday" | "weekend" | "both";
  preferredRoles: VolunteerRole[];
  motivation: string;
  emergencyContact: string;
}

export interface Volunteer {
  id: string;
  volunteerId: string;
  formData: VolunteerFormData;
  status: "pending" | "approved" | "active" | "inactive";
  joinedAt: string;
  lastActiveAt?: string;
  hoursContributed: number;
}

// ============================================
// ZAKAT CALCULATOR TYPES
// ============================================

export interface ZakatAssets {
  cash: number;
  goldTola: number;
  silverTola: number;
  businessAssets: number;
  investments: number;
  receivables: number;
  other: number;
}

export interface ZakatCalculationResult {
  totalAssets: number;
  nisabValue: number;
  isEligible: boolean;
  zakatDue: number;
  breakdown: {
    cash: number;
    gold: number;
    silver: number;
    business: number;
    investments: number;
    receivables: number;
    other: number;
  };
  calculatedAt: string;
  nisabSource: string;
  nisabDate: string;
}

// ============================================
// NEWS/BLOG TYPES
// ============================================

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  category: "update" | "campaign" | "story" | "announcement" | "media";
  tags: string[];
  isPublished: boolean;
  isFeatured: boolean;
}

// ============================================
// FAQ TYPES
// ============================================

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "general" | "donations" | "zakat" | "programmes" | "volunteer" | "apply" | "transparency";
  order: number;
  isPublished: boolean;
}

// ============================================
// CONTACT TYPES
// ============================================

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmission extends ContactFormData {
  id: string;
  submittedAt: string;
  status: "new" | "in_progress" | "resolved";
  assignedTo?: string;
}

// ============================================
// NEWSLETTER TYPES
// ============================================

export interface NewsletterSubscription {
  id: string;
  emailOrPhone: string;
  language: Language;
  source: string;
  subscribedAt: string;
  confirmedAt?: string;
  isActive: boolean;
}

// Input type for validation (without server-generated fields)
export interface NewsletterSubscriptionInput {
  emailOrPhone: string;
  language: Language;
  source: string;
}

// ============================================
// USER/AUTH TYPES (for future admin dashboard)
// ============================================

export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor" | "viewer" | "donor";
  isActive: boolean;
  createdAt: string;
  lastLoginAt?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ============================================
// FORM VALIDATION TYPES
// ============================================

export interface FieldError {
  field: string;
  message: string;
}

export interface FormState<T> {
  values: T;
  errors: FieldError[];
  touched: Record<keyof T, boolean>;
  isSubmitting: boolean;
  isSubmitted: boolean;
  submitError?: string;
}

// ============================================
// UI TYPES
// ============================================

export interface Toast {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export interface DropdownItem {
  label: string;
  value: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}

// ============================================
// ERROR TYPES
// ============================================

export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(message: string, public fieldErrors: FieldError[]) {
    super(message, "VALIDATION_ERROR", 400);
    this.name = "ValidationError";
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`, "NOT_FOUND", 404);
    this.name = "NotFoundError";
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, "UNAUTHORIZED", 401);
    this.name = "UnauthorizedError";
  }
}

export class PaymentError extends AppError {
  constructor(message: string, public provider: string, public providerError?: unknown) {
    super(message, "PAYMENT_ERROR", 402);
    this.name = "PaymentError";
  }
}

// ============================================
// HOOK RETURN TYPES
// ============================================

export interface UseLanguageReturn extends LanguageContextType {}

export interface UseDonationReturn {
  donate: (data: DonationFormData) => Promise<DonationResponse>;
  isLoading: boolean;
  error: Error | null;
}

export interface UseTrackingReturn {
  track: (donationId: string) => Promise<DonationTracking>;
  isLoading: boolean;
  error: Error | null;
}

export interface UseZakatCalculatorReturn {
  calculate: (assets: ZakatAssets) => Promise<ZakatCalculationResult>;
  isLoading: boolean;
  error: Error | null;
  nisabValue: number;
}