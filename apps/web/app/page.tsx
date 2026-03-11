import { SectionHeading } from "@/components/shared/section-heading";

export default function HomePage() {
  return (
    <div>
      <section style={{ padding: "64px 24px", background: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h1 style={{ fontSize: 42, marginBottom: 16 }}>Connecting Kenyans Across the DMV</h1>
          <p style={{ fontSize: 18, maxWidth: 720, lineHeight: 1.6 }}>
            Harambee DMV is the digital home for trusted services, jobs, events, businesses,
            and community opportunities.
          </p>
        </div>
      </section>

      <section style={{ padding: "48px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading title="Explore the platform" subtitle="Start with the core community pillars." />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {[
              "Directory",
              "Jobs",
              "Events",
              "Marketplace",
              "Groups",
              "Resources",
            ].map((item) => (
              <div
                key={item}
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: 16,
                  padding: 20,
                  minHeight: 120,
                }}
              >
                <h3>{item}</h3>
                <p style={{ color: "#475569" }}>
                  Core module placeholder for {item.toLowerCase()}.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}