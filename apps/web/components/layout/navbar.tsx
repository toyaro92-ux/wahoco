const navItems = [
  { label: "Directory", href: "/directory" },
  { label: "Jobs", href: "/jobs" },
  { label: "Events", href: "/events" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Groups", href: "/groups" },
  { label: "Resources", href: "/resources" },
];

export function Navbar() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "white",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 24,
        }}
      >
        <a href="/" style={{ fontWeight: 700, fontSize: 20 }}>
          Harambee DMV
        </a>
        <nav style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href="/sign-in">Sign In</a>
        </nav>
      </div>
    </header>
  );
}