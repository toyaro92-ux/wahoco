import { API_URL } from "@/lib/api";

export type Category = {
  id: string;
  name: string;
  slug: string;
  category_type: string;
};

export async function getBusinessCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/api/v1/categories?category_type=business`, {
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Failed to load categories");
  return response.json();
}