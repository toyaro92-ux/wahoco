"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { login, setAccessToken } from "@/lib/api";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("tony@example.com");
  const [password, setPassword] = useState("Password123!");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await login(email, password);
      setAccessToken(result.access_token);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "64px 24px" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: 8 }}>Sign In</h1>
      <p style={{ marginBottom: 24, color: "#555" }}>
        Access your Harambee DMV account.
      </p>

      <form
        onSubmit={handleSubmit}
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
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: 8,
              border: "1px solid #ccc",
            }}
          />
        </div>

        {error ? (
          <div
            style={{
              padding: 12,
              borderRadius: 8,
              background: "#ffe5e5",
              color: "#8a1c1c",
              border: "1px solid #f3b3b3",
            }}
          >
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px 16px",
            borderRadius: 8,
            border: "none",
            background: "#111",
            color: "#fff",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}