"use client";

import Image from "next/image";
import Link from "next/link";
import { Github } from "lucide-react";
import type { Project } from "@/content/projects";
import { motion } from "framer-motion";

export default function ProjectEditorial({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col gap-6"
    >
      <div className="text-center">
        <h3 className="text-xl font-semibold tracking-tight text-(--text)">
          {project.title}
        </h3>

        <p className="mt-3 text-sm text-(--muted)">Tools used:</p>

        <p className="mt-2 text-sm text-(--muted)">
          {project.tools.join(" · ")}
        </p>

        <Link
          href={project.repo}
          target="_blank"
          className="mt-3 inline-flex items-center gap-1 text-sm text-(--accent) hover:underline"
        >
          <Github size={14} />
          GitHub
        </Link>
      </div>

      <Link
        href={project.live}
        target="_blank"
        className="group relative overflow-hidden rounded-xl"
        aria-label={`Open ${project.title}`}
      >
        <Image
          src={project.image}
          alt={project.title}
          width={900}
          height={600}
          className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>
    </motion.div>
  );
}
