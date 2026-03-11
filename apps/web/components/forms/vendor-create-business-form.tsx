"use client";

import { useState } from "react";

import type { Category } from "@/lib/categories";
import { createBusiness } from "@/lib/businesses";

export function VendorCreateBusinessForm({ categories }: { categories: Category[] }) {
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
    state: "MD",
    zip_code: "",
  });
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  function updateField(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const token = window.localStorage.getItem("harambee_token") || "";
      if (!token) {
        throw new Error("Missing auth token. Sign in first and store the token locally.");
      }

      await createBusiness(
        {
          ...form,
          category_id: form.category_id || undefined,
        },
        token,
      );

      setStatus("Business created successfully.");
      setForm({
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
        state: "MD",
        zip_code: "",
      });
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Failed to create business.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 16 }}>
      <input
        placeholder="Business name"
        value={form.name}
        onChange={(e) => updateField("name", e.target.value)}
        required
      />

      <select value={form.category_id} onChange={(e) => updateField("category_id", e.target.value)}>
        <option value="">Select category</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      <input
        placeholder="Short description"
        value={form.short_description}
        onChange={(e) => updateField("short_description", e.target.value)}
        required
      />

      <textarea
        placeholder="Long description"
        value={form.long_description}
        onChange={(e) => updateField("long_description", e.target.value)}
        rows={5}
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <input
          placeholder="Phone number"
          value={form.phone_number}
          onChange={(e) => updateField("phone_number", e.target.value)}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <input
          placeholder="Website URL"
          value={form.website_url}
          onChange={(e) => updateField("website_url", e.target.value)}
        />
        <input
          placeholder="WhatsApp number"
          value={form.whatsapp_number}
          onChange={(e) => updateField("whatsapp_number", e.target.value)}
        />
      </div>

      <input
        placeholder="Location text"
        value={form.location_text}
        onChange={(e) => updateField("location_text", e.target.value)}
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        <input placeholder="City" value={form.city} onChange={(e) => updateField("city", e.target.value)} />
        <input placeholder="State" value={form.state} onChange={(e) => updateField("state", e.target.value)} />
        <input
          placeholder="ZIP Code"
          value={form.zip_code}
          onChange={(e) => updateField("zip_code", e.target.value)}
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create business"}
      </button>

      {status ? <p style={{ margin: 0 }}>{status}</p> : null}
    </form>
  );
}