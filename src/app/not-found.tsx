import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#06070a] text-zinc-100 flex flex-col justify-between px-4 sm:px-8 py-6 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Bar — Dashboard jaisa */}
      <header className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-800/90 bg-zinc-900/70 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-amber-500/40 hover:text-amber-300 transition"
        >
          <span>←</span>
          <span>Home</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-full border border-zinc-800/90 bg-zinc-900/70 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-700 hover:text-white transition"
          >
            Control Panel
          </Link>
          <Link
            href="/pricing"
            className="rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-300 hover:bg-amber-500/20 transition"
          >
            Upgrade Plan
          </Link>
        </div>
      </header>

      {/* Main 404 Hero Card */}
      <section className="max-w-6xl w-full mx-auto my-10">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-[#0e1320] via-[#0b0e17] to-[#17120a] p-6 sm:p-10 shadow-2xl">
          {/* Subtle Top-Right Amber Glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Side */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-300">
                <span>✦</span>
                <span>NovaAI Route Diagnostics</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Page Not Found, <span className="text-amber-400">404</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
                Yeh route ya workspace abhi exist nahi karta, ya phir link move ho
                chuka hai. Niche se seedha apne active AI tools ya dashboard par
                wapas ja sakte ho.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 hover:brightness-110 transition"
                >
                  <span>Open AI Dashboard</span>
                  <span>↗</span>
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/90 px-5 py-3 text-sm font-medium text-zinc-200 hover:border-amber-500/40 hover:text-amber-300 transition"
                >
                  <span>⚡</span>
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>

            {/* Right Side Status Box — Session Requests Card Style */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-amber-500/20 bg-zinc-950/70 p-6 backdrop-blur-sm space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                    <span>∿</span>
                    <span>ENDPOINT STATUS</span>
                  </span>
                  <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-300">
                    HTTP 404
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-5xl font-extrabold text-white">404</span>
                  <span className="text-xs text-zinc-400">/ route unresolved</span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 w-full rounded-full bg-zinc-800/90 overflow-hidden">
                  <div className="h-full w-1/4 rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
                  <span>0 matching routes found</span>
                  <Link
                    href="/docs"
                    className="text-zinc-300 hover:text-amber-300 transition"
                  >
                    ↻ View Docs
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="relative mt-8 rounded-xl border border-zinc-800/80 bg-zinc-950/60 px-4 py-3 text-xs text-zinc-400">
            Status: Route missing — Neeche diye gaye Quick Launch workspaces se
            seedha apna kaam resume karo.
          </div>
        </div>

        {/* Quick Launch Cards */}
        <div className="mt-10 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              — QUICK RECOVERY
            </p>
            <span className="text-xs text-zinc-500">
              Jump directly to an active module
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/Product/agent"
              className="group rounded-2xl border border-amber-500/20 bg-zinc-950/80 p-5 hover:border-amber-500/50 transition"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm">
                  🤖
                </span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] text-amber-300">
                  Active
                </span>
              </div>
              <h2 className="text-base font-bold text-white group-hover:text-amber-300 transition">
                Autonomous Agents
              </h2>
              <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                Multi-step reasoning, mode switching aur live step trace ke
                saath tasks run karo.
              </p>
            </Link>

            <Link
              href="/Product/deep"
              className="group rounded-2xl border border-zinc-800/90 bg-zinc-950/80 p-5 hover:border-amber-500/40 transition"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm">
                  🔍
                </span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] text-amber-300">
                  Active
                </span>
              </div>
              <h2 className="text-base font-bold text-white group-hover:text-amber-300 transition">
                Deep Search Engine
              </h2>
              <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                Scoped search passes, synthesized answers aur structured source
                cards dekho.
              </p>
            </Link>

            <Link
              href="/Product/code"
              className="group rounded-2xl border border-zinc-800/90 bg-zinc-950/80 p-5 hover:border-amber-500/40 transition"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm">
                  {"</>"}
                </span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] text-amber-300">
                  Active
                </span>
              </div>
              <h2 className="text-base font-bold text-white group-hover:text-amber-300 transition">
                App & Code Builder
              </h2>
              <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                Starter templates edit karo, component preview dekho, aur build
                checks chalao.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <footer className="max-w-6xl w-full mx-auto text-center text-xs text-zinc-600 pt-4">
        NovaAI Workspace • Error 404
      </footer>
    </main>
  );
}
