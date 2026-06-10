import { getToken } from "@/lib/auth";

const BASE_URL = "https://omc.msgly.ng/api/v1";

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
  const data: ApiResponse<T> = await res.json();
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
  return authFetch("/announcements", {
    method: "POST",
    body: JSON.stringify({ title, content }),
  });
}
