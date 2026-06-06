"use client";

import { motion } from "framer-motion";
import { Cog, TestTube, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { springPresets, useReducedMotion } from "@/lib/animations";

const cards = [
  {
    id: "automation",
    bg: "bg-[#F46C38]",
    icon: Cog,
    iconColor: "text-white",
    text: "AUTOMATION ARCHITECTURE",
    textColor: "text-white",
  },
  {
    id: "precision",
    bg: "bg-[#C5FF41]",
    icon: TestTube,
    iconColor: "text-black",
    text: "PRECISION TESTING",
    textColor: "text-black",
  },
];

export default function SkillCards() {
  const reduced = useReducedMotion();

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            initial={reduced ? {} : { opacity: 0, y: 20, scale: 0.97 }}
            whileInView={reduced ? {} : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ ...springPresets.gentle, delay: index * 0.1 }}
            whileHover={reduced ? {} : { scale: 1.03 }}
            className={cn(
              "group relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-shadow cursor-pointer",
              card.bg,
            )}
          >
            <motion.div
              initial={reduced ? {} : { scale: 0, rotate: -15 }}
              whileInView={reduced ? {} : { scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...springPresets.bouncy, delay: index * 0.1 + 0.15 }}
              className={cn("mb-4", card.iconColor)}
            >
              <Icon className="size-8" />
            </motion.div>

            <p
              className={cn(
                "text-lg font-bold leading-tight sm:text-xl",
                card.textColor,
              )}
            >
              {card.text}
            </p>

            <div
              className={cn(
                "mt-6 flex items-center justify-end",
                card.textColor,
              )}
            >
              <motion.div
                whileHover={{ rotate: -45, scale: 1.1 }}
                transition={springPresets.microBounce}
                className={cn(
                  "flex size-10 items-center justify-center rounded-full transition-colors",
                  card.id === "automation"
                    ? "bg-white/20 text-white hover:bg-white/30"
                    : "bg-black/10 text-black hover:bg-black/20",
                )}
              >
                <ArrowRight className="size-5" />
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
}
