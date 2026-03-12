"use client";

import { useActionState } from "react";
import { signInAction } from "./actions";

type SignInState = {
  error?: string;
};

const initialState: SignInState = {};

export default function SignInPage() {
  const [state, formAction, pending] = useActionState(signInAction, initialState);

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "64px 24px" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: 8 }}>Sign In</h1>
      <p style={{ marginBottom: 24, color: "#555" }}>
        Access your Harambee DMV account.
      </p>

      <form
        action={formAction}
        style={{
          display: "grid",
          gap: 16,
          padding: 24,
          border: "1px solid #ddd",
          borderRadius: 12,
          background: "#fff",
        }}
      >
        <div>
          <label htmlFor="email" style={{ display: "block", marginBottom: 8 }}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            defaultValue="admin@example.com"
            required
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: 8,
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div>
          <label htmlFor="password" style={{ display: "block", marginBottom: 8 }}>
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            defaultValue="password123"
            required
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: 8,
              border: "1px solid #ccc",
            }}
          />
        </div>

        {state?.error ? (
          <div
            style={{
              padding: 12,
              borderRadius: 8,
              background: "#ffe5e5",
              color: "#8a1c1c",
              border: "1px solid #f3b3b3",
            }}
          >
            {state.error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          style={{
            padding: "12px 16px",
            borderRadius: 8,
            border: "none",
            background: "#111",
            color: "#fff",
            cursor: pending ? "not-allowed" : "pointer",
            opacity: pending ? 0.7 : 1,
          }}
        >
          {pending ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}