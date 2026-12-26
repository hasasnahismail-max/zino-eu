import Link from "next/link";

const ZINO_IMAGE =
  "https://raw.githubusercontent.com/hasasnahismail-max/zino-eu/main/file_00000000e7d092109054f2bc3f39a6e0.png";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-lg font-semibold tracking-wider">ZINO</span>
        <Link
          href="/zorkern"
          className="rounded-md border border-slate-700 px-4 py-2 text-sm hover:border-slate-400"
        >
          ZORKERN
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-6">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <img
            src={ZINO_IMAGE}
            alt="ZINO European Platform"
            className="h-auto w-full object-cover"
          />
        </div>
      </section>
    </main>
  );
}
