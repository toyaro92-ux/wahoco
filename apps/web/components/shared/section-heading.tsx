export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 28, marginBottom: 8 }}>{title}</h2>
      {subtitle ? <p style={{ color: "#475569", margin: 0 }}>{subtitle}</p> : null}
    </div>
  );
}