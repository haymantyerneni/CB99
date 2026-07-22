"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

const STATS = [
  { value: "99.9%", label: "Uptime SLA" },
  { value: "24/7", label: "Live Support" },
  { value: "15-Day", label: "Free Trial" },
  { value: "Multi-Region", label: "Data Centers" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-28 md:pt-48 md:pb-36">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="pointer-events-none absolute inset-0 bg-noise" />
      <div
        className="animate-float pointer-events-none absolute left-1/2 top-[-10%] h-[560px] w-[560px] -translate-x-1/2 rounded-full opacity-40 blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--accent-violet), transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute right-[8%] top-[20%] h-[320px] w-[320px] rounded-full opacity-30 blur-[100px]"
        style={{ background: "radial-gradient(circle, var(--accent-cyan), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass mx-auto mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent-cyan" />
          Now onboarding new infrastructure clients
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Cloud infrastructure
          <br />
          built for{" "}
          <span className="text-gradient bg-[length:200%_auto] animate-gradient-x">
            uptime, speed &amp; scale
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-6 max-w-2xl text-balance text-base text-muted sm:text-lg"
        >
          Cloudbox99 is your one-stop shop for VPS hosting, dedicated servers,
          cloud storage, backup &amp; disaster recovery, and a 24/7 Security
          Operations Center — flexible, scalable, and backed by dedicated
          support at no extra cost, for life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
        >
          <a
            href="#pricing"
            className="group glow-cyan inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            Start your 15-day free trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#services"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <ShieldCheck className="h-4 w-4 text-accent-cyan" />
            Explore infrastructure
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="glass mx-auto mt-16 grid max-w-3xl grid-cols-2 divide-y divide-white/[0.06] rounded-2xl sm:grid-cols-4 sm:divide-y-0 sm:divide-x"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 px-4 py-6">
              <dt className="font-display text-2xl font-semibold text-white">{stat.value}</dt>
              <dd className="text-xs text-muted">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
