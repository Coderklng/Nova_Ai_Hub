"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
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

  return (
    <motion.section
      id="product"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-[#0d0a07] via-[#070b14] to-[#081224] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14 shadow-2xl"
    >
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
            agentic AI assistant.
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
              {/* Left & Right Ear Accents */}
              <span className="absolute -left-1.5 h-6 w-1.5 rounded-l bg-amber-400/70" />
              <span className="absolute -right-1.5 h-6 w-1.5 rounded-r bg-amber-400/70" />

              {/* Glowing Eyes with Blink */}
              <div className="flex items-center gap-3.5">
                <motion.span
                  animate={{
                    scaleY: [1, 1, 0.1, 1, 1],
                    x: [-1, 1.5, 0, -1],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    times: [0, 0.44, 0.48, 0.52, 1],
                    ease: "easeInOut",
                  }}
                  className="h-3.5 w-3.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.95)]"
                />
                <motion.span
                  animate={{
                    scaleY: [1, 1, 0.1, 1, 1],
                    x: [-1, 1.5, 0, -1],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    times: [0, 0.44, 0.48, 0.52, 1],
                    ease: "easeInOut",
                  }}
                  className="h-3.5 w-3.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.95)]"
                />
              </div>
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
