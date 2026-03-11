const serverApiUrl = process.env.API_URL || "http://api:8000";
const publicApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const API_URL = typeof window === "undefined" ? serverApiUrl : publicApiUrl;

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}