"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { experiences } from "@/data/experiences";
import { springPresets, useReducedMotion } from "@/lib/animations";

interface ExperienceTimelineProps {
  limit?: number;
}

export default function ExperienceTimeline({
  limit = 4,
}: ExperienceTimelineProps) {
  const displayed = experiences.slice(0, limit);
  const reduced = useReducedMotion();

  return (
    <section className="space-y-6">
      <div className="space-y-0">
        <h2 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          8+ YEARS OF
        </h2>
        <h2 className="text-5xl font-extrabold tracking-tight text-muted-foreground sm:text-6xl lg:text-7xl">
          EXPERIENCE
        </h2>
      </div>

      <div className="space-y-0">
        {displayed.map((exp, index) => (
          <motion.a
            key={exp.id}
            href={exp.href ?? "#"}
            initial={reduced ? {} : { opacity: 0, y: 12 }}
            whileInView={reduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ ...springPresets.gentle, delay: index * 0.05 }}
            whileHover={reduced ? {} : { x: 4, scale: 1.005 }}
            className={cn(
              "group flex items-start gap-4 border-b border-border/40 py-6 last:border-b-0",
              "hover:border-border/80 transition-colors",
            )}
          >
            <div className="flex-1 min-w-0">
              <p className="text-lg font-extrabold text-foreground">
                {exp.company}{" "}
                <span className="text-[#F46C38]">&mdash;</span>{" "}
                <span className="text-muted-foreground">{exp.designation}</span>
              </p>

              <ul className="mt-3 space-y-1.5">
                {exp.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#F46C38]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <span className="hidden shrink-0 text-right text-xs text-muted-foreground/70 sm:block sm:text-sm pt-1">
              {exp.period}
            </span>

            <motion.div
              whileHover={{ x: 3 }}
              transition={springPresets.microBounce}
              className="pt-1"
            >
              <ArrowRight className="size-4 shrink-0 text-[#F46C38] opacity-0 transition-opacity group-hover:opacity-100 sm:size-5" />
            </motion.div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
