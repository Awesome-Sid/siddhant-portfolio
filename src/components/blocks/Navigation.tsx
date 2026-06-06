"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, FolderOpen, Briefcase, Pen, FileText } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  springPresets,
  staggerContainer,
  useReducedMotion,
} from "@/lib/animations"

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Projects", href: "/projects", icon: FolderOpen },
  { label: "Experience", href: "/experience", icon: Briefcase },
  { label: "Tools", href: "/tools", icon: Pen },
  { label: "Thoughts", href: "/blog", icon: FileText },
]

export function Navigation() {
  const pathname = usePathname()
  const reduced = useReducedMotion()

  return (
    <>
      {/* Desktop: right-side vertical rail */}
      <motion.nav
        initial={reduced ? {} : { x: 40, opacity: 0 }}
        animate={reduced ? {} : { x: 0, opacity: 1 }}
        transition={springPresets.gentle}
        className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col gap-1 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-lg px-1.5 py-1.5 shadow-lg"
      >
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-2 text-[10px] font-medium transition-colors duration-200",
                isActive
                  ? "text-[#F46C38]"
                  : "text-gray-400 hover:text-white"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl bg-white/5"
                  transition={springPresets.snappy}
                />
              )}
              <Icon className="size-4 relative" />
              <span className="relative leading-none">{item.label}</span>
            </Link>
          )
        })}
      </motion.nav>

      {/* Mobile: hamburger at top-right */}
      <motion.div
        initial={reduced ? {} : { x: 40, opacity: 0 }}
        animate={reduced ? {} : { x: 0, opacity: 1 }}
        transition={springPresets.gentle}
        className="md:hidden fixed top-4 right-4 z-50"
      >
        <Sheet>
          <SheetTrigger
            className="inline-flex shrink-0 items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 hover:bg-accent hover:text-accent-foreground size-10 text-white hover:bg-white/10"
            aria-label="Open navigation menu"
          >
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={springPresets.microBounce}
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </motion.svg>
          </SheetTrigger>
          <SheetContent side="right" className="bg-black/90 border-white/10 text-white">
            <SheetHeader>
              <SheetTitle className="text-white text-lg font-bold">Navigation</SheetTitle>
            </SheetHeader>
            {reduced ? (
              <div className="flex flex-col gap-2 mt-6">
                {navItems.map((item) => {
                  const isActive = pathname === item.href
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-200",
                        isActive
                          ? "text-[#F46C38] bg-white/5"
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <Icon className="size-5" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </div>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-2 mt-6"
              >
                {navItems.map((item, i) => {
                  const isActive = pathname === item.href
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.href}
                      variants={{
                        hidden: { opacity: 0, x: 30 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: {
                            ...springPresets.gentle,
                            delay: 0.05 * i,
                          },
                        },
                      }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-200",
                          isActive
                            ? "text-[#F46C38] bg-white/5"
                            : "text-gray-400 hover:text-white hover:bg-white/5"
                        )}
                      >
                        <Icon className="size-5" />
                        <span>{item.label}</span>
                      </Link>
                    </motion.div>
                  )
                })}
              </motion.div>
            )}
          </SheetContent>
        </Sheet>
      </motion.div>
    </>
  )
}

export default Navigation
