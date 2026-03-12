import { VendorCreateBusinessForm } from "@/components/forms/vendor-create-business-form";
import { getBusinessCategories } from "@/lib/categories";
import { requireRole } from "@/lib/auth";

export default async function VendorPage() {
  await requireRole(["vendor", "admin"]);

  const categories = await getBusinessCategories().catch(() => []);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <h1>Vendor Dashboard</h1>
      <p>Manage your business profile, services, inquiries, and analytics.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
          marginTop: 24,
        }}
      >
        {["Profile Views", "Inquiries", "Reviews", "Listing Status"].map((item) => (
          <div
            key={item}
            style={{
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: 16,
              padding: 20,
            }}
          >
            <strong>{item}</strong>
            <p style={{ color: "#64748b" }}>Placeholder metric</p>
          </div>
        ))}
      </div>

      <section
        style={{
          marginTop: 40,
          background: "white",
          border: "1px solid #e2e8f0",
          borderRadius: 16,
          padding: 24,
        }}
      >
        <h2>Create Business Listing</h2>
        <VendorCreateBusinessForm categories={categories} />
      </section>
    </div>
  );
}