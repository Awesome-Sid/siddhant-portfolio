"use client"

import { motion, useScroll, useSpring } from "framer-motion"
import { useReducedMotion } from "@/lib/animations"

export function ScrollProgressBar() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  if (reduced) return null

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left"
    >
      <div className="h-full w-full bg-[#F46C38]" />
    </motion.div>
  )
}
