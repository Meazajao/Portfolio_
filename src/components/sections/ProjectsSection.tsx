"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { projects } from "@/content/projects";
import { ChevronLeft, ChevronRight, Github, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function ProjectsSection() {
  const [index, setIndex] = useState(0);

  const items = useMemo(() => projects, []);
  const total = items.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const project = items[index];

  return (
    <div className="h-full flex items-center">
      <Container>
        <div className="w-full">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="text-sm font-semibold tracking-wide text-(--accent)">
              PROJECTS
            </div>
            <div className="mx-auto mt-3 h-0.5 w-10 rounded-full bg-(--accent)" />
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-(--text) sm:text-4xl">
              Selected work
            </h2>
            <p className="mt-3 text-(--muted)">
              One project at a time — swipe or use arrows.
            </p>
          </div>

          {/* Slider */}
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-(--card) ring-1 ring-(--border) shadow-sm">
            <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
              {/* Image */}
              <div className="relative aspect-16/10 lg:aspect-auto lg:h-105">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Link
                      href={project.live}
                      target="_blank"
                      className="group block h-full w-full"
                      aria-label={`Open live: ${project.title}`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                      />

                      {/* subtle hover */}
                      <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/4" />

                      <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-(--card)/90 px-3 py-1 text-xs font-semibold text-(--text) ring-1 ring-(--border) backdrop-blur">
                        Open live <ArrowUpRight size={14} />
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between p-6 lg:h-105">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.title + "-text"}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    <div className="text-sm font-semibold tracking-wide text-(--muted)">
                      {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </div>

                    <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-(--text)">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-(--muted) leading-7">
                      {/*{project.description} */}
                    </p>

                    <div className="mt-5 text-sm text-(--muted)">
                      <span className="font-semibold text-(--text)">Tools:</span>{" "}
                      {project.tools.join(" · ")}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Link
                      href={project.repo}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-full bg-(--bg) px-4 py-2 text-sm font-semibold text-(--text) ring-1 ring-(--border) hover:ring-(--accent) transition"
                    >
                      <Github size={16} />
                      GitHub
                    </Link>

                    <Link
                      href={project.live}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-full bg-(--accent) px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition"
                    >
                      Live <ArrowUpRight size={16} />
                    </Link>
                  </div>

                  {/* arrows */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={prev}
                      aria-label="Previous project"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-(--bg) ring-1 ring-(--border) text-(--text) hover:ring-(--accent) transition"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={next}
                      aria-label="Next project"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-(--bg) ring-1 ring-(--border) text-(--text) hover:ring-(--accent) transition"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to project ${i + 1}`}
                className={[
                  "h-2.5 rounded-full transition-all",
                  i === index ? "w-8 bg-(--accent)" : "w-2.5 bg-(--border) hover:bg-(--muted)",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
