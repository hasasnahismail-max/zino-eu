import Link from "next/link";

const ZORKERN_IMAGE =
  "https://raw.githubusercontent.com/hasasnahismail-max/zino-eu/main/file_000000001ab8921086a17d1c2f25f14b.png";

export default function ZorkernPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black">
      <img
        src={ZORKERN_IMAGE}
        alt="ZORKERN"
        className="block h-screen w-full object-cover object-center"
      />

      <Link
        href="/"
        aria-label="Back to ZINO"
        className="fixed right-6 top-5 z-20 rounded-full border border-sky-400/50 bg-slate-950/70 px-4 py-1.5 text-xs font-medium tracking-wider text-sky-100 backdrop-blur-sm hover:border-sky-300"
      >
        ← ZINO
      </Link>
    </main>
  );
}
