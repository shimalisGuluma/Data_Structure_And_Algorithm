"use client";

import React from "react";
import { BookOpen } from "lucide-react";
import { JOURNEY_TIMELINE } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/MotionPrimitives";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-zinc-200/70 py-20 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Experience & Learning Journey"
            title="Continuous progression across the stack."
            description="An editable timeline template outlining technical learning milestones and project-based experience. Replace these sample entries with your own dates and roles."
          />
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400">
              <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
              <span>Editable Sample Timeline</span>
            </span>
          </Reveal>
        </div>

        <div className="relative mt-12 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-zinc-200 sm:before:left-[19px] dark:before:bg-white/10">
          {JOURNEY_TIMELINE.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06} className="relative pl-11 sm:pl-14">
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute top-6 left-[9px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-indigo-500 bg-white ring-4 ring-white sm:left-[13px] dark:bg-zinc-950 dark:ring-zinc-950"
              />

              <div className="rounded-2xl border border-zinc-200/90 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-colors hover:border-indigo-500/35 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/35">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
                    {item.context}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
