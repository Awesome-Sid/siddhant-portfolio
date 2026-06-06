"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Globe, Code, Mail, Phone } from "lucide-react"
import { springPresets, staggerContainer, useReducedMotion } from "@/lib/animations"
import { asset } from "@/lib/config"
import Image from "next/image"

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com/in/siddhant-jhaveri", icon: Globe },
  { name: "GitHub", href: "https://github.com/sjhaveri1996", icon: Code },
  { name: "Email", href: "mailto:sjhaveri1996@gmail.com", icon: Mail },
  { name: "Phone", href: "tel:+918082679801", icon: Phone },
]

export function ProfileCard() {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <div
        className="w-full max-w-xs rounded-[22px] relative border border-black/[0.04]"
        style={{
          background: "radial-gradient(ellipse at 20% 40%, rgba(244,108,56,0.04) 0%, transparent 50%), radial-gradient(ellipse at 80% 90%, rgba(197,255,65,0.03) 0%, transparent 50%), #FAF5F0",
          boxShadow: "0 2px 20px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)",
        }}
      >
        <svg
          className="absolute top-0 left-0 size-20"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 0,40 A 40,40 0 0,1 40,0"
            stroke="#F46C38"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        <svg
          className="absolute bottom-0 right-0 size-20"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 40,80 A 40,40 0 0,1 80,40"
            stroke="#F46C38"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        <div className="overflow-hidden rounded-[22px]">
          <div className="relative w-full aspect-[4/5] overflow-hidden rounded-t-[22px]">
            <Image
              src={asset("/sid_img.jpg")}
              alt="Siddhant Jhaveri"
              fill
              className="object-cover object-top rounded-t-[22px]"
              sizes="320px"
            />
            <div className="absolute inset-0 rounded-t-[22px] bg-gradient-to-t from-[#F97316]/20 to-transparent" />
          </div>

          <div className="flex flex-col items-center gap-4 px-6 py-8">
            <h2 className="text-[28px] font-extrabold text-[#2D2A26] text-center">
              Siddhant Jhaveri
            </h2>

            <div className="w-10 h-10 rounded-full bg-[#F97316] flex items-center justify-center"
              style={{ boxShadow: "0 2px 8px rgba(249,115,22,0.25)" }}>
              <span className="text-white text-lg">&#10042;</span>
            </div>

            <p className="text-sm text-[#8B8580] text-center leading-relaxed max-w-[260px]">
              A Senior SDET who builds production-grade test automation that ships with confidence.
            </p>

            <div className="flex items-center gap-2 mt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-[#B8B2AB] hover:text-[#F46C38] hover:bg-[#F97316]/8 rounded-full"
                      aria-label={social.name}
                    >
                      <Icon className="size-4" />
                    </Button>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      whileHover={{ y: -4 }}
      transition={springPresets.gentle}
      className="w-full max-w-xs rounded-[22px] relative border border-black/[0.04]"
      style={{
        background: "radial-gradient(ellipse at 20% 40%, rgba(244,108,56,0.04) 0%, transparent 50%), radial-gradient(ellipse at 80% 90%, rgba(197,255,65,0.03) 0%, transparent 50%), #FAF5F0",
        boxShadow: "0 2px 20px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)",
      }}
    >
      <motion.svg
        className="absolute top-0 left-0 size-20"
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { delay: 0.3, ...springPresets.gentle } },
        }}
      >
        <path
          d="M 0,40 A 40,40 0 0,1 40,0"
          stroke="#F46C38"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </motion.svg>

      <motion.svg
        className="absolute bottom-0 right-0 size-20"
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { delay: 0.3, ...springPresets.gentle } },
        }}
      >
        <path
          d="M 40,80 A 40,40 0 0,1 80,40"
          stroke="#F46C38"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </motion.svg>

      <motion.div
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0, transition: springPresets.gentle },
        }}
        className="overflow-hidden rounded-[22px]"
      >
        <div className="relative w-full aspect-[4/5] overflow-hidden rounded-t-[22px]">
          <Image
            src={asset("/sid_img.jpg")}
            alt="Siddhant Jhaveri"
            fill
            className="object-cover object-top rounded-t-[22px]"
            sizes="320px"
          />
          <div className="absolute inset-0 rounded-t-[22px] bg-gradient-to-t from-[#F97316]/20 to-transparent" />
        </div>

        <div className="flex flex-col items-center gap-4 px-6 py-8">
          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { delay: 0.1, ...springPresets.gentle } },
            }}
            className="text-[28px] font-extrabold text-[#2D2A26] text-center"
          >
            Siddhant Jhaveri
          </motion.h2>

          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0 },
              visible: { opacity: 1, scale: 1, transition: { delay: 0.2, ...springPresets.bouncy } },
            }}
            className="w-10 h-10 rounded-full bg-[#F97316] flex items-center justify-center"
            style={{ boxShadow: "0 2px 8px rgba(249,115,22,0.25)" }}
          >
            <span className="text-white text-lg">&#10042;</span>
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: { opacity: 1, y: 0, transition: { delay: 0.3, ...springPresets.gentle } },
            }}
            className="text-sm text-[#8B8580] text-center leading-relaxed max-w-[260px]"
          >
            A Senior SDET who builds production-grade test automation that ships with confidence.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { delay: 0.4, ...springPresets.gentle } },
            }}
            className="flex items-center gap-2 mt-2"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  transition={springPresets.microBounce}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-[#B8B2AB] hover:text-[#F46C38] hover:bg-[#F97316]/8 rounded-full"
                    aria-label={social.name}
                  >
                    <Icon className="size-4" />
                  </Button>
                </motion.a>
              )
            })}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProfileCard
