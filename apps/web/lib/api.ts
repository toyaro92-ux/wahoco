const serverApiUrl = process.env.API_URL || "http://api:8000";
const publicApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const API_URL =
  typeof window === "undefined" ? serverApiUrl : publicApiUrl;

const TOKEN_KEY = "harambee_access_token";

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setAccessToken(token: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearAccessToken(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  auth?: boolean;
};

async function apiRequest<T>(
  path: string,
  { method = "GET", body, auth = false }: RequestOptions = {},
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (auth) {
    const token = getAccessToken();
    if (!token) {
      throw new Error("No access token found");
    }
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    let message = `API request failed: ${response.status}`;
    try {
      const errorData = await response.json();
      if (errorData?.detail) {
        message =
          typeof errorData.detail === "string"
            ? errorData.detail
            : JSON.stringify(errorData.detail);
      }
    } catch {
      // ignore JSON parse errors for non-JSON responses
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function apiGet<T>(path: string, auth = false): Promise<T> {
  return apiRequest<T>(path, { method: "GET", auth });
}

export async function apiPost<T>(
  path: string,
  body: unknown,
  auth = false,
): Promise<T> {
  return apiRequest<T>(path, { method: "POST", body, auth });
}

export type LoginResponse = {
  access_token: string;
  token_type: string;
  role: "member" | "vendor" | "admin";
};

export type CurrentUser = {
  id: string;
  email: string;
  status: string;
};

export async function login(email: string, password: string): Promise<LoginResponse> {
  return apiPost<LoginResponse>("/api/v1/auth/login", { email, password });
}

export async function getCurrentUser(): Promise<CurrentUser> {
  return apiGet<CurrentUser>("/api/v1/auth/me", true);
}