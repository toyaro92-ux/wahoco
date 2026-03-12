import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type AppRole = "member" | "vendor" | "admin";

export async function getAuth() {
  const cookieStore = await cookies();

  const session = cookieStore.get("session")?.value ?? null;
  const role = (cookieStore.get("role")?.value as AppRole | undefined) ?? null;

  return {
    session,
    role,
    isLoggedIn: Boolean(session),
  };
}

export async function requireAuth() {
  const auth = await getAuth();

  if (!auth.session) {
    redirect("/sign-in");
  }

  return auth;
}

export async function requireRole(allowedRoles: AppRole[]) {
  const auth = await requireAuth();

  if (!auth.role || !allowedRoles.includes(auth.role)) {
    redirect("/dashboard");
  }

  return auth;
}

export function getDashboardHref(role: AppRole | null) {
  if (role === "admin") return "/admin";
  if (role === "vendor") return "/vendor";
  return "/dashboard";
}