"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  scaleIn,
  useReducedMotion,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

type RevealDirection = "up" | "down" | "left" | "right" | "scale";

const variantMap: Record<RevealDirection, Variants> = {
  up: fadeInUp,
  down: {
    hidden: { opacity: 0, y: -24 },
    visible: { opacity: 1, y: 0 },
  },
  left: fadeInLeft,
  right: fadeInRight,
  scale: scaleIn,
};

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
  as?: keyof typeof motion;
  viewportMargin?: string;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className,
  as = "div",
  viewportMargin,
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionComponent = motion[as] as typeof motion.div;

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const variants = variantMap[direction];
  const viewport = {
    once: true,
    margin: viewportMargin ?? "-50px",
  } as const;

  return (
    <MotionComponent
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={{
        hidden: variants.hidden,
        visible: {
          ...variants.visible,
          transition: {
            ...(variants.visible as { transition?: Record<string, unknown> }).transition,
            delay,
          },
        },
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </MotionComponent>
  );
}
