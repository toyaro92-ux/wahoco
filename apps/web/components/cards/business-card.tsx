import type { BusinessCardItem } from "@/lib/businesses";

export function BusinessCard({ item }: { item: BusinessCardItem }) {
  return (
    <a
      href={`/businesses/${item.slug}`}
      style={{
        display: "block",
        background: "white",
        border: "1px solid #e2e8f0",
        borderRadius: 16,
        padding: 20,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
        <h3 style={{ marginTop: 0 }}>{item.name}</h3>
        {item.is_verified ? <span style={{ fontSize: 12 }}>Verified</span> : null}
      </div>
      <p style={{ color: "#475569" }}>{item.short_description}</p>
      <p style={{ marginBottom: 0, fontSize: 14, color: "#64748b" }}>
        {[item.city, item.state].filter(Boolean).join(", ") || "DMV"}
      </p>
    </a>
  );
}