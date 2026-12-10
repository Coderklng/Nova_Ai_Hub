"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  Zap,
  Rocket,
  ArrowRight,
  Play,
  Sparkles,
  FileSearch,
  Code2,
  Database,
  Layers,
} from "lucide-react";

interface HeroSectionProps {
  onStartFree?: () => void;
  onWatchDemo?: () => void;
}

type Ripple = {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
  hue: "amber" | "cyan";
};

const FLOATING_BADGES = [
  {
    title: "Deep Research",
    subtitle: "Find anything",
    agentState: "Researching Sources",
    icon: FileSearch,
    position: "lg:top-4 lg:left-4",
    color: "text-sky-400 border-sky-500/30 bg-sky-500/10",
    floatY: [-4, 5, -4],
    duration: 3.6,
  },
  {
    title: "Build Apps",
    subtitle: "In seconds",
    agentState: "Compiling Code",
    icon: Code2,
    position: "lg:top-6 lg:right-4",
    color: "text-blue-400 border-blue-500/30 bg-blue-500/10",
    floatY: [5, -4, 5],
    duration: 4.1,
  },
  {
    title: "Analyze Data",
    subtitle: "With AI",
    agentState: "Crunching Signals",
    icon: Database,
    position: "lg:top-1/2 lg:-translate-y-1/2 lg:left-2",
    color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    floatY: [-5, 4, -5],
    duration: 3.9,
  },
  {
    title: "Multimodal Input",
    subtitle: "Images & audio",
    agentState: "Reading Context",
    icon: Layers,
    position: "lg:bottom-4 lg:left-8",
    color: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    floatY: [4, -5, 4],
    duration: 4.3,
  },
  {
    title: "Automate Tasks",
    subtitle: "With Agents",
    agentState: "Executing Flow",
    icon: Zap,
    position: "lg:bottom-6 lg:right-4",
    color: "text-orange-400 border-orange-500/30 bg-orange-500/10",
    floatY: [-4, 6, -4],
    duration: 3.8,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection({
  onStartFree,
  onWatchDemo,
}: HeroSectionProps) {
  const [activeAgentState, setActiveAgentState] = useState<string>("Core Active");

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const lastSpawnRef = useRef<number>(0);

  // Smooth eye tracking with Framer Motion
  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 180, damping: 18 });
  const eyeY = useSpring(rawEyeY, { stiffness: 180, damping: 18 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = sectionRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      const rect = container.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const nextRipples: Ripple[] = [];

      for (const r of ripplesRef.current) {
        r.radius += r.speed;
        const progress = r.radius / r.maxRadius;
        const currentAlpha = Math.max(0, r.alpha * (1 - progress));

        if (progress < 1 && currentAlpha > 0.005) {
          // Outer water wave ring
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle =
            r.hue === "amber"
              ? `rgba(251, 191, 36, ${currentAlpha})`
              : `rgba(56, 189, 248, ${currentAlpha * 0.85})`;
          ctx.lineWidth = 1.6 * (1 - progress * 0.5);
          ctx.stroke();

          // Inner secondary reflection ring
          if (r.radius > 10) {
            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius * 0.72, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 255, 255, ${currentAlpha * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // Subtle water shimmer fill
          const grad = ctx.createRadialGradient(
            r.x,
            r.y,
            Math.max(0, r.radius * 0.4),
            r.x,
            r.y,
            r.radius
          );
          grad.addColorStop(0, "rgba(251, 191, 36, 0)");
          grad.addColorStop(
            0.85,
            r.hue === "amber"
              ? `rgba(245, 158, 11, ${currentAlpha * 0.06})`
              : `rgba(56, 189, 248, ${currentAlpha * 0.05})`
          );
          grad.addColorStop(1, "rgba(251, 191, 36, 0)");

          ctx.fillStyle = grad;
          ctx.fill();

          nextRipples.push(r);
        }
      }

      ripplesRef.current = nextRipples;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const spawnRipple = (
    clientX: number,
    clientY: number,
    burst = false
  ) => {
    const container = sectionRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const now = performance.now();
    if (!burst && now - lastSpawnRef.current < 55) return;
    lastSpawnRef.current = now;

    if (burst) {
      ripplesRef.current.push(
        {
          x,
          y,
          radius: 6,
          maxRadius: 155,
          alpha: 0.55,
          speed: 2.6,
          hue: "amber",
        },
        {
          x,
          y,
          radius: 2,
          maxRadius: 115,
          alpha: 0.45,
          speed: 2.1,
          hue: "cyan",
        }
      );
    } else {
      ripplesRef.current.push({
        x,
        y,
        radius: 4,
        maxRadius: 95,
        alpha: 0.34,
        speed: 1.7,
        hue: ripplesRef.current.length % 3 === 0 ? "cyan" : "amber",
      });
    }

    // Move robot eyes subtly toward cursor
    const centerX = rect.left + rect.width * 0.72;
    const centerY = rect.top + rect.height * 0.5;
    const dx = Math.max(-4, Math.min(4, (clientX - centerX) / 90));
    const dy = Math.max(-3, Math.min(3, (clientY - centerY) / 90));
    rawEyeX.set(dx);
    rawEyeY.set(dy);
  };

  return (
    <motion.section
      ref={sectionRef}
      id="product"
      onPointerMove={(e) => spawnRipple(e.clientX, e.clientY, false)}
      onPointerDown={(e) => spawnRipple(e.clientX, e.clientY, true)}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-[#0d0a07] via-[#070b14] to-[#081224] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14 shadow-2xl"
    >
      {/* Interactive Water Ripple Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      />

      {/* Ambient Background Glows */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.14, 0.22, 0.14] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber-500 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.16, 0.25, 0.16] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-blue-600 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Hero Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 space-y-5 text-left"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-200"
          >
            <Zap size={13} className="text-amber-400" />
            <span>The Next-Gen Agentic AI</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.06]"
          >
            Your AI Agent.
            <br />
            For{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              Anything.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-lg text-sm sm:text-base text-zinc-300/90 leading-relaxed"
          >
            Plan, research, create and execute — with NovaAI, your all-in-one
            agentic AI assistant. Move your cursor to ripple the core.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
          >
            <motion.button
              type="button"
              onClick={onStartFree}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/25 transition hover:brightness-110"
            >
              <Rocket size={16} />
              <span>Start for Free</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </motion.button>

            <motion.button
              type="button"
              onClick={onWatchDemo}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
            >
              <Play size={14} className="fill-current" />
              <span>Watch Demo</span>
            </motion.button>
          </motion.div>

          {/* Trusted Users Stack */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <div className="flex -space-x-2">
              {["R", "P", "A", "K", "S"].map((initial, idx) => (
                <div
                  key={idx}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#080b12] bg-gradient-to-br from-amber-400 to-blue-500 text-[11px] font-bold text-zinc-950"
                >
                  {initial}
                </div>
              ))}
            </div>
            <p className="text-xs text-zinc-400">
              Trusted by <span className="font-semibold text-white">5M+</span>{" "}
              users worldwide
            </p>
          </motion.div>
        </motion.div>

        {/* Right Visual Core: Agentic Robot + Floating Badges */}
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center lg:min-h-[400px]">
          {/* Subtle Orbital Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none hidden lg:block absolute h-64 w-64 rounded-full border border-dashed border-amber-400/20"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none hidden lg:block absolute h-48 w-48 rounded-full border border-sky-400/20"
          />

          {/* Central Agentic Robot */}
          <motion.div
            animate={{
              y: [-6, 6, -6],
              rotate: [-1.5, 1.5, -1.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.04 }}
            className="relative z-10 my-3 flex h-44 w-44 sm:h-52 sm:w-52 flex-col items-center justify-center rounded-full border border-amber-300/40 bg-gradient-to-b from-slate-900 via-[#0a1326] to-amber-950/70 shadow-[0_0_55px_rgba(251,191,36,0.25)]"
          >
            {/* Antenna */}
            <div className="flex flex-col items-center">
              <motion.span
                animate={{
                  scale: [1, 1.35, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)]"
              />
              <span className="h-2 w-0.5 bg-amber-400/60" />
            </div>

            {/* Robot Head / Visor */}
            <div className="relative flex h-16 w-24 items-center justify-center rounded-2xl border border-amber-400/45 bg-zinc-950/90 shadow-inner">
              <span className="absolute -left-1.5 h-6 w-1.5 rounded-l bg-amber-400/70" />
              <span className="absolute -right-1.5 h-6 w-1.5 rounded-r bg-amber-400/70" />

              {/* Glowing Eyes with Cursor Tracking + Blink */}
              <motion.div
                style={{ x: eyeX, y: eyeY }}
                className="flex items-center gap-3.5"
              >
                <motion.span
                  animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    times: [0, 0.44, 0.48, 0.52, 1],
                    ease: "easeInOut",
                  }}
                  className="h-3.5 w-3.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.95)]"
                />
                <motion.span
                  animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    times: [0, 0.44, 0.48, 0.52, 1],
                    ease: "easeInOut",
                  }}
                  className="h-3.5 w-3.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.95)]"
                />
              </motion.div>
            </div>

            {/* Live Agent Status Label */}
            <motion.span
              key={activeAgentState}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300"
            >
              <Sparkles size={10} className="text-amber-300" />
              {activeAgentState}
            </motion.span>
          </motion.div>

          {/* Mobile Grid / Desktop Floating Pills */}
          <div className="mt-4 grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3 lg:mt-0 lg:block">
            {FLOATING_BADGES.map((badge, i) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: badge.floatY,
                  }}
                  transition={{
                    opacity: { delay: 0.2 + i * 0.07, duration: 0.4 },
                    scale: { delay: 0.2 + i * 0.07, duration: 0.4 },
                    y: {
                      duration: badge.duration,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  whileHover={{ scale: 1.05 }}
                  onMouseEnter={() => setActiveAgentState(badge.agentState)}
                  onMouseLeave={() => setActiveAgentState("Core Active")}
                  className={`lg:absolute ${badge.position} z-20 flex cursor-default items-center gap-2.5 rounded-xl border border-zinc-800/90 bg-zinc-950/85 px-3 py-2 backdrop-blur-md shadow-lg transition-colors hover:border-amber-400/40`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${badge.color}`}
                  >
                    <Icon size={15} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      {badge.title}
                    </p>
                    <p className="truncate text-[10px] text-zinc-400">
                      {badge.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
