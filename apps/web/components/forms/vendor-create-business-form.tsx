"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { apiPost } from "@/lib/api";
import type { Category } from "@/lib/categories";

type BusinessCreateResponse = {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  city: string | null;
  state: string | null;
  is_verified: boolean;
};

export function VendorCreateBusinessForm({
  categories,
}: {
  categories: Category[];
}) {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    category_id: "",
    short_description: "",
    long_description: "",
    phone_number: "",
    email: "",
    website_url: "",
    whatsapp_number: "",
    location_text: "",
    city: "",
    state: "",
    zip_code: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateField(name: string, value: string) {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        name: form.name,
        category_id: form.category_id || null,
        short_description: form.short_description,
        long_description: form.long_description || null,
        phone_number: form.phone_number || null,
        email: form.email || null,
        website_url: form.website_url || null,
        whatsapp_number: form.whatsapp_number || null,
        location_text: form.location_text || null,
        city: form.city || null,
        state: form.state || null,
        zip_code: form.zip_code || null,
      };

      const result = await apiPost<BusinessCreateResponse>(
        "/api/v1/businesses/",
        payload,
        true,
      );

      router.push(`/businesses/${result.slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create business");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: 16,
        maxWidth: 720,
      }}
    >
      <div>
        <label htmlFor="name" style={{ display: "block", marginBottom: 8 }}>
          Business name
        </label>
        <input
          id="name"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          required
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </div>

      <div>
        <label htmlFor="category_id" style={{ display: "block", marginBottom: 8 }}>
          Category
        </label>
        <select
          id="category_id"
          value={form.category_id}
          onChange={(e) => updateField("category_id", e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        >
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="short_description"
          style={{ display: "block", marginBottom: 8 }}
        >
          Short description
        </label>
        <input
          id="short_description"
          value={form.short_description}
          onChange={(e) => updateField("short_description", e.target.value)}
          required
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </div>

      <div>
        <label
          htmlFor="long_description"
          style={{ display: "block", marginBottom: 8 }}
        >
          Long description
        </label>
        <textarea
          id="long_description"
          value={form.long_description}
          onChange={(e) => updateField("long_description", e.target.value)}
          rows={5}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </div>

      <div>
        <label htmlFor="phone_number" style={{ display: "block", marginBottom: 8 }}>
          Phone number
        </label>
        <input
          id="phone_number"
          value={form.phone_number}
          onChange={(e) => updateField("phone_number", e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </div>

      <div>
        <label htmlFor="email" style={{ display: "block", marginBottom: 8 }}>
          Business email
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </div>

      <div>
        <label htmlFor="website_url" style={{ display: "block", marginBottom: 8 }}>
          Website URL
        </label>
        <input
          id="website_url"
          value={form.website_url}
          onChange={(e) => updateField("website_url", e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </div>

      <div>
        <label
          htmlFor="whatsapp_number"
          style={{ display: "block", marginBottom: 8 }}
        >
          WhatsApp number
        </label>
        <input
          id="whatsapp_number"
          value={form.whatsapp_number}
          onChange={(e) => updateField("whatsapp_number", e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </div>

      <div>
        <label
          htmlFor="location_text"
          style={{ display: "block", marginBottom: 8 }}
        >
          Location text
        </label>
        <input
          id="location_text"
          value={form.location_text}
          onChange={(e) => updateField("location_text", e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label htmlFor="city" style={{ display: "block", marginBottom: 8 }}>
            City
          </label>
          <input
            id="city"
            value={form.city}
            onChange={(e) => updateField("city", e.target.value)}
            style={{
              width: "100%",
              padding: 12,
              border: "1px solid #ccc",
              borderRadius: 8,
            }}
          />
        </div>

        <div>
          <label htmlFor="state" style={{ display: "block", marginBottom: 8 }}>
            State
          </label>
          <input
            id="state"
            value={form.state}
            onChange={(e) => updateField("state", e.target.value)}
            style={{
              width: "100%",
              padding: 12,
              border: "1px solid #ccc",
              borderRadius: 8,
            }}
          />
        </div>
      </div>

      <div>
        <label htmlFor="zip_code" style={{ display: "block", marginBottom: 8 }}>
          ZIP code
        </label>
        <input
          id="zip_code"
          value={form.zip_code}
          onChange={(e) => updateField("zip_code", e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        />
      </div>

      {error ? (
        <div
          style={{
            padding: 12,
            borderRadius: 8,
            background: "#ffe5e5",
            color: "#8a1c1c",
            border: "1px solid #f3b3b3",
          }}
        >
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        style={{
          padding: "12px 16px",
          borderRadius: 8,
          border: "none",
          background: "#111",
          color: "#fff",
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? "Creating business..." : "Create business"}
      </button>
    </form>
  );
}