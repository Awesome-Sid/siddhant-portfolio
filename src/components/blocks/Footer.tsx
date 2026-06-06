"use client"

import { motion } from "framer-motion"
import { Separator } from "@/components/ui/separator"
import { springPresets, useReducedMotion } from "@/lib/animations"

export function Footer() {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <footer className="w-full py-8 pt-16">
        <Separator className="mb-8 border-white/10" />
        <p className="text-center text-xs text-gray-500">
          &copy; 2024 Portfolio. All rights reserved.
        </p>
      </footer>
    )
  }

  return (
    <footer className="w-full py-8 pt-16">
      <div className="overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ ...springPresets.snappy, duration: undefined }}
          style={{ transformOrigin: "left" }}
        >
          <Separator className="mb-8 border-white/10" />
        </motion.div>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ ...springPresets.gentle, delay: 0.2 }}
        className="text-center text-xs text-gray-500"
      >
        &copy; 2024 Portfolio. All rights reserved.
      </motion.p>
    </footer>
  )
}

export default Footer
