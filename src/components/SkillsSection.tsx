"use client";

import React from "react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { TechIcon } from "@/components/TechIcons";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200/70 py-20 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & technologies across the full stack."
          description="A clean breakdown of the languages, frameworks, databases, and developer tooling I work with to ship modern web software."
        />

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <StaggerItem key={category.title}>
              <div className="flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-colors hover:border-indigo-500/35 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/30">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {category.title}
                  </h3>
                  <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
                    {category.items.length} tools
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {category.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-zinc-50/80 px-3 py-2 text-sm font-medium text-zinc-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-indigo-400/40 dark:hover:bg-zinc-900"
                    >
                      <TechIcon iconKey={skill.iconKey} className="h-4 w-4 shrink-0" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
