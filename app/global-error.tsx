"use client";

import Link from "next/link";

/** Last-resort boundary (replaces the root layout), so it has its own <html>/<body>. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-IN">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#FFF8EE", color: "#1B1B1F" }}>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
          <div>
            <h1 style={{ fontSize: 28, margin: 0 }}>Kuch galat ho gaya — Dobara try karein</h1>
            <p style={{ marginTop: 12 }}>Website load karne mein dikkat aayi.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => reset()}
                style={{ minHeight: 48, padding: "12px 24px", borderRadius: 999, border: 0, color: "#fff", background: "linear-gradient(135deg,#C2410C,#B91C1C)", fontWeight: 600, cursor: "pointer" }}
              >
                Dobara Try Karein
              </button>
              <Link href="/" style={{ minHeight: 48, padding: "12px 24px", borderRadius: 999, border: "2px solid #1B1B1F", color: "#1B1B1F", fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                Home Page
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
