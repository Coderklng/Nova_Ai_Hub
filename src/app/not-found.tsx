import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#06070a] text-zinc-100 flex flex-col justify-between px-4 sm:px-8 py-6 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Ambient Dark-Navy & Amber Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -top-28 right-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-[120px]" />

      {/* Minimal Top Bar */}
      <header className="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-800/90 bg-zinc-900/70 px-4 py-1.5 text-xs font-medium text-zinc-300 hover:border-amber-500/40 hover:text-amber-300 transition"
        >
          <span>←</span>
          <span>Home</span>
        </Link>

        <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-amber-300">
          NovaAI • 404
        </span>
      </header>

      {/* Center 404 Focus */}
      <section className="relative z-10 max-w-2xl w-full mx-auto text-center my-auto py-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300 mb-6">
          <span>✦</span>
          <span>Route Not Found</span>
        </div>

        <h1 className="text-7xl sm:text-9xl font-black tracking-tighter leading-none bg-gradient-to-b from-white via-zinc-200 to-amber-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(245,158,11,0.18)]">
          404
        </h1>

        <p className="mt-5 text-xl sm:text-2xl font-bold text-white">
          Yeh page yahan nahi mila
        </p>

        <p className="mt-2.5 text-sm sm:text-base text-zinc-400 max-w-md mx-auto leading-relaxed">
          Jo link tum khol rahe ho woh exist nahi karta ya shift ho chuka hai.
          Neeche se seedha home ya dashboard par jao.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 hover:brightness-110 transition"
          >
            <span>Back to Home</span>
            <span>↗</span>
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-6 py-3 text-sm font-medium text-zinc-200 hover:border-amber-500/40 hover:text-amber-300 transition"
          >
            <span>Open Dashboard</span>
          </Link>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="relative z-10 max-w-5xl w-full mx-auto text-center text-xs text-zinc-600">
        NovaAI • Error 404
      </footer>
    </main>
  );
}
