"use client";

import { useState } from "react";
export default function Home() {
 const [marketSize, setMarketSize] = useState<number>(100);
 return (
    <main style={{ minHeight: "100vh", background: "#0b0f1a", color: "#e6e8ef" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 20px" }}>
        {/* Header */}
        <header style={{ marginBottom: 24 }}>
         <section
  style={{
    marginTop: 32,
    padding: 16,
    borderRadius: 12,
    background: "rgba(255,255,255,0.04)",
    maxWidth: 360,
  }}
>
  <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 6 }}>
    Market size
  </div>

  <input
    type="number"
    value={marketSize}
    onChange={(e) => setMarketSize(Number(e.target.value))}
    style={{
      width: "100%",
      padding: "8px 10px",
      borderRadius: 6,
      border: "1px solid rgba(255,255,255,0.15)",
      background: "#0b0f1a",
      color: "#e6e8ef",
      fontSize: 14,
    }}
  />

  <div style={{ marginTop: 8, fontSize: 12, opacity: 0.7 }}>
    Current value: <strong>{marketSize}</strong>
  </div>
</section>
 <div style={{ fontSize: 12, letterSpacing: 1.2, opacity: 0.7 }}>
            STRATEGY SIMULATOR
          </div>
          <h1 style={{ margin: "8px 0 0", fontSize: 32, lineHeight: 1.2 }}>
            Decon Strategy Simulator
          </h1>
          <p style={{ margin: "10px 0 0", opacity: 0.8, maxWidth: 700 }}>
            A lightweight sandbox for testing strategy inputs and seeing outcomes.
            (Design scaffold — no logic yet.)
          </p>
        </header>

        {/* Main layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "360px 1fr",
            gap: 16,
          }}
        >
          {/* Left: Settings */}
          <section
            style={{
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14,
              background: "rgba(255,255,255,0.03)",
              padding: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: 16 }}>Settings</h2>
              <span style={{ fontSize: 12, opacity: 0.7 }}>(coming next)</span>
            </div>

            <div style={{ marginTop: 14, display: "grid", gap: 12 }}>
              <Card title="Market" subtitle="Size, growth, pricing assumptions" />
              <Card title="Costs" subtitle="COGS, overhead, distribution" />
              <Card title="Channels" subtitle="Direct, partners, key accounts" />
              <Card title="Constraints" subtitle="Capacity, lead times, risk" />
            </div>
          </section>

          {/* Right: Output */}
          <section
            style={{
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14,
              background: "rgba(255,255,255,0.03)",
              padding: 16,
              minHeight: 420,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: 16 }}>Simulation output</h2>
              <span style={{ fontSize: 12, opacity: 0.7 }}>(placeholder)</span>
            </div>

            <div
              style={{
                marginTop: 14,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
              }}
            >
              <Metric label="Revenue" value="—" />
              <Metric label="Gross margin" value="—" />
              <Metric label="Units" value="—" />
            </div>

            <div
              style={{
                marginTop: 12,
                borderRadius: 12,
                border: "1px dashed rgba(255,255,255,0.18)",
                padding: 16,
                height: 280,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: 0.75,
              }}
            >
              Chart / timeline area
            </div>

            <div style={{ marginTop: 12, opacity: 0.7, fontSize: 12 }}>
              Next: we’ll replace the placeholders with real settings + computed results.
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer style={{ marginTop: 18, fontSize: 12, opacity: 0.6 }}>
          Local dev scaffold · Next step: settings form + a first tiny calculation
        </footer>
      </div>
    </main>
  );
}

function Card({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 12,
        background: "rgba(0,0,0,0.15)",
        padding: 12,
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 600 }}>{title}</div>
      <div style={{ marginTop: 6, fontSize: 12, opacity: 0.75 }}>{subtitle}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 12,
        background: "rgba(0,0,0,0.15)",
        padding: 12,
      }}
    >
      <div style={{ fontSize: 12, opacity: 0.75 }}>{label}</div>
      <div style={{ marginTop: 6, fontSize: 18, fontWeight: 700 }}>{value}</div>
    </div>
  );
}
