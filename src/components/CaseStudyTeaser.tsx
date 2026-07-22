"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";

const RESULTS = [
  { value: "99.9%", label: "Uptime after rollout" },
  { value: "1,000+", label: "Users connected" },
  { value: "0", label: "Complaints in 2 weeks" },
];

export function CaseStudyTeaser() {
  return (
    <section id="case-study" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass relative grid grid-cols-1 gap-12 overflow-hidden rounded-3xl p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-16"
        >
          <div
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full opacity-25 blur-[100px]"
            style={{ background: "radial-gradient(circle, var(--accent-cyan), transparent 70%)" }}
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-accent-cyan">
              Case Study
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              From 1.2 Mbps dropouts to 99.9% uptime for 1,000+ students
            </h2>
            <p className="mt-4 max-w-lg text-base text-muted">
              Rockwell Business School&apos;s network was buckling under smart
              classrooms and cloud-based learning platforms. Here&apos;s how
              Cloudbox99 rebuilt their backbone — and now runs their IT day to day.
            </p>
            <Link
              href="/case-study/rbs"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white"
            >
              Read the full case study
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="relative flex flex-col gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <Quote className="h-5 w-5 text-accent-cyan" />
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Zero complaints for two weeks straight — a record for RBS since
                going online.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {RESULTS.map((r) => (
                <div
                  key={r.label}
                  className="rounded-2xl border border-white/[0.06] bg-surface px-3 py-5 text-center"
                >
                  <div className="text-gradient font-display text-xl font-bold sm:text-2xl">
                    {r.value}
                  </div>
                  <div className="mt-1 text-[11px] leading-tight text-muted">{r.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
