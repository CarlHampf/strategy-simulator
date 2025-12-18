"use client";

import { useId, useState } from "react";

export default function Home() {
  const [marketSize, setMarketSize] = useState<number>(100);

  return (
    <main className="min-h-screen bg-[#0b0f1a] text-[#e6e8ef]">
      <div className="mx-auto max-w-[1100px] px-5 py-8">
        {/* Header */}
        <header className="mb-6">
          <div className="text-xs tracking-[0.12em] opacity-70">
            STRATEGY SIMULATOR
          </div>
          <h1 className="mt-2 text-3xl leading-tight">
            Decon Strategy Simulator
          </h1>
          <p className="mt-2 max-w-[700px] opacity-80">
            A lightweight sandbox for testing strategy inputs and seeing outcomes.
            (Design scaffold — no logic yet.)
          </p>
        </header>

        {/* Main layout */}
        <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
          {/* Left: Settings */}
          <section className="rounded-[14px] border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-baseline gap-2">
              <h2 className="m-0 text-base">Settings</h2>
              <span className="text-xs opacity-70">(coming next)</span>
            </div>

            <div className="mt-4 space-y-3">
              {/* First real input */}
              <FieldNumber
                label="Market size"
                value={marketSize}
                onChange={setMarketSize}
                help={
                  <>
                    Current value: <strong>{marketSize}</strong>
                  </>
                }
              />

              {/* Placeholder cards */}
              <Card title="Market" subtitle="Size, growth, pricing assumptions" />
              <Card title="Costs" subtitle="COGS, overhead, distribution" />
              <Card title="Channels" subtitle="Direct, partners, key accounts" />
              <Card title="Constraints" subtitle="Capacity, lead times, risk" />
            </div>
          </section>

          {/* Right: Output */}
          <section className="min-h-[420px] rounded-[14px] border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-baseline gap-2">
              <h2 className="m-0 text-base">Simulation output</h2>
              <span className="text-xs opacity-70">(placeholder)</span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Metric label="Revenue" value="—" />
              <Metric label="Gross margin" value="—" />
              <Metric label="Units" value="—" />
            </div>

            <div className="mt-3 flex h-[280px] items-center justify-center rounded-xl border border-dashed border-white/20 p-4 opacity-75">
              Chart / timeline area
            </div>

            <div className="mt-3 text-xs opacity-70">
              Next: we’ll replace the placeholders with real settings + computed
              results.
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-4 text-xs opacity-60">
          Local dev scaffold · Next step: settings form + a first tiny calculation
        </footer>
      </div>
    </main>
  );
}

function Card({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/15 p-3">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-1.5 text-xs opacity-75">{subtitle}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/15 p-3">
      <div className="text-xs opacity-75">{label}</div>
      <div className="mt-1.5 text-lg font-bold">{value}</div>
    </div>
  );
}

function FieldNumber({
  label,
  value,
  onChange,
  help,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  help?: React.ReactNode;
}) {
  const id = useId();

  return (
    <div className="rounded-xl bg-white/[0.04] p-4">
      <label htmlFor={id} className="mb-1.5 block text-xs opacity-70">
        {label}
      </label>

      <input
        id={id}
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-md border border-white/15 bg-[#0b0f1a] px-2.5 py-2 text-sm text-[#e6e8ef] outline-none focus:border-white/30"
      />

      {help ? (
        <div className="mt-2 text-xs opacity-70">{help}</div>
      ) : null}
    </div>
  );
}
