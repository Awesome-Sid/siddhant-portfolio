"use client"

import { useEffect, useState } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"
import { useReducedMotion } from "@/lib/animations"

export function CursorFollower() {
  const reduced = useReducedMotion()
  const [isFinePointer, setIsFinePointer] = useState(() => {
    if (typeof window === "undefined") return false
    return window.matchMedia("(pointer: fine)").matches
  })
  const [isVisible, setIsVisible] = useState(false)
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const springX = useSpring(cursorX, { stiffness: 150, damping: 15, mass: 0.1 })
  const springY = useSpring(cursorY, { stiffness: 150, damping: 15, mass: 0.1 })

  useEffect(() => {
    const mql = window.matchMedia("(pointer: fine)")
    const handleChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches)
    mql.addEventListener("change", handleChange)
    return () => mql.removeEventListener("change", handleChange)
  }, [])

  useEffect(() => {
    if (!isFinePointer || reduced) return

    const handleMove = (e: PointerEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleLeave = () => setIsVisible(false)
    const handleEnter = () => setIsVisible(true)

    window.addEventListener("pointermove", handleMove)
    document.addEventListener("pointerleave", handleLeave)
    document.addEventListener("pointerenter", handleEnter)

    return () => {
      window.removeEventListener("pointermove", handleMove)
      document.removeEventListener("pointerleave", handleLeave)
      document.removeEventListener("pointerenter", handleEnter)
    }
  }, [isFinePointer, reduced, cursorX, cursorY, isVisible])

  if (!isFinePointer || reduced) return null

  return (
    <motion.div
      className="fixed pointer-events-none z-[9999] rounded-full mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        width: 8,
        height: 8,
        background: "#F46C38",
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.2s ease",
      }}
    />
  )
}
