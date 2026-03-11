import { API_URL } from "@/lib/api";

export type BusinessCardItem = {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  city?: string | null;
  state?: string | null;
  is_verified: boolean;
};

export type BusinessDetail = BusinessCardItem & {
  long_description?: string | null;
  phone_number?: string | null;
  email?: string | null;
  website_url?: string | null;
  whatsapp_number?: string | null;
  location_text?: string | null;
  average_rating: number;
  total_reviews: number;
  total_views: number;
  logo_url?: string | null;
  category_id?: string | null;
};

export type BusinessCreatePayload = {
  name: string;
  category_id?: string;
  short_description: string;
  long_description?: string;
  phone_number?: string;
  email?: string;
  website_url?: string;
  whatsapp_number?: string;
  location_text?: string;
  city?: string;
  state?: string;
  zip_code?: string;
};

export async function getBusinesses(params?: {
  search?: string;
  city?: string;
  state?: string;
  category_id?: string;
  verified_only?: boolean;
}): Promise<BusinessCardItem[]> {
  const query = new URLSearchParams();
  if (params?.search) query.set("search", params.search);
  if (params?.city) query.set("city", params.city);
  if (params?.state) query.set("state", params.state);
  if (params?.category_id) query.set("category_id", params.category_id);
  if (params?.verified_only) query.set("verified_only", "true");

  const response = await fetch(`${API_URL}/api/v1/businesses?${query.toString()}`, {
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Failed to load businesses");
  return response.json();
}

export async function getBusiness(slug: string): Promise<BusinessDetail> {
  const response = await fetch(`${API_URL}/api/v1/businesses/${slug}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to load business");
  return response.json();
}

export async function createBusiness(payload: BusinessCreatePayload, token: string) {
  const response = await fetch(`${API_URL}/api/v1/businesses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || "Failed to create business");
  }

  return response.json();
}