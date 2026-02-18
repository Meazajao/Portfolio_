"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { projects } from "@/content/projects";
import { Github, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function ProjectsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = projects.length;
  const project = projects[index];

  const go = (i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  };

  const next = () => go((index + 1) % total);
  const prev = () => go((index - 1 + total) % total);

  const variants = {
    enter: (d: number) => ({ opacity: 0, y: d * 20 }),
    center: { opacity: 1, y: 0 },
    exit: (d: number) => ({ opacity: 0, y: d * -20 }),
  };

  return (
    <section className="w-full">
      <Container>
        <div className="mx-auto max-w-5xl px-6 w-full flex flex-col justify-center">

          {/* HEADER */}
          <div className="mb-10">
            <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-(--accent) mb-3">
              Selected work
            </p>

            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-(--text)">
                Projects
              </h2>

              <p className="text-sm text-(--muted) leading-relaxed max-w-55 sm:text-right">
                School & personal work from my Fullstack studies.
              </p>
            </div>

            <div className="mt-6 h-px w-full bg-(--accent-soft)" />
          </div>

          {/* SLIDE */}
          <div className="relative min-h-95">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={project.title}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center border-l-2 border-(--accent-soft) pl-6"
              >
                {/* IMAGE */}
                <Link
                  href={project.live}
                  target="_blank"
                  className="group relative block aspect-4/3 max-h-80 overflow-hidden rounded-xl bg-(--card) ring-1 ring-(--border) hover:ring-(--accent) transition"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>

                {/* CONTENT */}
                <div className="flex flex-col gap-6">

                  <span className="text-[11px] font-medium tracking-[0.2em] text-(--muted)">
                    {String(index + 1).padStart(2, "0")} —{" "}
                    {String(total).padStart(2, "0")}
                  </span>

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-(--text)">
                      {project.title}
                    </h3>

                    {project.repo && (
                      <Link
                        href={project.repo}
                        target="_blank"
                        className="text-(--muted) hover:text-(--accent) transition"
                      >
                        <Github size={18} />
                      </Link>
                    )}
                  </div>

                  <div className="h-px bg-(--border)" />

                  <p className="text-sm leading-[1.8] text-(--muted)">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool: string) => (
                      <span
                        key={tool}
                        className="rounded-full border border-(--border) px-3 py-1 text-[11px] text-(--muted) hover:border-(--accent) transition"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={project.live}
                    target="_blank"
                    className="inline-flex w-fit items-center gap-2 text-sm font-medium text-(--accent) hover:opacity-80 transition"
                  >
                    View live <ArrowUpRight size={13} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* NAV */}
          <div className="mt-8 flex items-center justify-between">

            {/* dots */}
            <div className="flex items-center gap-2">
              {Array.from({ length: total }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === index
                      ? "h-1.5 w-5 bg-(--accent)"
                      : "h-1.5 w-1.5 bg-(--border) hover:bg-(--accent-soft)"
                  }`}
                />
              ))}
            </div>

            {/* arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                className="h-8 w-8 rounded-full border border-(--border) flex items-center justify-center text-(--muted) hover:border-(--accent) hover:text-(--accent) transition"
              >
                ‹
              </button>

              <button
                onClick={next}
                className="h-8 w-8 rounded-full border border-(--border) flex items-center justify-center text-(--muted) hover:border-(--accent) hover:text-(--accent) transition"
              >
                ›
              </button>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
