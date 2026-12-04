import { getReferralSubmission } from "./partner-referral";
import axios, {
  AxiosInstance,
} from "axios";
import {
  Code,
  Palette,
  Brain,
  FileText,
  Users,
  Briefcase,
  Database,
  Settings,
  Search,
  Megaphone,
  Video,
  UserCheck,
} from "lucide-react";

// const API_BASE_URL = "http://localhost:7700/api/v1";
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:7700/api/v1";

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  pay: string;
  featured?: boolean;
  urgent?: boolean;
  verified?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  type: string;
  postedAt: string;
  description: string;
}

export interface Category {
  id: string;
  title: string;
  desc: string;
  tag: string;
  count: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const categories: Category[] = [
  {
    id: "1",
    title: "Marketing & Growth",
    desc: "Scale your reach with experts in social media, content, and paid ads.",
    tag: "Marketing",
    count: "390+ Experts",
    icon: Megaphone,
  },
  {
    id: "2",
    title: "Graphic Design",
    desc: "Senior designers specialized in branding, SaaS UI/UX, and complex workflows.",
    tag: "Design",
    count: "420+ Experts",
    icon: Palette,
  },
  {
    id: "3",
    title: "Video Editing",
    desc: "Professional editors for high-impact social content and brand storytelling.",
    tag: "Creative",
    count: "215+ Experts",
    icon: Video,
  },
  {
    id: "4",
    title: "Web Development",
    desc: "Expert React, Node, and Full-stack developers for your core product.",
    tag: "Development",
    count: "850+ Experts",
    icon: Code,
  },
  {
    id: "5",
    title: "Virtual Assistance",
    desc: "Efficient operational support to manage growth and executive tasks.",
    tag: "Operations",
    count: "310+ Experts",
    icon: UserCheck,
  },
  {
    id: "6",
    title: "Backend Engineering",
    desc: "Robust Node.js, Python, and Go developers for scalable systems.",
    tag: "Development",
    count: "620+ Experts",
    icon: Database,
  },
  {
    id: "7",
    title: "Data Science",
    desc: "AI and Machine Learning experts to drive your data-led decisions.",
    tag: "Science",
    count: "250+ Experts",
    icon: Brain,
  },
  {
    id: "8",
    title: "Product Management",
    desc: "Strategic product leaders to guide your roadmap and execution.",
    tag: "Management",
    count: "280+ Experts",
    icon: Briefcase,
  },
  {
    id: "9",
    title: "Legal & Compliance",
    desc: "Specialized legal talent for cross-border operations and SaaS.",
    tag: "Legal",
    count: "120+ Experts",
    icon: FileText,
  },
  {
    id: "10",
    title: "Human Resources",
    desc: "People operations and talent acquisition experts.",
    tag: "HR",
    count: "210+ Experts",
    icon: Users,
  },
  {
    id: "11",
    title: "DevOps & Infrastructure",
    desc: "Cloud infrastructure and CI/CD automation specialists.",
    tag: "Infrastructure",
    count: "340+ Experts",
    icon: Settings,
  },
  {
    id: "12",
    title: "Sales & Account Management",
    desc: "Results-driven sales professionals for global markets.",
    tag: "Sales",
    count: "450+ Experts",
    icon: Search,
  },
];

export const jobs: Job[] = [
  {
    id: "j1",
    title: "Senior Marketing Manager",
    company: "GrowthFlow US",
    location: "Remote",
    pay: "$3.0k-$4.5k/month",
    featured: true,
    icon: Megaphone,
    category: "Marketing",
    type: "Full-time",
    postedAt: "2 hours ago",
    description: "Lead our performance marketing efforts for the US market...",
  },
  {
    id: "j2",
    title: "Creative Video Editor",
    company: "Vivid Content",
    location: "Remote",
    pay: "$2.5k-$3.5k/month",
    urgent: true,
    icon: Video,
    category: "Creative",
    type: "Full-time",
    postedAt: "1 day ago",
    description:
      "Join our fast-paced creative team to produce viral video content...",
  },
  {
    id: "j3",
    title: "Full Stack Engineer",
    company: "Kairos Partner Role",
    location: "Remote",
    pay: "$4.0k-$5.5k/month",
    verified: true,
    icon: Code,
    category: "Development",
    type: "Contract",
    postedAt: "3 days ago",
    description: "Join a high-growth startup as a lead frontend engineer...",
  },
  {
    id: "j4",
    title: "Executive Virtual Assistant",
    company: "Nexus Partners",
    location: "U.S. Hours",
    pay: "$1.5k-$2.5k/month",
    icon: UserCheck,
    category: "Operations",
    type: "Full-time",
    postedAt: "5 hours ago",
    description: "Provide high-level support to US-based executives...",
  },
  {
    id: "j5",
    title: "Product Designer",
    company: "SaaS Growth Co.",
    location: "Remote",
    pay: "$2.8k-$4.1k/month",
    icon: Palette,
    category: "Design",
    type: "Full-time",
    postedAt: "4 days ago",
    description:
      "We are looking for a Product Designer to join our growing team...",
  },
  {
    id: "j6",
    title: "Backend Developer (Node.js)",
    company: "FinTech Solutions",
    location: "Remote (EMEA)",
    pay: "$4.0k-$6.0k/month",
    icon: Database,
    category: "Development",
    type: "Full-time",
    postedAt: "1 week ago",
    description: "Help build the future of cross-border payments in Africa...",
  },
];

export async function getCategories() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return categories;
}

