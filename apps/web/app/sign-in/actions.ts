"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AppRole, getDashboardHref } from "@/lib/auth";

type SignInState = {
  error?: string;
};

type LoginResponse = {
  access_token: string;
  token_type: string;
  role: AppRole;
};

const API_URL = process.env.API_URL || "http://api:8000";

export async function signInAction(
  _prevState: SignInState,
  formData: FormData
): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "").trim();

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  let data: LoginResponse;

  try {
    const response = await fetch(`${API_URL}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    if (!response.ok) {
      let message = "Invalid credentials.";
      try {
        const errorData = await response.json();
        if (typeof errorData?.detail === "string") {
          message = errorData.detail;
        }
      } catch {
        // ignore JSON parse failure
      }
      return { error: message };
    }

    data = (await response.json()) as LoginResponse;
  } catch {
    return { error: "Unable to sign in right now. Please try again." };
  }

  const cookieStore = await cookies();

  cookieStore.set("session", data.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  cookieStore.set("role", data.role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect(getDashboardHref(data.role));
}