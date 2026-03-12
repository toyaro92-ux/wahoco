import { requireRole } from "@/lib/auth";

export default async function AdminPage() {
  await requireRole(["admin"]);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <h1>Admin Dashboard</h1>
      <p>Moderation, approvals, reporting, and operational oversight.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
          marginTop: 24,
        }}
      >
        {["Users", "Businesses", "Pending Approvals", "Open Reports"].map((item) => (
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
    </div>
  );
}