export async function getJobs() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return jobs;
}

export interface ApiResponse<T> {
  message: string;
  data?: T;
}

export interface BusinessRequestInput {
  fullName: string;
  workEmail: string;
  company?: string;
  selectedTalentId?: string;
  subject: string;
  message: string;
  attachments: File[];
}

export interface BusinessRequestResult {
  requestId: string;
  customerSuccessHandoff: boolean;
}

export interface ParsedSowDictation {
  transcript: string;
  subject: string;
  message: string;
  warnings: string[];
  aiEnhanced: boolean;
}

export async function parseSowDictation(
  audio: Blob,
): Promise<ParsedSowDictation> {
  const formData = new FormData();
  const extension = audio.type.includes("mp4")
    ? "m4a"
    : audio.type.includes("ogg")
      ? "ogg"
      : "webm";
  formData.append("audio", audio, `sow-dictation.${extension}`);
  const response = await apiClient.post<ApiResponse<ParsedSowDictation>>(
    "/business-inquiries/parse-dictation",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } },
  );
  if (!response.data.data) throw new Error("No SOW draft returned");
  return response.data.data;
}

export async function parseSowTranscript(
  transcript: string,
): Promise<ParsedSowDictation> {
  const response = await apiClient.post<ApiResponse<ParsedSowDictation>>(
    "/business-inquiries/parse-transcript",
    { transcript },
  );
  if (!response.data.data) throw new Error("No SOW draft returned");
  return response.data.data;
}

export async function submitBusinessRequest(
  input: BusinessRequestInput,
): Promise<ApiResponse<BusinessRequestResult>> {
  const formData = new FormData();
  formData.append("fullName", input.fullName);
  formData.append("workEmail", input.workEmail);
  formData.append("company", input.company || "");
  if (input.selectedTalentId) {
    formData.append("selectedTalentId", input.selectedTalentId);
  }
  formData.append("subject", input.subject);
  formData.append("message", input.message);
  const referral = await getReferralSubmission();
  if (referral.referralToken) formData.append("referralToken", referral.referralToken);
  if (referral.referralPartner) formData.append("referralPartner", referral.referralPartner);
  input.attachments.forEach((file) => formData.append("attachments", file));

  const response = await apiClient.post(
    "/business-inquiries/requests",
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
    },
  );
  return response.data;
}

export async function submitBusinessEnquiry(input: Omit<BusinessRequestInput, "attachments" | "selectedTalentId">) {
  const response = await apiClient.post("/business-inquiries/enquiries", {
    ...input,
    ...await getReferralSubmission(),
  });
  return response.data;
}

export interface CallBookingInput {
  fullName: string;
  workEmail: string;
  company?: string;
  projectSummary: string;
  scheduledFor: string;
  timezone: string;
}

export interface CallBookingResult {
  bookingId: string;
  scheduledFor: string;
  timezone: string;
  customerSuccessHandoff: boolean;
}

export async function scheduleCustomerSuccessCall(
  input: CallBookingInput,
): Promise<ApiResponse<CallBookingResult>> {
  const response = await apiClient.post(
    "/business-inquiries/call-bookings",
    { ...input, ...await getReferralSubmission() },
  );
  return response.data;
}

