"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  Github,
  Info,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/MotionPrimitives";

const CATEGORIES = ["All", "Full-Stack", "Dashboard", "CMS"] as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/70 py-20 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected sample builds & full-stack concepts."
            description="Showcase templates demonstrating frontend craft, API design, and database modeling. Repository and live demo URLs are clearly marked placeholders ready to be replaced."
          />

          {/* Interactive Filter Pills */}
          <Reveal className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/25"
                      : "border border-zinc-200 bg-white/70 text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-indigo-400/40"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-200/80 bg-zinc-950 dark:border-white/10">
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} preview thumbnail`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-zinc-950/75 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-200 backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.isPlaceholder ? (
                      <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-200 backdrop-blur-md">
                        Sample Project
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                      {project.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Inspect architecture details for ${project.title}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:text-zinc-400 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Overview</span>
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Placeholder Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-4 dark:border-white/10">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Placeholder GitHub link: ${project.githubUrl}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub (Placeholder)</span>
                    </a>
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Placeholder Demo link: ${project.liveDemoUrl}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                    >
                      <span>Live Demo (Placeholder)</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Overview Modal */}
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-white/15 dark:bg-zinc-900"
            >
              <div className="relative aspect-[16/9] w-full border-b border-zinc-200 bg-zinc-950 dark:border-white/10">
                <img
                  src={activeProject.thumbnail}
                  alt={`${activeProject.title} enlarged mockup`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project overview"
                  className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950/75 text-white backdrop-blur-md transition-colors hover:bg-zinc-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-indigo-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-indigo-600 dark:text-indigo-300">
                    {activeProject.category}
                  </span>
                  <span className="rounded-md bg-amber-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-amber-700 dark:text-amber-300">
                    Sample Project Template
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-zinc-900 dark:text-zinc-100"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {activeProject.shortDescription}
                </p>

                <h4 className="mt-5 font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                  Key Features & Architecture
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                  <span>
                    Placeholder links are configured in{" "}
                    <code className="font-mono text-zinc-800 dark:text-zinc-200">
                      src/data/portfolio.ts
                    </code>
                    . Replace them with your live repository and deployment URLs.
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
