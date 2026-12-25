"use client"

import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { ArrowRight, Mail } from "lucide-react"
import { SiGithub } from "react-icons/si"
import { FaLinkedinIn } from "react-icons/fa6"
import { useTranslation } from "@/contexts/LanguageContext"

const EASE = [0.25, 0, 0, 1] as const

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const item = {
  hidden:  { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
}

const links = [
  {
    icon:  SiGithub,
    label: "GitHub",
    value: "github.com/Danirolan21",
    href:  "https://github.com/Danirolan21",
    color: "#E0E1DD",
  },
  {
    icon:  FaLinkedinIn,
    label: "LinkedIn",
    value: "daniel-rodriguez-lancha",
    href:  "https://linkedin.com/in/daniel-rodriguez-lancha",
    color: "#0A66C2",
  },
  {
    icon:  Mail,
    label: "Email",
    value: "danielrodriguezlancha@gmail.com",
    href:  "mailto:danielrodriguezlancha@gmail.com",
    color: "#778DA9",
  },
]

export default function Contact() {
  const { resolvedTheme } = useTheme()
  const { t } = useTranslation()
  const adaptColor = (c: string) =>
    c === "#E0E1DD" && resolvedTheme === "light" ? "#1A2332" : c

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center
                 px-6 lg:px-16 xl:px-24 pt-14 pb-28 sm:py-24"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute bottom-1/3 right-1/3
                   w-[400px] h-[400px] rounded-full
                   bg-gradient-to-tl from-deep-accent/10 via-deep-accent/5 to-transparent
                   blur-3xl pointer-events-none"
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative w-full max-w-5xl mx-auto
                   grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24
                   items-start"
      >
        {/* ── Left column: info ── */}
        <div className="flex flex-col gap-8">
          <motion.div variants={item} className="flex flex-col gap-3">
            <span className="text-deep-accent text-sm font-semibold tracking-wide uppercase">
              {t.contact.label}
            </span>
            <h2 className="text-deep-text text-3xl sm:text-4xl lg:text-5xl
                           font-extrabold tracking-tight leading-[1.1]">
              {t.contact.title}
            </h2>
            <p className="text-deep-muted text-sm sm:text-base leading-relaxed">
              {t.contact.description}
            </p>
          </motion.div>

          {/* Links */}
          <motion.div variants={item} className="flex flex-col gap-3">
            {links.map(({ icon: Icon, label, value, href, color: rawColor }) => {
              const color = adaptColor(rawColor)
              return (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-xl
                             bg-deep-surface/40 border border-overlay/[0.06]
                             hover:border-overlay/[0.15] hover:bg-deep-surface/70
                             transition-all duration-200"
                >
                  <div
                    className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
                    style={{ backgroundColor: `${color}15`, border: `1px solid ${color}25` }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-deep-muted/60 text-[11px] font-medium
                                     tracking-wide uppercase">
                      {label}
                    </span>
                    <span className="text-deep-text text-xs sm:text-sm truncate
                                     group-hover:text-deep-text transition-colors duration-200">
                      {value}
                    </span>
                  </div>
                </a>
              )
            })}
          </motion.div>
        </div>

        {/* ── Right column: esta versión ya no recibe mensajes ── */}
        <motion.div
          variants={item}
          className="flex flex-col gap-5 p-6 sm:p-8 rounded-2xl
                     bg-deep-surface/95 border border-overlay/[0.08]
                     backdrop-blur-2xl shadow-[0_8px_64px_rgba(0,0,0,0.35)]"
        >
          <h3 className="text-deep-text text-xl sm:text-2xl font-bold tracking-tight">
            {t.contact.movedTitle}
          </h3>
          <p className="text-deep-muted text-sm sm:text-base leading-relaxed">
            {t.contact.movedDescription}
          </p>
          <a
            href={t.contact.movedHref}
            className="flex items-center justify-center gap-2
                       w-full py-3 rounded-xl text-sm font-semibold
                       bg-deep-accent/20 border border-deep-accent/40 text-deep-text
                       hover:bg-deep-accent/30 hover:border-deep-accent/70
                       transition-all duration-200"
          >
            {t.contact.movedLink}
            <ArrowRight size={16} aria-hidden />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
