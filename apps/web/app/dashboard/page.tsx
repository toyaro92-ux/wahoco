import { requireAuth } from "@/lib/auth";

export default async function DashboardPage() {
  await requireAuth();

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <h1>Member Dashboard</h1>
      <p>Dashboard shell for saved items, activity, and quick actions.</p>
    </div>
  );
}