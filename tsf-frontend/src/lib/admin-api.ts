import { API_CONFIG } from "@/lib/constants";

export type UserRole = "admin" | "staff" | "volunteer" | "donor";

export interface AuthUserProfile {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  isActive?: boolean;
  createdAt: string;
}

export interface AdminOverviewResponse {
  kpis: {
    totalDonationsCount: number;
    pendingDonationsCount: number;
    verifiedDonationsPkr: number;
    totalPledgedPkr: number;
    sponsorshipsCount: number;
    activeSponsorshipsPkr: number;
    pendingApplicationsCount: number;
    openConcernsCount: number;
    newContactsCount: number;
    pendingVolunteersCount: number;
    newsletterCount: number;
    teamCount: number;
  };
  ledgers: {
    zakat: { totalPkr: number; count: number };
    sadqa: { totalPkr: number; count: number };
    general: { totalPkr: number; count: number };
  };
  recentDonations: Array<{
    donationId: string;
    donorName: string;
    amountPkr: number;
    cause: string;
    fundType: string;
    status: string;
    createdAt: string;
  }>;
}

export interface AdminDonation {
  id: string;
  donationId: string;
  cause: string;
  fundType: string;
  frequency: string;
  amountPkr: number;
  paymentMethod: string;
  status: string;
  bankAccountTag: string;
  donorName: string;
  donorPhone: string;
  donorEmail: string;
  isAnonymous: boolean;
  transactionRef?: string | null;
  slipProofUrl?: string | null;
  receiptNumber?: string | null;
  allocatedProgramme?: string | null;
  fieldProofUrl?: string | null;
  adminNotes?: string | null;
  verifiedAt?: string | null;
  createdAt: string;
  timeline: Array<{
    id: string;
    stage: string;
    title: string;
    description: string;
    proofUrl?: string | null;
    isCompleted: boolean;
    occurredAt: string;
  }>;
}

export interface AdminSponsorship {
  id: string;
  sponsorshipId: string;
  donorName: string;
  donorPhone: string;
  donorEmail: string;
  frequency: string;
  durationMonths: number;
  fundType: string;
  totalAmountPkr: number;
  paymentMethod: string;
  status: string;
  assignedFamilyCode?: string | null;
  adminNotes?: string | null;
  createdAt: string;
  items: Array<{
    id: string;
    packageCode: string;
    packageLabel: string;
    unitPricePkr: number;
    quantity: number;
    subtotalPkr: number;
  }>;
}

export interface AdminContactMessage {
  id: string;
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  adminNotes?: string | null;
  repliedAt?: string | null;
  createdAt: string;
}

export interface AdminConcern {
  id: string;
  referenceId: string;
  isAnonymous: boolean;
  reporterName?: string | null;
  reporterContact?: string | null;
  category: string;
  donationRef?: string | null;
  details: string;
  status: string;
  resolutionSummary?: string | null;
  createdAt: string;
}

export interface AdminApplication {
  id: string;
  applicationId: string;
  type: string;
  status: string;
  fullName: string;
  cnic: string;
  phone: string;
  email?: string | null;
  address: string;
  area: string;
  familyMembers: number;
  monthlyIncome: number;
  rationReason?: string | null;
  studentName?: string | null;
  institution?: string | null;
  course?: string | null;
  semester?: string | null;
  feeAmountPkr?: number | null;
  courseInterest?: string | null;
  educationLevel?: string | null;
  fieldSurveyNotes?: string | null;
  createdAt: string;
}

export interface AdminVolunteer {
  id: string;
  volunteerId: string;
  fullName: string;
  phone: string;
  email: string;
  area: string;
  skills: string[];
  availability: string;
  preferredRoles: string[];
  motivation: string;
  emergencyContact: string;
  status: string;
  adminNotes?: string | null;
  createdAt: string;
}

export interface AdminNewsletterSubscriber {
  id: string;
  emailOrPhone: string;
  channel: string;
  language: string;
  source: string;
  isActive: boolean;
  subscribedAt: string;
}

export interface AdminPaginated<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

