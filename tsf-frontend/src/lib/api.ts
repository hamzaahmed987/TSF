/**
 * TSF Website - API Client
 * Centralized API communication with proper error handling
 */

import { API_CONFIG } from "@/lib/constants";
import type {
  ApiResponse,
  PaginatedResponse,
  DonationFormData,
  DonationResponse,
  DonationTracking,
  Campaign,
  Story,
  MonthlyImpact,
  AnnualReport,
  ApplicationFormData,
  Application,
  VolunteerFormData,
  Volunteer,
  ZakatAssets,
  ZakatCalculationResult,
  NewsArticle,
  FAQ,
  ContactFormData,
  NewsletterSubscription,
} from "@/types";

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string,
    public details?: Record<string, string[]>
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorData: { error?: { code: string; message: string; details?: Record<string, string[]> } } = {};
    try {
      errorData = await response.json();
    } catch {
      // Ignore JSON parse errors
    }

    throw new ApiError(
      errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`,
      response.status,
      errorData.error?.code || "API_ERROR",
      errorData.error?.details
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeout = API_CONFIG.timeout
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
    return response;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError("Request timeout", 408, "TIMEOUT");
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

function getAuthHeaders(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("tsf_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export interface LiveBankAccount {
  tag: string;
  fundType: "zakat" | "sadqa" | "general";
  title: string;
  bank: string;
  accountNumber: string;
  iban: string;
  branch: string;
}

export interface CreateDonationPayload {
  cause: "dastarkhwan" | "ration" | "taleem" | "hunar" | "zakat";
  amount: number;
  frequency: "one-time" | "monthly";
  fundType: "zakat" | "sadqa" | "general";
  donorName: string;
  donorPhone: string;
  donorEmail?: string;
  isAnonymous?: boolean;
  paymentMethod: "card" | "jazzcash" | "easypaisa" | "bank_transfer" | "cash";
  transactionRef?: string;
}

export interface LiveDonationResponse {
  success: boolean;
  donationId: string;
  status: string;
  amount: number;
  cause: string;
  fundType: string;
  frequency: string;
  bankAccount: LiveBankAccount;
  message?: string;
}

export interface CreateSponsorshipPayload {
  items: Array<{
    packageCode:
      | "full_family"
      | "ration_bag"
      | "orphan_support"
      | "taleem_student"
      | "hunar_trainee"
      | "dastarkhwan_table";
    quantity: number;
  }>;
  frequency: "monthly" | "one-time";
  durationMonths: 1 | 3 | 6 | 12;
  fundType: "zakat" | "sadqa" | "general";
  paymentMethod?: "card" | "jazzcash" | "easypaisa" | "bank_transfer" | "cash";
  donorName: string;
  donorPhone: string;
  donorEmail?: string;
  isAnonymous?: boolean;
}

export interface LiveSponsorshipResponse {
  success: boolean;
  sponsorshipId: string;
  status: string;
  frequency: string;
  durationMonths: number;
  fundType: string;
  monthlyTotalPkr: number;
  totalAmountPkr: number;
  bankAccount: LiveBankAccount;
  message?: string;
}

export interface LiveContactPayload {
  name: string;
  phone?: string;
  email?: string;
  subject:
    | "general"
    | "donations"
    | "zakat"
    | "programmes"
    | "volunteer"
    | "apply"
    | "transparency"
    | "complaint"
    | "media"
    | "other";
  message: string;
}

export interface LiveConcernPayload {
  isAnonymous: boolean;
  reporterName?: string;
  reporterContact?: string;
  category:
    | "donation_tracking"
    | "field_conduct"
    | "financial_query"
    | "beneficiary_fairness"
    | "other";
  donationRef?: string;
  details: string;
}

export interface LiveNisabResponse {
  goldPerTola: number;
  silverPerTola: number;
  goldNisabPkr: number;
  silverNisabPkr: number;
  date: string;
  source?: string;
}

export const api = {
  // ============================================
  // DONATIONS & TRACKING
  // ============================================

  async createDonation(data: CreateDonationPayload | DonationFormData): Promise<LiveDonationResponse> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/donations`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<LiveDonationResponse>(response);
  },

  async trackDonation(donationId: string): Promise<DonationTracking> {
    const response = await fetchWithTimeout(
      `${API_CONFIG.baseUrl}/api/track/${encodeURIComponent(donationId.trim())}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<DonationTracking>(response);
  },

  async attachDonationProof(
    donationId: string,
    payload: { transactionRef?: string; slipProofUrl?: string; donorEmail?: string; donorPhone?: string }
  ): Promise<{ success: boolean; donationId: string; status: string; message: string }> {
    const response = await fetchWithTimeout(
      `${API_CONFIG.baseUrl}/api/donations/${encodeURIComponent(donationId.trim())}/proof`,
      {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      }
    );
    return handleResponse(response);
  },

  // ============================================
  // SPONSORSHIPS
  // ============================================

  async createSponsorship(data: CreateSponsorshipPayload): Promise<LiveSponsorshipResponse> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/sponsorships`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<LiveSponsorshipResponse>(response);
  },

  async getSponsorship(sponsorshipId: string): Promise<LiveSponsorshipResponse> {
    const response = await fetchWithTimeout(
      `${API_CONFIG.baseUrl}/api/sponsorships/${encodeURIComponent(sponsorshipId.trim())}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<LiveSponsorshipResponse>(response);
  },

  async getDonation(donationId: string): Promise<DonationTracking> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/donations/${donationId}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<DonationTracking>(response);
  },

  async getDonationHistory(page = 1, limit = 10): Promise<PaginatedResponse<DonationTracking>> {
    const response = await fetchWithTimeout(
      `${API_CONFIG.baseUrl}/api/donations?page=${page}&limit=${limit}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<PaginatedResponse<DonationTracking>>(response);
  },

  // ============================================
  // CAMPAIGNS
  // ============================================

  async getCampaigns(params?: {
    page?: number;
    limit?: number;
    active?: boolean;
    featured?: boolean;
  }): Promise<PaginatedResponse<Campaign>> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set("page", params.page.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.active !== undefined) searchParams.set("active", params.active.toString());
    if (params?.featured !== undefined) searchParams.set("featured", params.featured.toString());

    const response = await fetchWithTimeout(
      `${API_CONFIG.baseUrl}/api/campaigns?${searchParams.toString()}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<PaginatedResponse<Campaign>>(response);
  },

  async getCampaign(slug: string): Promise<Campaign> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/campaigns/${slug}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Campaign>(response);
  },

  // ============================================
  // STORIES
  // ============================================

  async getStories(params?: {
    page?: number;
    limit?: number;
    programmeId?: string;
    featured?: boolean;
  }): Promise<PaginatedResponse<Story>> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set("page", params.page.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.programmeId) searchParams.set("programmeId", params.programmeId);
    if (params?.featured !== undefined) searchParams.set("featured", params.featured.toString());

    const response = await fetchWithTimeout(
      `${API_CONFIG.baseUrl}/api/stories?${searchParams.toString()}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<PaginatedResponse<Story>>(response);
  },

  async getStory(slug: string): Promise<Story> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/stories/${slug}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Story>(response);
  },

  // ============================================
  // IMPACT
  // ============================================

  async getImpactStats(): Promise<{ stats: MonthlyImpact[]; latest: MonthlyImpact }> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/impact/stats`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  async getMonthlyImpact(): Promise<MonthlyImpact[]> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/impact/monthly`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<MonthlyImpact[]>(response);
  },

  async getAnnualReport(year?: number): Promise<AnnualReport> {
    const url = year
      ? `${API_CONFIG.baseUrl}/api/impact/annual-report/${year}`
      : `${API_CONFIG.baseUrl}/api/impact/annual-report/latest`;
    const response = await fetchWithTimeout(url, { headers: getAuthHeaders() });
    return handleResponse<AnnualReport>(response);
  },

  // ============================================
  // APPLICATIONS
  // ============================================

  async submitApplication(data: ApplicationFormData): Promise<{ applicationId: string }> {
    // Convert FormData for file uploads
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value instanceof File) {
        formData.append(key, value);
      } else if (Array.isArray(value)) {
        value.forEach((v) => formData.append(`${key}[]`, v));
      } else if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });

    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/applications`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: formData,
    });
    return handleResponse<{ applicationId: string }>(response);
  },

  async getApplication(applicationId: string): Promise<Application> {
    const response = await fetchWithTimeout(
      `${API_CONFIG.baseUrl}/api/applications/${applicationId}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<Application>(response);
  },

  // ============================================
  // VOLUNTEERS
  // ============================================

  async submitVolunteer(data: VolunteerFormData): Promise<{ volunteerId: string }> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/volunteers`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<{ volunteerId: string }>(response);
  },

  // ============================================
  // ZAKAT CALCULATOR
  // ============================================

  async calculateZakat(assets: ZakatAssets): Promise<ZakatCalculationResult> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/zakat/calculate`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(assets),
    });
    return handleResponse<ZakatCalculationResult>(response);
  },

  async getNisabValue(): Promise<LiveNisabResponse> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/zakat/nisab`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<LiveNisabResponse>(response);
  },

  // ============================================
  // NEWS
  // ============================================

  async getNews(params?: {
    page?: number;
    limit?: number;
    category?: string;
    featured?: boolean;
  }): Promise<PaginatedResponse<NewsArticle>> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set("page", params.page.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.category) searchParams.set("category", params.category);
    if (params?.featured !== undefined) searchParams.set("featured", params.featured.toString());

    const response = await fetchWithTimeout(
      `${API_CONFIG.baseUrl}/api/news?${searchParams.toString()}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<PaginatedResponse<NewsArticle>>(response);
  },

  async getNewsArticle(slug: string): Promise<NewsArticle> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/news/${slug}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<NewsArticle>(response);
  },

  // ============================================
  // FAQ
  // ============================================

  async getFAQs(category?: string): Promise<FAQ[]> {
    const searchParams = new URLSearchParams();
    if (category) searchParams.set("category", category);

    const response = await fetchWithTimeout(
      `${API_CONFIG.baseUrl}/api/faq?${searchParams.toString()}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<FAQ[]>(response);
  },

  // ============================================
  // CONTACT & ACCOUNTABILITY CONCERNS
  // ============================================

  async submitContact(data: LiveContactPayload | ContactFormData): Promise<{ id: string; message?: string }> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/contact`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<{ id: string; message?: string }>(response);
  },

  async submitConcern(data: LiveConcernPayload): Promise<{ id: string; status: string; message?: string }> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/concerns`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<{ id: string; status: string; message?: string }>(response);
  },

  // ============================================
  // NEWSLETTER
  // ============================================

  async subscribeNewsletter(
    emailOrPhone: string,
    language: "en" | "ur",
    source: string
  ): Promise<NewsletterSubscription> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/newsletter`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ emailOrPhone, language, source }),
    });
    return handleResponse<NewsletterSubscription>(response);
  },

  // ============================================
  // PROGRAMMES
  // ============================================

  async getProgrammes(): Promise<ApiResponse<unknown[]>> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/programmes`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<ApiResponse<unknown[]>>(response);
  },

  async getProgramme(id: string): Promise<ApiResponse<unknown>> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/programmes/${id}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<ApiResponse<unknown>>(response);
  },

  // ============================================
  // HEALTH CHECK
  // ============================================

  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    const response = await fetchWithTimeout(`${API_CONFIG.baseUrl}/api/health`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// ============================================
// ERROR HANDLING HELPERS
// ============================================

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.details) {
      const firstFieldErrors = Object.values(error.details).flat();
      if (firstFieldErrors.length > 0) {
        return firstFieldErrors[0];
      }
    }
    return error.message;
  }
  if (error instanceof Error) {
    if (error.message === "Failed to fetch") {
      return "Unable to reach TSF server. Please ensure the backend API is running.";
    }
    return error.message;
  }
  return "An unexpected error occurred";
}

export function getErrorDetails(error: unknown): Record<string, string[]> | undefined {
  if (isApiError(error)) {
    return error.details;
  }
  return undefined;
}