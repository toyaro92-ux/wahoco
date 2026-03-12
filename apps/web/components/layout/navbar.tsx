import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth, getDashboardHref } from "@/lib/auth";

const navItems = [
  { label: "Directory", href: "/directory" },
  { label: "Jobs", href: "/jobs" },
  { label: "Events", href: "/events" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Groups", href: "/groups" },
  { label: "Resources", href: "/resources" },
];

export async function Navbar() {
  const auth = await getAuth();

  async function logout() {
    "use server";

    const cookieStore = await cookies();
    cookieStore.delete("session");
    cookieStore.delete("role");
    redirect("/");
  }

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
        <Link href="/" style={{ fontWeight: 700, fontSize: 20 }}>
          Harambee DMV
        </Link>

        <nav style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}

          {auth.isLoggedIn ? (
            <>
              <Link href={getDashboardHref(auth.role)}>Dashboard</Link>

              <form action={logout} style={{ margin: 0 }}>
                <button
                  type="submit"
                  style={{
                    background: "transparent",
                    border: "1px solid #cbd5e1",
                    borderRadius: 8,
                    padding: "8px 12px",
                    cursor: "pointer",
                  }}
                >
                  Logout
                </button>
              </form>
            </>
          ) : (
            <Link href="/sign-in">Sign In</Link>
          )}
        </nav>
      </div>
    </header>
  );
}