"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/animations";

export default function SectionDivider() {
  const reduced = useReducedMotion();

  return (
    <div className="flex justify-center py-2" aria-hidden="true">
      <motion.div
        initial={reduced ? {} : { scaleX: 0 }}
        whileInView={reduced ? {} : { scaleX: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="h-px w-full max-w-md"
        style={{
          background: "linear-gradient(to right, transparent, #F46C38 25%, #C5FF41 50%, #F46C38 75%, transparent)",
          transformOrigin: "center",
        }}
      />
    </div>
  );
}
