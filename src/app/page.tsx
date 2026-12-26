"use client";

import Link from "next/link";
import { useState } from "react";

const ZINO_PREVIEW =
  "https://raw.githubusercontent.com/hasasnahismail-max/zino-eu/main/file_00000000e7d092109054f2bc3f39a6e0.png";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showRawArtwork, setShowRawArtwork] = useState(false);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-sky-500/20 bg-[#030712]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/50 bg-sky-500/10 font-bold text-sky-300">
              Z
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-[0.2em] text-white">ZINO</div>
              <div className="hidden text-[11px] text-slate-400 sm:block">
                Zenith of Intelligent Network Operations
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-sky-300">About</a>
            <a href="#technology" className="hover:text-sky-300">Technology</a>
            <Link href="/zorkern" className="hover:text-sky-300">Products</Link>
            <a href="#contact" className="hover:text-sky-300">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/zorkern"
              className="rounded-full border border-sky-400/60 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-100 transition hover:bg-sky-500/25"
            >
              Explore →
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
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#technology" onClick={() => setMenuOpen(false)}>Technology</a>
              <Link href="/zorkern" onClick={() => setMenuOpen(false)}>Products (ZORKERN)</Link>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <section className="space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.25em] text-sky-400">
              ZENITH OF INTELLIGENT NETWORK OPERATIONS
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl">
              ENGINEERING INTELLIGENCE.
              <span className="mt-2 block text-sky-400">BUILDING THE FUTURE.</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300">
              ZINO pioneers AI-driven solutions for a smarter, more connected world.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/zorkern"
                className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Discover More →
              </Link>
              <button
                type="button"
                onClick={() => setShowRawArtwork((v) => !v)}
                className="rounded-full border border-slate-700 px-5 py-3 text-sm text-slate-200 transition hover:border-sky-400"
              >
                {showRawArtwork ? "Hide Concept Artwork" : "View Concept Artwork"}
              </button>
            </div>
          </section>

          <section className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-sky-500/30 bg-slate-950 shadow-[0_0_60px_rgba(14,165,233,0.18)]">
              <img
                src={ZINO_PREVIEW}
                alt="ZINO visual concept"
                className={`w-full object-cover transition duration-300 ${
                  showRawArtwork ? "aspect-video" : "aspect-[16/10]"
                }`}
              />
            </div>
          </section>
        </div>

        <section id="technology" className="mt-16 grid gap-4 sm:grid-cols-3">
          {[
            ["Artificial Intelligence", "Autonomous operational pipelines"],
            ["Financial Innovation", "Real-time assurance & risk telemetry"],
            ["Trusted Technology", "Verifiable European-grade architecture"],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <h2 className="font-semibold text-white">{title}</h2>
              <p className="mt-1 text-sm text-slate-400">{desc}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
