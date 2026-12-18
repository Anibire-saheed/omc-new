import { getToken, clearToken } from "@/lib/auth";

const API_UPSTREAM = "https://omc.msgly.ng/api/v1";
// In the browser, call our own server proxy to avoid backend CORS restrictions.
// On the server (SSR), call the upstream API directly.
const BASE_URL = typeof window === "undefined" ? API_UPSTREAM : "/api/backend";

// ── Types ────────────────────────────────────────────────────────────────────

export interface LoginResponse {
  statusCode: number;
  message?: string;
  data?: {
    accessToken: string;
    refreshToken: string;
    user: { id: string; username: string };
  };
}

export interface ApiResponse<T = unknown> {
  statusCode: number;
  message?: string;
  data?: T;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  createdAt?: string;
  created_at?: string;
  updatedAt?: string;
}

export interface PaginatedAnnouncements {
  items: Announcement[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

async function authFetch<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<{ ok: boolean; status: number; data: ApiResponse<T> }> {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  let data: ApiResponse<T>;
  try {
    data = await res.json();
  } catch {
    data = { statusCode: res.status, message: res.statusText } as ApiResponse<T>;
  }

  if (res.status === 401) {
    clearToken();
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/sign-in")) {
      window.location.href = "/sign-in";
    }
  }

  return { ok: res.ok, status: res.status, data };
}

// ── Auth ─────────────────────────────────────────────────────────────────────

export async function login(
  username: string,
  password: string
): Promise<{ ok: boolean; status: number; data: LoginResponse }> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data: LoginResponse = await res.json();
  return { ok: res.ok, status: res.status, data };
}

// ── Announcements ────────────────────────────────────────────────────────────

export async function createAnnouncement(title: string, content: string) {
  return authFetch<Announcement>("/announcements", {
    method: "POST",
    body: JSON.stringify({ title, content }),
  });
}

