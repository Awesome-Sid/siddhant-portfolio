"use client";

import { motion } from "framer-motion";
import { springPresets, staggerContainer, useReducedMotion } from "@/lib/animations";
import QualityEngineAnimation from "./QualityEngineAnimation";

const fadeInDown = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: springPresets.gentle },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: springPresets.gentle },
};

const decorativeBlurVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: [0, 0.15, 0.08],
    scale: [0.8, 1.1, 1],
    transition: { duration: 2, ease: "easeOut" as const },
  },
};

export default function HeroSection() {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <section className="space-y-8 py-12 sm:py-16">
        <div className="space-y-0">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl text-foreground">
            SENIOR
          </h1>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl text-muted-foreground">
            SDET
          </h1>
        </div>
        <p className="max-w-xl text-lg text-foreground/80 leading-relaxed">
          Scalable test automation across the stack — building robust frameworks, intelligent pipelines, and quality gates that ship with confidence.
        </p>
        <p className="max-w-2xl text-base text-muted-foreground leading-relaxed">
          8+ years of experience building production-grade test automation
          frameworks across AdTech and FinTech domains. Expert in Python,
          Playwright, PyTest, and CI/CD pipelines. Proven track record of
          shipping robust quality engineering solutions at PubMatic and
          Accenture, accelerating delivery velocity by 40% while maintaining
          95% test coverage.
        </p>
      </section>
    );
  }

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="relative space-y-8 py-12 sm:py-16 overflow-hidden"
    >
      <motion.div
        variants={decorativeBlurVariants}
        initial="hidden"
        animate="visible"
        className="absolute -top-24 -right-24 size-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,108,56,0.12) 0%, rgba(197,255,65,0.06) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />
      <motion.div
        variants={decorativeBlurVariants}
        initial="hidden"
        animate="visible"
        className="absolute -bottom-32 -left-32 size-80 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(197,255,65,0.08) 0%, rgba(244,108,56,0.04) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <motion.div variants={fadeInDown} className="space-y-0 relative z-10">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl text-foreground">
          SENIOR
        </h1>
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl text-muted-foreground">
          SDET
        </h1>
      </motion.div>

      <motion.p
        variants={fadeInUp}
        className="max-w-xl text-lg text-foreground/80 leading-relaxed relative z-10"
      >
        Scalable test automation across the stack — building robust frameworks, intelligent pipelines, and quality gates that ship with confidence.
      </motion.p>

      <motion.div
        variants={fadeInUp}
        className="relative z-10"
      >
        <div className="flex items-center gap-4 flex-wrap">
          <QualityEngineAnimation />
        </div>
      </motion.div>
    </motion.section>
  );
}
