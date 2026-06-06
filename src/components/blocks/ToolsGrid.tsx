"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Code,
  MonitorPlay,
  FlaskConical,
  Globe,
  Container,
  Cog,
  Ship,
  Database,
  Gauge,
  FileText,
  Send,
  GitBranch,
  Ticket,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { tools } from "@/data/tools";
import { springPresets, useReducedMotion } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  Python: Code,
  Playwright: MonitorPlay,
  PyTest: FlaskConical,
  Selenium: Globe,
  Docker: Container,
  Jenkins: Cog,
  Kubernetes: Ship,
  SQL: Database,
  Flask: FlaskConical,
  Locust: Gauge,
  "Gherkin/BDD": FileText,
  Postman: Send,
  Git: GitBranch,
  JIRA: Ticket,
};

const colorMap: Record<string, string> = {
  Python: "#3776AB",
  Playwright: "#45BA4B",
  PyTest: "#009688",
  Selenium: "#43B02A",
  Docker: "#2496ED",
  Jenkins: "#D33833",
  Kubernetes: "#326CE5",
  SQL: "#336791",
  Flask: "#000000",
  Locust: "#47BAC1",
  "Gherkin/BDD": "#2D9A46",
  Postman: "#FF6C37",
  Git: "#F05032",
  JIRA: "#0052CC",
};

export default function ToolsGrid() {
  const reduced = useReducedMotion();

  return (
    <section className="space-y-6">
      <div className="space-y-0">
        <h2 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          PREMIUM
        </h2>
        <h2 className="text-5xl font-extrabold tracking-tight text-muted-foreground sm:text-6xl lg:text-7xl">
          TOOLS
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {tools.map((tool, index) => {
          const Icon = iconMap[tool.name];
          const tint = colorMap[tool.name] ?? "#FFFFFF";

          return (
            <motion.a
              key={tool.id}
              href={tool.href ?? "#"}
              initial={reduced ? {} : { opacity: 0, y: 16 }}
              whileInView={reduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ ...springPresets.gentle, delay: index * 0.04 }}
              whileHover={reduced ? {} : { scale: 1.03 }}
              className={cn(
                "group flex items-center gap-4 rounded-xl bg-card p-4 ring-1 ring-foreground/5 transition-all",
                "hover:bg-muted hover:ring-foreground/10",
              )}
            >
              <motion.div
                initial={reduced ? {} : { scale: 0, rotate: -10 }}
                whileInView={reduced ? {} : { scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ ...springPresets.bouncy, delay: index * 0.04 + 0.1 }}
                className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted ring-1 ring-foreground/5"
                style={{ color: tint }}
              >
                <Icon className="size-5" />
              </motion.div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-foreground">
                  {tool.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {tool.description}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
