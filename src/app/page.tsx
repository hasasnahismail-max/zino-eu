import Link from "next/link";

const ZINO_IMAGE =
  "https://raw.githubusercontent.com/hasasnahismail-max/zino-eu/main/file_00000000e7d092109054f2bc3f39a6e0.png";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black">
      <img
        src={ZINO_IMAGE}
        alt="ZINO"
        className="block h-screen w-full object-cover object-center"
      />

      <Link
        href="/zorkern"
        aria-label="Open ZORKERN"
        className="fixed right-6 top-5 z-20 rounded-full border border-sky-400/50 bg-slate-950/70 px-4 py-1.5 text-xs font-medium tracking-wider text-sky-100 backdrop-blur-sm hover:border-sky-300"
      >
        ZORKERN →
      </Link>
    </main>
  );
}