export async function updateAnnouncement(
  id: string,
  payload: { title: string; content: string }
) {
  return authFetch<Announcement>(`/announcements/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export async function deleteAnnouncement(id: string) {
  return authFetch<null>(`/announcements/${id}`, { method: "DELETE" });
}

export async function getAnnouncement(id: string) {
  return authFetch<Announcement>(`/announcements/${id}`, { method: "GET" });
}

export async function listAnnouncements(params: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<PaginatedAnnouncements> {
  const qs = new URLSearchParams();
  if (params.page) qs.set("page", String(params.page));
  if (params.limit) qs.set("limit", String(params.limit));
  if (params.search) qs.set("search", params.search);

  const { ok, data } = await authFetch<unknown>(
    `/announcements${qs.toString() ? `?${qs.toString()}` : ""}`,
    { method: "GET" }
  );

  if (!ok) {
    throw new Error(data.message ?? "Failed to load announcements");
  }

  // Tolerate multiple response shapes
  const raw = data.data as
    | Announcement[]
    | {
        meta?: { total?: number; page?: number; limit?: number; totalPages?: number };
        items?: Announcement[];
        data?: Announcement[];
        results?: Announcement[];
        total?: number;
        totalItems?: number;
        totalCount?: number;
        count?: number;
        totalPages?: number;
        pages?: number;
        page?: number;
        currentPage?: number;
        limit?: number;
        perPage?: number;
        pageSize?: number;
      }
    | undefined;

  let items: Announcement[] = [];
  let total = 0;
  let page = params.page ?? 1;
  let limit = params.limit ?? 10;
  let totalPages = 1;

  if (Array.isArray(raw)) {
    items = raw;
    total = raw.length;
    totalPages = 1;
  } else if (raw) {
    items = raw.items ?? raw.data ?? raw.results ?? [];
    total = raw.meta?.total ?? raw.total ?? raw.totalItems ?? raw.totalCount ?? raw.count ?? items.length;
    page = raw.meta?.page ?? raw.page ?? raw.currentPage ?? page;
    limit = raw.meta?.limit ?? raw.limit ?? raw.perPage ?? raw.pageSize ?? limit;
    totalPages = raw.meta?.totalPages ?? raw.totalPages ?? raw.pages ?? Math.max(1, Math.ceil(total / Math.max(limit, 1)));
  }

  return { items, total, page, limit, totalPages };
}

// ── Media ────────────────────────────────────────────────────────────────────

export interface Media {
  id: string;
  title: string;
  youtubeUrl: string;
  description?: string;
  category?: string;
  speaker?: string;
  createdAt?: string;
  created_at?: string;
  updatedAt?: string;
}

export interface MediaPayload {
  title: string;
  youtubeUrl: string;
  description?: string;
}

export interface PaginatedMedia {
  items: Media[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function createMedia(payload: MediaPayload) {
  return authFetch<Media>("/media", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateMedia(id: string, payload: MediaPayload) {
  return authFetch<Media>(`/media/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export async function deleteMedia(id: string) {
  return authFetch<null>(`/media/${id}`, { method: "DELETE" });
}

export async function getMedia(id: string) {
  return authFetch<Media>(`/media/${id}`, { method: "GET" });
}

export async function listMedia(params: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<PaginatedMedia> {
  const qs = new URLSearchParams();
  if (params.page) qs.set("page", String(params.page));
  if (params.limit) qs.set("limit", String(params.limit));
  if (params.search) qs.set("search", params.search);

  const { ok, data } = await authFetch<unknown>(
    `/media${qs.toString() ? `?${qs.toString()}` : ""}`,
    { method: "GET" }
  );

  if (!ok) {
    throw new Error(data.message ?? "Failed to load media");
  }

  const raw = data.data as
    | Media[]
    | {
        meta?: { total?: number; page?: number; limit?: number; totalPages?: number };
        items?: Media[];
        data?: Media[];
        results?: Media[];
        total?: number;
        totalItems?: number;
        totalCount?: number;
        count?: number;
        totalPages?: number;
        pages?: number;
        page?: number;
        currentPage?: number;
        limit?: number;
        perPage?: number;
        pageSize?: number;
      }
    | undefined;

  let items: Media[] = [];
  let total = 0;
  let page = params.page ?? 1;
  let limit = params.limit ?? 10;
  let totalPages = 1;

  if (Array.isArray(raw)) {
    items = raw;
    total = raw.length;
    totalPages = 1;
  } else if (raw) {
    items = raw.items ?? raw.data ?? raw.results ?? [];
    total = raw.meta?.total ?? raw.total ?? raw.totalItems ?? raw.totalCount ?? raw.count ?? items.length;
    page = raw.meta?.page ?? raw.page ?? raw.currentPage ?? page;
    limit = raw.meta?.limit ?? raw.limit ?? raw.perPage ?? raw.pageSize ?? limit;
    totalPages = raw.meta?.totalPages ?? raw.totalPages ?? raw.pages ?? Math.max(1, Math.ceil(total / Math.max(limit, 1)));
  }

  return { items, total, page, limit, totalPages };
}

// ── Messages (Contact Requests) ──────────────────────────────────────────────

export interface Message {
  id: string;
  name?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  phoneNumber?: string;
  subject?: string;
  message?: string;
  content?: string;
  isRead?: boolean;
  read?: boolean;
  createdAt?: string;
  created_at?: string;
  updatedAt?: string;
}

export interface PaginatedMessages {
  items: Message[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function getMessage(id: string) {
  return authFetch<Message>(`/messages/${id}`, { method: "GET" });
}

export async function markMessageRead(id: string) {
  return authFetch<Message>(`/messages/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ isRead: true }),
  });
}

export async function deleteMessage(id: string) {
  return authFetch<null>(`/messages/${id}`, { method: "DELETE" });
}

export async function listMessages(params: {
  page?: number;
  limit?: number;
  search?: string;
  isRead?: boolean;
}): Promise<PaginatedMessages> {
  const qs = new URLSearchParams();
  if (params.page) qs.set("page", String(params.page));
  if (params.limit) qs.set("limit", String(params.limit));
  if (params.search) qs.set("search", params.search);
  if (typeof params.isRead === "boolean") qs.set("isRead", String(params.isRead));

  const { ok, data } = await authFetch<unknown>(
    `/messages${qs.toString() ? `?${qs.toString()}` : ""}`,
    { method: "GET" }
  );

  if (!ok) {
    throw new Error(data.message ?? "Failed to load messages");
  }

  const raw = data.data as
    | Message[]
    | {
        items?: Message[];
        data?: Message[];
        results?: Message[];
        total?: number;
        totalItems?: number;
        totalCount?: number;
        count?: number;
        totalPages?: number;
        pages?: number;
        page?: number;
        currentPage?: number;
        limit?: number;
        perPage?: number;
        pageSize?: number;
      }
    | undefined;

  let items: Message[] = [];
  let total = 0;
  let page = params.page ?? 1;
  let limit = params.limit ?? 10;
  let totalPages = 1;

  if (Array.isArray(raw)) {
    items = raw;
    total = raw.length;
  } else if (raw) {
    items = raw.items ?? raw.data ?? raw.results ?? [];
    total = raw.total ?? raw.totalItems ?? raw.totalCount ?? raw.count ?? items.length;
    page = raw.page ?? raw.currentPage ?? page;
    limit = raw.limit ?? raw.perPage ?? raw.pageSize ?? limit;
    totalPages = raw.totalPages ?? raw.pages ?? Math.max(1, Math.ceil(total / Math.max(limit, 1)));
  } else {
    totalPages = 1;
  }
  if (!raw || Array.isArray(raw)) {
    totalPages = Math.max(1, Math.ceil(total / Math.max(limit, 1)));
  }

  return { items, total, page, limit, totalPages };
}

// ── Public: Send Message ─────────────────────────────────────────────────────

export interface SendMessagePayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

export async function sendMessage(payload: SendMessagePayload) {
  const res = await fetch(`${BASE_URL}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  let data: ApiResponse;
  try {
    data = await res.json();
  } catch {
    data = { statusCode: res.status, message: res.statusText };
  }
  return { ok: res.ok, status: res.status, data };
}

// ── Members ──────────────────────────────────────────────────────────────────

export interface Member {
  id: string;
  memberId?: string;
  fullName: string;
  gender?: string;
  dateOfBirth?: string;
  maritalStatus?: string;
  phoneNumber?: string;
  emailAddress?: string;
  residentialAddress?: string;
  occupation?: string;
  highestEducationalQualification?: string;
  emergencyContactFullName?: string;
  emergencyContactRelationship?: string;
  emergencyContactPhoneNumber?: string;
  createdAt?: string;
  created_at?: string;
  updatedAt?: string;
}

export interface RegisterMemberPayload {
  fullName: string;
  gender: string;
  dateOfBirth: string;
  maritalStatus: string;
  phoneNumber: string;
  emailAddress: string;
  residentialAddress: string;
  occupation: string;
  highestEducationalQualification: string;
  emergencyContactFullName: string;
  emergencyContactRelationship: string;
  emergencyContactPhoneNumber: string;
}

export interface PaginatedMembers {
  items: Member[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function registerMember(payload: RegisterMemberPayload) {
  const res = await fetch(`${BASE_URL}/members`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  let data: ApiResponse<Member>;
  try {
    data = await res.json();
  } catch {
    data = { statusCode: res.status, message: res.statusText };
  }
  return { ok: res.ok, status: res.status, data };
}

export async function getMember(id: string) {
  return authFetch<Member>(`/members/${id}`, { method: "GET" });
}

export async function listMembers(params: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<PaginatedMembers> {
  const qs = new URLSearchParams();
  if (params.page) qs.set("page", String(params.page));
  if (params.limit) qs.set("limit", String(params.limit));
  if (params.search) qs.set("search", params.search);

  const { ok, data } = await authFetch<unknown>(
    `/members${qs.toString() ? `?${qs.toString()}` : ""}`,
    { method: "GET" }
  );

  if (!ok) {
    throw new Error(data.message ?? "Failed to load members");
  }

  const raw = data.data as
    | Member[]
    | {
        meta?: { total?: number; page?: number; limit?: number; totalPages?: number };
        items?: Member[];
        data?: Member[];
        results?: Member[];
        total?: number;
        totalItems?: number;
        totalCount?: number;
        count?: number;
        totalPages?: number;
        pages?: number;
        page?: number;
        currentPage?: number;
        limit?: number;
        perPage?: number;
        pageSize?: number;
      }
    | undefined;

  let items: Member[] = [];
  let total = 0;
  let page = params.page ?? 1;
  let limit = params.limit ?? 10;
  let totalPages = 1;

  if (Array.isArray(raw)) {
    items = raw;
    total = raw.length;
  } else if (raw) {
    items = raw.items ?? raw.data ?? raw.results ?? [];
    total = raw.meta?.total ?? raw.total ?? raw.totalItems ?? raw.totalCount ?? raw.count ?? items.length;
    page = raw.meta?.page ?? raw.page ?? raw.currentPage ?? page;
    limit = raw.meta?.limit ?? raw.limit ?? raw.perPage ?? raw.pageSize ?? limit;
    totalPages = raw.meta?.totalPages ?? raw.totalPages ?? raw.pages ?? Math.max(1, Math.ceil(total / Math.max(limit, 1)));
  }
  if (!raw || Array.isArray(raw)) {
    totalPages = Math.max(1, Math.ceil(total / Math.max(limit, 1)));
  }

  return { items, total, page, limit, totalPages };
}

