"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/config";
import { projects } from "@/data/projects";
import { springPresets, useReducedMotion } from "@/lib/animations";

interface ProjectsListProps {
  limit?: number;
}

export default function ProjectsList({ limit = 7 }: ProjectsListProps) {
  const displayed = projects.slice(0, limit);
  const reduced = useReducedMotion();

  return (
    <section className="space-y-6">
      <div className="space-y-0">
        <h2 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          RECENT
        </h2>
        <h2 className="text-5xl font-extrabold tracking-tight text-muted-foreground sm:text-6xl lg:text-7xl">
          PROJECTS
        </h2>
      </div>

      <div className="space-y-3">
        {displayed.map((project, index) => (
          <motion.a
            key={project.id}
            href={project.href}
            initial={reduced ? {} : { opacity: 0, y: 12 }}
            whileInView={reduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ ...springPresets.gentle, delay: index * 0.05 }}
            whileHover={reduced ? {} : { x: 4, scale: 1.01 }}
            className={cn(
              "group flex items-center gap-4 rounded-xl bg-card p-3 ring-1 ring-foreground/5 transition-all",
              "hover:bg-muted hover:ring-foreground/10",
            )}
          >
            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg sm:size-16">
              <Image
                src={asset(project.image)}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-bold text-foreground sm:text-base">
                {project.title}
              </p>
              <p className="truncate text-xs text-muted-foreground sm:text-sm">
                {project.subtitle}
              </p>
            </div>

            <motion.div
              whileHover={{ x: 3 }}
              transition={springPresets.microBounce}
            >
              <ArrowRight className="size-4 shrink-0 text-[#F46C38] opacity-0 transition-opacity group-hover:opacity-100 sm:size-5" />
            </motion.div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
