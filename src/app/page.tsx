"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const LOGO_SRC = "/outro_test.png"; // ضع صورة الشعار الأصلية في public/outro_test.png

const FEATURES = [
  {
    title: "Artificial Intelligence",
    desc: "Autonomous operational pipelines",
  },
  {
    title: "Financial Innovation",
    desc: "Real-time assurance & risk telemetry",
  },
  {
    title: "Trusted Technology",
    desc: "Verifiable European-grade architecture",
  },
];

function ParticleOrbits() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const particles = Array.from({ length: 70 }, (_, i) => ({
      angle: (i / 70) * Math.PI * 2,
      radiusX: 120 + (i % 5) * 34,
      radiusY: 42 + (i % 4) * 20,
      tilt: ((i % 3) - 1) * 0.35,
      speed: 0.004 + (i % 6) * 0.0012,
      size: 1 + (i % 3) * 0.7,
      alpha: 0.35 + (i % 5) * 0.14,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.52;
      const cy = h * 0.46;

      for (const p of particles) {
        p.angle += p.speed;
        const x0 = Math.cos(p.angle) * p.radiusX;
        const y0 = Math.sin(p.angle) * p.radiusY;
        const x = cx + x0 * Math.cos(p.tilt) - y0 * Math.sin(p.tilt);
        const y = cy + x0 * Math.sin(p.tilt) + y0 * Math.cos(p.tilt);

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-fit overflow-x-hidden bg-[#030712] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-sky-500/20 bg-[#030712]/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img
              src={LOGO_SRC}
              alt="ZINO emblem"
              className="h-9 w-9 rounded-md object-contain drop-shadow-[0_0_12px_rgba(56,189,248,0.45)]"
            />
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-[0.2em] text-white">
                ZINO
              </div>
              <div className="hidden text-[11px] text-slate-400 sm:block">
                Zenith of Intelligent Network Operations
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <Link href="/" className="text-white">
              Home
            </Link>
            <a href="#about" className="hover:text-sky-300">
              About
            </a>
            <a href="#technology" className="hover:text-sky-300">
              Technology
            </a>
            <Link href="/zorkern" className="hover:text-sky-300">
              Products
            </Link>
            <a href="#contact" className="hover:text-sky-300">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/zorkern"
              className="rounded-full border border-sky-400/60 bg-sky-500/15 px-4 py-1.5 text-sm font-medium text-sky-200 hover:bg-sky-500/25"
            >
              Explore →
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm md:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-800 bg-[#050b18] px-4 py-3 md:hidden">
            <div className="flex flex-col gap-3 text-sm text-slate-200">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
              <a href="#technology" onClick={() => setMenuOpen(false)}>
                Technology
              </a>
              <Link href="/zorkern" onClick={() => setMenuOpen(false)}>
                Products
              </Link>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(14,165,233,0.22),transparent_48%),radial-gradient(circle_at_25%_75%,rgba(37,99,235,0.14),transparent_50%)]"
        />

        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-12 pb-8 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pt-16">
          <div id="about" className="space-y-5 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.25em] text-sky-300/90">
              ZENITH OF INTELLIGENT NETWORK OPERATIONS
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              ENGINEERING INTELLIGENCE.
              <span className="mt-2 block text-sky-400">
                BUILDING THE FUTURE.
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300">
              ZINO pioneers AI-driven solutions for a smarter, more connected
              world.
            </p>
            <div className="pt-2">
              <Link
                href="/zorkern"
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/70 bg-sky-500/15 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(56,189,248,0.28)] hover:bg-sky-500/25"
              >
                Discover More <span>→</span>
              </Link>
            </div>
          </div>

          <div className="relative flex min-h-[340px] items-center justify-center lg:col-span-7 lg:min-h-[430px]">
            <ParticleOrbits />
            <div className="relative z-10 flex items-center justify-center">
              <div className="absolute h-56 w-56 rounded-full bg-sky-500/25 blur-3xl" />
              <img
                src={LOGO_SRC}
                alt="ZINO 3D illuminated emblem"
                className="relative h-60 w-60 rounded-2xl object-contain mix-blend-screen drop-shadow-[0_0_32px_rgba(56,189,248,0.75)] sm:h-72 sm:w-72"
              />
            </div>
          </div>
        </section>

        {/* طبقة الجبال والمنصة الضوئية */}
        <div
          aria-hidden="true"
          className="relative mx-auto h-28 max-w-7xl overflow-hidden"
        >
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-sky-500/20 via-slate-900/50 to-transparent" />
          <div className="absolute bottom-2 left-1/2 h-6 w-72 -translate-x-1/2 rounded-full bg-sky-400/40 blur-xl" />
          <div className="absolute bottom-1 left-1/2 h-2.5 w-56 -translate-x-1/2 rounded-full border border-sky-300/70 bg-sky-500/30 shadow-[0_0_28px_rgba(56,189,248,0.95)]" />
        </div>

        {/* شريط المزايا الثلاث */}
        <section
          id="technology"
          className="border-t border-sky-500/20 bg-[#040916]/90"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-8">
              {FEATURES.map((item) => (
                <div key={item.title} className="space-y-1">
                  <div className="text-sm font-semibold text-white">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-400">{item.desc}</div>
                </div>
              ))}
            </div>
            <div
              id="contact"
              className="text-xs font-medium tracking-[0.22em] text-slate-300"
            >
              A SMARTER TOMORROW, TOGETHER
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