const TOKEN_KEY = "tsf_token";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function clearStoredToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {}),
  };

  const res = await fetch(`${API_CONFIG.baseUrl}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 204) {
    return undefined as T;
  }

  let body: Record<string, unknown> = {};
  try {
    body = await res.json();
  } catch {
    // Non-JSON body
  }

  if (!res.ok) {
    const errObj = body.error as
      | { code?: string; message?: string; details?: Record<string, string[]> }
      | undefined;
    const firstDetail = errObj?.details
      ? Object.values(errObj.details).flat()[0]
      : undefined;
    const msg = firstDetail || errObj?.message || `HTTP ${res.status}`;
    const err = new Error(msg) as Error & { status?: number; code?: string };
    err.status = res.status;
    err.code = errObj?.code;
    throw err;
  }

  return body as T;
}

export const adminApi = {
  // Auth
  async login(email: string, password: string): Promise<{ user: AuthUserProfile; token: string }> {
    const result = await request<{ user: AuthUserProfile; token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setStoredToken(result.token);
    return result;
  },

  async me(): Promise<{ user: AuthUserProfile }> {
    return request<{ user: AuthUserProfile }>("/api/auth/me");
  },

  async logout(): Promise<void> {
    try {
      await request<void>("/api/auth/logout", { method: "POST" });
    } finally {
      clearStoredToken();
    }
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<{ success: true }> {
    return request<{ success: true }>("/api/auth/password", {
      method: "PATCH",
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },

  // Overview
  getOverview(): Promise<AdminOverviewResponse> {
    return request<AdminOverviewResponse>("/api/admin/overview");
  },

  // Donations
  listDonations(params?: {
    page?: number;
    limit?: number;
    status?: string;
    fundType?: string;
    search?: string;
  }): Promise<AdminPaginated<AdminDonation>> {
    const qs = new URLSearchParams();
    if (params?.page) qs.set("page", String(params.page));
    if (params?.limit) qs.set("limit", String(params.limit));
    if (params?.status) qs.set("status", params.status);
    if (params?.fundType) qs.set("fundType", params.fundType);
    if (params?.search) qs.set("search", params.search);
    return request<AdminPaginated<AdminDonation>>(`/api/admin/donations?${qs.toString()}`);
  },

  updateDonation(
    donationId: string,
    payload: {
      status: "pending" | "processing" | "completed" | "failed" | "refunded";
      allocatedProgramme?: string;
      fieldProofUrl?: string;
      adminNotes?: string;
      timelineEvent?: {
        stage: "received" | "allocated" | "distributed" | "proof" | "thank_you";
        title: string;
        description: string;
        proofUrl?: string;
      };
    }
  ): Promise<{ success: boolean; donation: AdminDonation }> {
    return request(`/api/admin/donations/${encodeURIComponent(donationId)}/status`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  // Sponsorships
  listSponsorships(page = 1, limit = 50): Promise<AdminPaginated<AdminSponsorship>> {
    return request(`/api/admin/sponsorships?page=${page}&limit=${limit}`);
  },

  updateSponsorship(
    sponsorshipId: string,
    payload: {
      status?: "pledged" | "active" | "paused" | "completed" | "cancelled";
      assignedFamilyCode?: string;
      adminNotes?: string;
    }
  ): Promise<{ success: boolean; sponsorship: AdminSponsorship }> {
    return request(`/api/admin/sponsorships/${encodeURIComponent(sponsorshipId)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  // Contacts & Accountability Concerns
  listContacts(page = 1, limit = 50): Promise<AdminPaginated<AdminContactMessage>> {
    return request(`/api/admin/contacts?page=${page}&limit=${limit}`);
  },

  updateContact(
    referenceId: string,
    payload: { status: "new" | "in_progress" | "resolved"; adminNotes?: string }
  ) {
    return request(`/api/admin/contacts/${encodeURIComponent(referenceId)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  listConcerns(page = 1, limit = 50): Promise<AdminPaginated<AdminConcern>> {
    return request(`/api/admin/concerns?page=${page}&limit=${limit}`);
  },

  updateConcern(
    referenceId: string,
    payload: { status: "open" | "investigating" | "resolved"; resolutionSummary?: string }
  ) {
    return request(`/api/admin/concerns/${encodeURIComponent(referenceId)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  // Applications & Volunteers
  listApplications(page = 1, limit = 50): Promise<AdminPaginated<AdminApplication>> {
    return request(`/api/admin/applications?page=${page}&limit=${limit}`);
  },

  reviewApplication(
    applicationId: string,
    payload: {
      status: "submitted" | "under_review" | "approved" | "rejected" | "waitlisted";
      fieldSurveyNotes?: string;
    }
  ) {
    return request(`/api/admin/applications/${encodeURIComponent(applicationId)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  listVolunteers(page = 1, limit = 50): Promise<AdminPaginated<AdminVolunteer>> {
    return request(`/api/admin/volunteers?page=${page}&limit=${limit}`);
  },

  updateVolunteer(
    volunteerId: string,
    payload: { status: "pending" | "approved" | "active" | "inactive"; adminNotes?: string }
  ) {
    return request(`/api/admin/volunteers/${encodeURIComponent(volunteerId)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  // Newsletter
  listNewsletter(page = 1, limit = 100): Promise<AdminPaginated<AdminNewsletterSubscriber>> {
    return request(`/api/admin/newsletter?page=${page}&limit=${limit}`);
  },

  // Impact & Nisab (ADMIN only)
  upsertMonthlyImpact(payload: {
    monthKey: string;
    monthLabel: string;
    mealsServed: number;
    rationBags: number;
    feesPaid: number;
    hunarEnrolled: number;
    hunarEarning: number;
    zakatInPkr: number;
    sadqaInPkr: number;
    generalInPkr: number;
    programmeSpendPkr: number;
    operationalSpendPkr: number;
    isPublished: boolean;
  }) {
    return request("/api/admin/impact/monthly", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  upsertNisab(payload: {
    goldPerTolaPkr: number;
    silverPerTolaPkr: number;
    effectiveDate: string;
    source: string;
  }) {
    return request("/api/admin/zakat/nisab", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },

  // Team & Admin Access (ADMIN only)
  listUsers(): Promise<{ data: AuthUserProfile[] }> {
    return request("/api/admin/users");
  },

  createUser(payload: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role: UserRole;
  }): Promise<{ success: boolean; user: AuthUserProfile }> {
    return request("/api/admin/users", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  updateUser(
    userId: string,
    payload: { role?: UserRole; isActive?: boolean; name?: string }
  ): Promise<{ success: boolean; user: AuthUserProfile }> {
    return request(`/api/admin/users/${encodeURIComponent(userId)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
};
