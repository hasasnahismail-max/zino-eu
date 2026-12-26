import Link from "next/link";

const ZORKERN_IMAGE =
  "https://raw.githubusercontent.com/hasasnahismail-max/zino-eu/main/file_000000001ab8921086a17d1c2f25f14b.png";

export default function ZorkernPage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center bg-black">
      <img
        src={ZORKERN_IMAGE}
        alt="ZORKERN — Financial Auditing & Assurance Intelligence"
        className="block h-auto w-full max-w-none select-none object-contain"
      />

      <Link
        href="/"
        aria-label="Back to ZINO"
        className="fixed bottom-5 right-5 z-20 rounded-full border border-sky-400/50 bg-slate-950/75 px-4 py-1.5 text-xs font-medium tracking-wider text-sky-100 backdrop-blur-sm hover:border-sky-300"
      >
        ← ZINO
      </Link>
    </main>
  );
}

