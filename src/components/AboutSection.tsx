"use client";

import React from "react";
import { Compass, Cpu, Sparkles } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

const principleIcons = [Sparkles, Cpu, Compass];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-zinc-200/70 py-20 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ABOUT_CONTENT.eyebrow}
          title={ABOUT_CONTENT.heading}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <Reveal className="space-y-5 lg:col-span-7">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-zinc-400"
              >
                {paragraph}
              </p>
            ))}
            <div className="pt-2">
              <span className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400">
                Editable bio in src/data/portfolio.ts
              </span>
            </div>
          </Reveal>

          {/* Engineering Principles */}
          <StaggerGrid className="space-y-4 lg:col-span-5">
            {ABOUT_CONTENT.principles.map((item, idx) => {
              const Icon = principleIcons[idx % principleIcons.length];
              return (
                <StaggerItem key={item.title}>
                  <div className="group rounded-2xl border border-zinc-200/90 bg-white/80 p-5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/35 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/35">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
