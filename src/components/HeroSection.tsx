"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200/70 pt-14 pb-20 sm:pt-20 sm:pb-28 dark:border-white/10"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/15 via-sky-400/10 to-transparent blur-3xl dark:from-indigo-500/20 dark:via-sky-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{SITE_CONFIG.availabilityText}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-mono text-sm font-medium text-indigo-600 sm:text-base dark:text-indigo-400"
            >
              {SITE_CONFIG.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-white"
            >
              Full-Stack Developer Building{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-sky-500 to-indigo-400 bg-clip-text text-transparent">
                Modern Web Experiences.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
            >
              {SITE_CONFIG.intro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/80 px-5 py-3 text-sm font-semibold text-zinc-900 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-zinc-100 dark:hover:border-white/25 dark:hover:bg-white/10"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex items-center gap-3"
            >
              <span className="text-xs font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-500">
                Connect
              </span>
              <span className="h-px w-6 bg-zinc-300 dark:bg-white/15" />
              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (placeholder link)"
                  title="GitHub (Placeholder)"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white/70 text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (placeholder link)"
                  title="LinkedIn (Placeholder)"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white/70 text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.email}
                  aria-label="Send email to placeholder address"
                  title={`Email: ${SITE_CONFIG.email}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white/70 text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500/25 via-sky-500/15 to-transparent blur-xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 p-3 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/80">
                <div className="aspect-[8/9] overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-950 dark:border-white/10">
                  <img
                    src={SITE_CONFIG.profileImage}
                    alt={`${SITE_CONFIG.name} — Full-Stack Developer portrait placeholder`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl border border-zinc-200/70 bg-zinc-50 px-3.5 py-2.5 dark:border-white/10 dark:bg-zinc-950/70">
                  <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                    <Terminal className="h-3.5 w-3.5 text-indigo-500" />
                    <span className="font-mono">TypeScript · React · Node · SQL</span>
                  </div>
                  <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                    Full-Stack
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