export interface PublicJob {
  id: string;
  slug?: string;
  title: string;
  companyName: string;
  companyLogo?: string;
  locationType: string;
  location?: string;
  type: string;
  experienceLevel: string;
  compensation?: string;
  description: string;
  skills: string[];
  createdAt: string;
  applicationCloseDate?: string;
}

export interface PublicTalentUser {
  id: string;
  skillSet: { title: string }[];
  isKycDone?: boolean;
  verifiedRoles?: string[];
}

export interface PublicTalent {
  id: string;
  firstName: string;
  lastName: string;
  bio?: string;
  skills?: string[];
  jobTitles: string[];
  experienceLevel: string;
  employmentType: string;
  jobRole: string;
  location?: string;
  profilePicture?: string;
  user?: PublicTalentUser;
}

export interface PaginatedResponse<T> {
  message: string;
  data: T[];
  pagination: {
    total: number;
    pageNo: number;
    pageSize: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

export interface PublicLandingStats {
  totalJobs: number;
  totalTalents: number;
  categories: Record<string, number>;
}

export async function getPublicLandingStats(): Promise<
  ApiResponse<PublicLandingStats>
> {
  const response = await apiClient.get(`/default/public-landing-stats`);
  return response.data;
}

export interface GetPublicJobsParams {
  search?: string;
  locationType?: string;
  jobType?: string;
  experienceLevel?: string;
  skills?: string;
  country?: string;
  page?: number;
  limit?: number;
}

export interface GetPublicTalentsParams {
  search?: string;
  skills?: string;
  jobTitles?: string;
  experienceLevel?: string;
  locationPreference?: string;
  jobTypePreference?: string;
  region?: string;
  skillVerified?: boolean;
  page?: number;
  limit?: number;
}

export async function getPublicJobs(
  params?: GetPublicJobsParams,
): Promise<PaginatedResponse<PublicJob>> {
  const response = await apiClient.get(`/default/public-jobs`, { params });
  return response.data;
}

export async function getPublicTalents(
  params?: GetPublicTalentsParams,
): Promise<PaginatedResponse<PublicTalent>> {
  const response = await apiClient.get(`/default/public-talents`, { params });
  return response.data;
}

export async function getTalentById(
  talentId: string,
): Promise<ApiResponse<PublicTalent>> {
  const response = await apiClient.get(`/default/public-talents/${talentId}`);
  return response.data;
}

export async function getPublicJobBySlug(
  slug: string,
): Promise<ApiResponse<PublicJob>> {
  const response = await apiClient.get(`/opportunity/public/${slug}`);
  return response.data;
}

export type BlogStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  coverImage?: string | null;
  tags: string[];
  contentHtml: string;
  contentText?: string | null;
  status?: BlogStatus;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  author?: {
    id: string;
    email: string;
    profile?: {
      firstName?: string;
      lastName?: string;
      profilePicture?: string;
    };
  } | null;
}

export async function getPublicBlogs(params?: {
  page?: number;
  limit?: number;
  query?: string;
}): Promise<ApiResponse<BlogPost[]>> {
  const response = await apiClient.get(`/blogs`, { params });
  return response.data;
}

export async function getPublicBlogBySlug(
  slug: string,
): Promise<ApiResponse<BlogPost>> {
  const response = await apiClient.get(`/blogs/${slug}`);
  return response.data;
}

export type PaymentProvider = "stripe" | "paystack" | "flutterwave";

export interface InitializePaymentRequest {
  provider: PaymentProvider;
  amount: number;
  currency: string;
  email: string;
  reference?: string;
  callbackUrl?: string;
  description?: string;
  metadata?: Record<string, unknown>;
}

export async function initializePayment(
  data: InitializePaymentRequest,
): Promise<
  ApiResponse<{
    provider: PaymentProvider;
    reference: string;
    authorizationUrl: string;
  }>
> {
  const response = await apiClient.post(`/payments/initialize`, data);
  return response.data;
}

export async function verifyPayment(
  provider: PaymentProvider,
  reference: string,
): Promise<
  ApiResponse<{
    provider: PaymentProvider;
    reference: string;
    status: string;
    paid: boolean;
  }>
> {
  const response = await apiClient.get(
    `/payments/${provider}/verify/${reference}`,
  );
  return response.data;
}
