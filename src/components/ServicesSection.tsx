"use client";

import React from "react";
import {
  Database,
  Gauge,
  Layers,
  Layout,
  Server,
  Webhook,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

const ICON_MAP: Record<ServiceItem["iconName"], React.ElementType> = {
  layers: Layers,
  layout: Layout,
  server: Server,
  webhook: Webhook,
  database: Database,
  gauge: Gauge,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-zinc-200/70 py-20 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="How I can help your team or product."
          description="Practical full-stack capabilities tailored for startups, freelance clients, and engineering teams building modern web software."
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <StaggerItem key={service.title}>
                <div className="group flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/35 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/35">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:border-indigo-400/20 dark:bg-indigo-500/15 dark:text-indigo-400 dark:group-hover:bg-indigo-500 dark:group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {service.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-200/70 pt-4 dark:border-white/10">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-white/5 dark:text-zinc-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
