"use client";

import Link from "next/link";
import { useState } from "react";

const ZORKERN_PREVIEW =
  "https://raw.githubusercontent.com/hasasnahismail-max/zino-eu/main/file_000000001ab8921086a17d1c2f25f14b.png";

export default function ZorkernPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showRawArtwork, setShowRawArtwork] = useState(false);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-sky-500/20 bg-[#030712]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/50 bg-sky-500/10 font-bold text-sky-300">
              ZK
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-[0.2em] text-white">ZORKERN</div>
              <div className="hidden text-[11px] text-slate-400 sm:block">
                Financial Auditing &amp; Assurance Intelligence
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <Link href="/" className="hover:text-sky-300">Home</Link>
            <a href="#modules" className="hover:text-sky-300">Modules</a>
            <a href="#metrics" className="hover:text-sky-300">Metrics</a>
            <a href="#preview" className="hover:text-sky-300">Preview</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-sky-400/60 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-100 transition hover:bg-sky-500/25"
            >
              ← ZINO
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-lg border border-slate-700 px-3 py-2 text-xs md:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-800 bg-[#050b18] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm text-slate-200">
              <Link href="/" onClick={() => setMenuOpen(false)}>Home (ZINO)</Link>
              <a href="#modules" onClick={() => setMenuOpen(false)}>Modules</a>
              <a href="#metrics" onClick={() => setMenuOpen(false)}>Metrics</a>
              <a href="#preview" onClick={() => setMenuOpen(false)}>Preview</a>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <section className="space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.25em] text-sky-400">
              OUR PRODUCTS · ZINO ECOSYSTEM
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl">
              ZORKERN
              <span className="mt-2 block text-2xl font-semibold text-sky-300 sm:text-3xl">
                Financial Auditing &amp; Assurance Intelligence
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300">
              AI-powered platform for financial auditing, risk assessment, and quality assurance, built for a more transparent and trusted future.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#modules"
                className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Explore ZORKERN →
              </a>
              <button
                type="button"
                onClick={() => setShowRawArtwork((v) => !v)}
                className="rounded-full border border-slate-700 px-5 py-3 text-sm text-slate-200 transition hover:border-sky-400"
              >
                {showRawArtwork ? "Compact Preview" : "Full Concept Preview"}
              </button>
            </div>
          </section>

          <section id="preview" className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-sky-500/30 bg-slate-950 shadow-[0_0_60px_rgba(14,165,233,0.18)]">
              <img
                src={ZORKERN_PREVIEW}
                alt="ZORKERN dashboard concept"
                className={`w-full object-cover transition duration-300 ${
                  showRawArtwork ? "aspect-video" : "aspect-[16/10]"
                }`}
              />
            </div>
          </section>
        </div>

        <section id="metrics" className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            ["1,248", "Total Audits", "+12.5% this cycle"],
            ["99.2%", "Accuracy Rate", "Automated assurance"],
            ["28", "Risk Alerts", "Prioritized telemetry"],
          ].map(([value, label, note]) => (
            <div
              key={label}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <div className="text-2xl font-bold text-sky-300">{value}</div>
              <div className="mt-1 font-semibold text-white">{label}</div>
              <div className="mt-0.5 text-xs text-slate-400">{note}</div>
            </div>
          ))}
        </section>

        <section id="modules" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["ZINO AI Core", "Advanced AI engines for smarter decisions."],
            ["Zino Analytics", "Turn data into real-time insights."],
            ["Zino Cloud", "Scalable cloud solutions for limitless growth."],
            ["Zino Connect", "Seamless integration across your ecosystem."],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-xl border border-slate-800 bg-slate-950/80 p-5 transition hover:border-sky-500/40"
            >
              <h2 className="font-semibold text-white">{title}</h2>
              <p className="mt-1.5 text-sm text-slate-400">{desc}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
