import { getBusiness } from "@/lib/businesses";

export default async function BusinessDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const business = await getBusiness(slug);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <div
        style={{
          background: "white",
          border: "1px solid #e2e8f0",
          borderRadius: 16,
          padding: 24,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
          <div>
            <h1 style={{ marginTop: 0 }}>{business.name}</h1>
            <p style={{ color: "#475569" }}>{business.short_description}</p>
            <p style={{ color: "#64748b" }}>
              {[business.city, business.state].filter(Boolean).join(", ") ||
                business.location_text ||
                "DMV"}
            </p>
          </div>
          {business.is_verified ? <div>Verified</div> : null}
        </div>

        <hr style={{ margin: "24px 0" }} />

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
          <section>
            <h2>About</h2>
            <p>{business.long_description || "No detailed description yet."}</p>
          </section>

          <aside>
            <div style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 16 }}>
              <h3>Contact</h3>
              <p>Phone: {business.phone_number || "—"}</p>
              <p>Email: {business.email || "—"}</p>
              <p>WhatsApp: {business.whatsapp_number || "—"}</p>
              <p>Website: {business.website_url || "—"}</p>
              <p>Rating: {business.average_rating.toFixed(1)}</p>
              <p>Reviews: {business.total_reviews}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}