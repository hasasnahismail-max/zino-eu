import Link from "next/link";

export default function ZorkernPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-lg font-semibold tracking-wider">ZORKERN</span>
        <Link
          href="/"
          className="rounded-md border border-slate-700 px-4 py-2 text-sm hover:border-slate-400"
        >
          ZINO
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
          <p className="text-slate-300">
            ZORKERN page is ready.
          </p>
        </div>
      </section>
    </main>
  );
}
