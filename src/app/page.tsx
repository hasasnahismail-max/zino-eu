import Link from "next/link";

const ZINO_IMAGE =
  "https://raw.githubusercontent.com/hasasnahismail-max/zino-eu/main/file_00000000e7d092109054f2bc3f39a6e0.png";

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center bg-black">
      <img
        src={ZINO_IMAGE}
        alt="ZINO — Zenith of Intelligent Network Operations"
        className="block h-auto w-full max-w-none select-none object-contain"
      />

      <Link
        href="/zorkern"
        aria-label="Open ZORKERN"
        className="fixed bottom-5 right-5 z-20 rounded-full border border-sky-400/50 bg-slate-950/75 px-4 py-1.5 text-xs font-medium tracking-wider text-sky-100 backdrop-blur-sm hover:border-sky-300"
      >
        ZORKERN →
      </Link>
    </main>
  );
}
