"use client";

import { useActionState } from "react";
import { signInAction } from "./actions";

const initialState = {
  error: "",
};

export function SignInForm() {
  const [state, formAction, pending] = useActionState(signInAction, initialState);

  return (
    <form action={formAction} style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "grid", gap: 8 }}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
          style={{
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid #cbd5e1",
          }}
        />
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Enter password"
          required
          style={{
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid #cbd5e1",
          }}
        />
      </div>

      {state?.error ? (
        <p style={{ color: "#b91c1c", margin: 0 }}>{state.error}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        style={{
          padding: "10px 14px",
          borderRadius: 8,
          border: "none",
          cursor: "pointer",
        }}
      >
        {pending ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}