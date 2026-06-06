"use client"

import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"
import { springPresets, staggerContainer, useReducedMotion } from "@/lib/animations"

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const fieldVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: springPresets.gentle },
}

const shakeVariants = {
  shake: {
    x: [0, -6, 6, -4, 4, -2, 2, 0],
    transition: { duration: 0.4 },
  },
}

export function ContactForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [shakingField, setShakingField] = useState<string | null>(null)
  const reduced = useReducedMotion()

  function validate(): FormErrors {
    const errs: FormErrors = {}
    if (!name.trim()) errs.name = "Name is required"
    if (!email.trim()) {
      errs.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address"
    }
    if (!message.trim()) errs.message = "Message is required"
    return errs
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      const firstError = Object.keys(validationErrors)[0]
      setShakingField(firstError)
      setTimeout(() => setShakingField(null), 500)
      return
    }

    setIsSubmitting(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      toast.success("Message sent successfully! I'll get back to you soon.")
      setName("")
      setEmail("")
      setMessage("")
      setErrors({})
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="w-full max-w-2xl mx-auto px-4">
      <div className="mb-10 text-center">
        <h2 className="text-5xl font-extrabold tracking-tight text-white">LET&apos;S WORK</h2>
        <span className="text-5xl font-extrabold tracking-tight text-gray-500">TOGETHER</span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {reduced ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="text-sm text-gray-400 font-medium">
                Name <span className="text-red-500">*</span>
              </label>
              <motion.div
                animate={shakingField === "name" ? "shake" : "idle"}
                variants={shakingField ? shakeVariants : {}}
              >
                <Input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus-visible:border-[#F46C38]"
                />
              </motion.div>
              {errors.name && (
                <span className="text-xs text-red-500 mt-0.5">{errors.name}</span>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="text-sm text-gray-400 font-medium">
                Email <span className="text-red-500">*</span>
              </label>
              <motion.div
                animate={shakingField === "email" ? "shake" : "idle"}
                variants={shakingField ? shakeVariants : {}}
              >
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus-visible:border-[#F46C38]"
                />
              </motion.div>
              {errors.email && (
                <span className="text-xs text-red-500 mt-0.5">{errors.email}</span>
              )}
            </div>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <motion.div variants={fieldVariants} className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="text-sm text-gray-400 font-medium">
                Name <span className="text-red-500">*</span>
              </label>
              <motion.div
                animate={shakingField === "name" ? "shake" : "idle"}
                variants={shakingField ? shakeVariants : {}}
              >
                <Input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus-visible:border-[#F46C38]"
                />
              </motion.div>
              {errors.name && (
                <span className="text-xs text-red-500 mt-0.5">{errors.name}</span>
              )}
            </motion.div>

            <motion.div variants={fieldVariants} className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="text-sm text-gray-400 font-medium">
                Email <span className="text-red-500">*</span>
              </label>
              <motion.div
                animate={shakingField === "email" ? "shake" : "idle"}
                variants={shakingField ? shakeVariants : {}}
              >
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus-visible:border-[#F46C38]"
                />
              </motion.div>
              {errors.email && (
                <span className="text-xs text-red-500 mt-0.5">{errors.email}</span>
              )}
            </motion.div>
          </motion.div>
        )}

        {reduced ? (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message" className="text-sm text-gray-400 font-medium">
              Message <span className="text-red-500">*</span>
            </label>
            <motion.div
              animate={shakingField === "message" ? "shake" : "idle"}
              variants={shakingField ? shakeVariants : {}}
            >
              <textarea
                id="contact-message"
                placeholder="Tell me about your project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="h-auto min-h-[100px] w-full min-w-0 resize-y rounded-lg border border-input bg-transparent px-2.5 py-2 text-base text-white placeholder:text-gray-500 transition-colors outline-none focus-visible:border-[#F46C38] focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
              />
            </motion.div>
            {errors.message && (
              <span className="text-xs text-red-500 mt-0.5">{errors.message}</span>
            )}
          </div>
        ) : (
          <motion.div
            variants={fieldVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            transition={springPresets.gentle}
            className="flex flex-col gap-1.5"
          >
            <label htmlFor="contact-message" className="text-sm text-gray-400 font-medium">
              Message <span className="text-red-500">*</span>
            </label>
            <motion.div
              animate={shakingField === "message" ? "shake" : "idle"}
              variants={shakingField ? shakeVariants : {}}
            >
              <textarea
                id="contact-message"
                placeholder="Tell me about your project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="h-auto min-h-[100px] w-full min-w-0 resize-y rounded-lg border border-input bg-transparent px-2.5 py-2 text-base text-white placeholder:text-gray-500 transition-colors outline-none focus-visible:border-[#F46C38] focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
              />
            </motion.div>
            {errors.message && (
              <span className="text-xs text-red-500 mt-0.5">{errors.message}</span>
            )}
          </motion.div>
        )}

        <motion.div
          whileHover={reduced ? {} : { scale: 1.02 }}
          whileTap={reduced ? {} : { scale: 0.97 }}
          transition={springPresets.microBounce}
        >
          <Button
            type="submit"
            disabled={isSubmitting}
            className="self-start mt-2 bg-[#F46C38] hover:bg-[#e05a2a] text-white rounded-full px-6 py-2.5 font-medium transition-all duration-200 disabled:opacity-50"
          >
            <Send className="size-4 mr-2" />
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </motion.div>
      </form>
    </section>
  )
}

export default ContactForm
