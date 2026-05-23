"use client"

import { useTheme } from "next-themes"
import { motion, type Variants } from "framer-motion"
import type { IconType } from "react-icons"
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
  SiAngular, SiVuedotjs, SiDotnet,
  SiPostgresql, SiMysql,
  SiGithub, SiGithubactions, SiDocker, SiVercel, SiPostman, SiSwagger,
} from "react-icons/si"
import { FaAws, FaMicrosoft, FaDatabase, FaFlask } from "react-icons/fa6"
import { useTranslation } from "@/contexts/LanguageContext"

const EASE = [0.25, 0, 0, 1] as const

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
}

const groupVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.15 },
  },
}

const skillPill: Variants = {
  hidden: { opacity: 0, scale: 0.85, filter: "blur(4px)" },
  visible: {
    opacity: 1, scale: 1, filter: "blur(0px)",
    transition: { duration: 0.4, ease: EASE },
  },
}

const categories = ["Frontend", "Backend", "Database", "Cloud", "DevOps & Tools"] as const

type StackItem = {
  icon: IconType
  label: string
  category: (typeof categories)[number]
  color: string
  badge?: string
}

const stack: StackItem[] = [
  // Frontend
  { icon: SiVuedotjs,      label: "Vue 3",                 category: "Frontend",       color: "#4FC08D" },
  { icon: SiNextdotjs,     label: "Next.js",               category: "Frontend",       color: "#E0E1DD" },
  { icon: SiReact,         label: "React",                 category: "Frontend",       color: "#61DAFB" },
  { icon: SiTypescript,    label: "TypeScript",            category: "Frontend",       color: "#3178C6" },
  { icon: SiTailwindcss,   label: "Tailwind CSS",          category: "Frontend",       color: "#06B6D4" },
  { icon: SiAngular,       label: "Angular",               category: "Frontend",       color: "#DD0031" },

  // Backend
  { icon: SiDotnet,        label: "C# / .NET 9",           category: "Backend",        color: "#512BD4" },
  { icon: SiDotnet,        label: "ASP.NET Core",          category: "Backend",        color: "#512BD4" },
  { icon: SiDotnet,        label: "Entity Framework Core", category: "Backend",        color: "#512BD4" },
  { icon: FaFlask,         label: "xUnit",                 category: "Backend",        color: "#16A34A" },

  // Database
  { icon: FaMicrosoft,     label: "Azure SQL",             category: "Database",       color: "#003159" },
  { icon: FaDatabase,      label: "SQL Server",            category: "Database",       color: "#CC2927" },
  { icon: SiPostgresql,    label: "PostgreSQL",            category: "Database",       color: "#4169E1" },
  { icon: SiMysql,         label: "MySQL",                 category: "Database",       color: "#4479A1" },

  // Cloud
  { icon: FaMicrosoft,     label: "Azure",                 category: "Cloud",          color: "#0078D4", badge: "AZ-204" },
  { icon: FaAws,           label: "AWS",                   category: "Cloud",          color: "#FF9900", badge: "DVA-C02" },

  // DevOps & Tools
  { icon: SiGithub,        label: "Git / GitHub",          category: "DevOps & Tools", color: "#E0E1DD" },
  { icon: SiGithubactions, label: "GitHub Actions",        category: "DevOps & Tools", color: "#2088FF" },
  { icon: SiDocker,        label: "Docker",                category: "DevOps & Tools", color: "#2496ED" },
  { icon: SiVercel,        label: "Vercel",                category: "DevOps & Tools", color: "#E0E1DD" },
  { icon: SiPostman,       label: "Postman",               category: "DevOps & Tools", color: "#FF6C37" },
  { icon: SiSwagger,       label: "Swagger",               category: "DevOps & Tools", color: "#85EA2D" },
]

export default function About() {
  const { resolvedTheme } = useTheme()
  const { t } = useTranslation()
  const adaptColor = (c: string) =>
    c === "#E0E1DD" && resolvedTheme === "light" ? "#1A2332" : c

  const grouped = categories.map(cat => ({
    name: cat,
    items: stack.filter(s => s.category === cat),
  }))

  const [titleLine1, titleLine2] = t.about.title.split("\n")

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center
                 px-6 lg:px-16 xl:px-24 pt-14 pb-24 sm:py-24"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute top-1/2 right-1/4 -translate-y-1/2
                   w-[400px] h-[400px] lg:w-[600px] lg:h-[600px]
                   rounded-full
                   bg-gradient-to-br from-deep-accent/15 via-deep-accent/5 to-transparent
                   blur-3xl pointer-events-none"
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative w-full max-w-6xl mx-auto
                   flex flex-col lg:grid lg:grid-cols-[1fr_1.2fr]
                   gap-12 lg:gap-20 items-start"
      >
        {/* ── Left column: text ── */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-32">
          <motion.div variants={item} className="flex flex-col gap-3">
            <span
              className="font-display text-deep-accent
                         text-sm sm:text-base
                         font-semibold tracking-wide uppercase"
            >
              {t.about.label}
            </span>
            <h2
              className="font-display text-deep-text
                         text-3xl sm:text-4xl lg:text-5xl
                         font-extrabold tracking-tight leading-[1.1]"
            >
              {titleLine1}
              <br />
              {titleLine2}
            </h2>
          </motion.div>

          <motion.p
            variants={item}
            className="text-deep-muted text-sm sm:text-base lg:text-lg leading-relaxed"
          >
            {t.about.p1}
          </motion.p>

          <motion.p
            variants={item}
            className="text-deep-muted text-sm sm:text-base lg:text-lg leading-relaxed"
          >
            {t.about.p2}
          </motion.p>

          <motion.p
            variants={item}
            className="text-deep-muted/60 text-sm leading-relaxed italic"
          >
            {t.about.p3}
          </motion.p>
        </div>

        {/* ── Right column: stack grouped by category ── */}
        <motion.div variants={item} className="flex flex-col gap-3">
          <span
            className="font-display text-deep-accent
                       text-sm sm:text-base
                       font-semibold tracking-wide uppercase"
          >
            {t.about.stackLabel}
          </span>

          <motion.div
            variants={groupVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col gap-5"
          >
            {grouped.map(({ name, items }) => (
              <motion.div
                key={name}
                variants={skillPill}
                className="flex flex-col gap-2.5"
              >
                <span className="text-deep-muted/40 text-[11px] font-medium
                                 tracking-[0.2em] uppercase pl-1">
                  {name}
                </span>
                <div className="flex flex-wrap gap-2">
                  {items.map(({ icon: Icon, label, color: rawColor, badge }) => {
                    const color = adaptColor(rawColor)
                    return (
                      <motion.div
                        key={label}
                        whileHover={{ scale: 1.06, y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                        style={{ "--glow": `${color}30` } as React.CSSProperties}
                        className="group flex items-center gap-2.5
                                   px-4 py-2.5 rounded-xl will-change-transform
                                   bg-overlay/[0.04] border border-overlay/[0.06]
                                   hover:bg-overlay/[0.08] hover:border-overlay/[0.15]
                                   hover:shadow-[0_8px_24px_var(--glow)]
                                   transition-[background-color,border-color,box-shadow]
                                   duration-200 cursor-default"
                      >
                        <Icon
                          size={18}
                          className="shrink-0 transition-all duration-300
                                     group-hover:drop-shadow-[0_0_6px_var(--icon-color)]"
                          style={{ color, "--icon-color": color } as React.CSSProperties}
                        />
                        <span
                          className="text-deep-muted text-sm font-medium
                                     group-hover:text-deep-text
                                     transition-colors duration-300"
                        >
                          {label}
                        </span>
                        {badge && (
                          <span
                            className="text-[10px] font-semibold tracking-wider uppercase
                                       px-1.5 py-0.5 rounded-md
                                       border border-overlay/15 text-deep-muted
                                       group-hover:border-overlay/30 group-hover:text-deep-text
                                       transition-colors duration-300"
                          >
                            {badge}
                          </span>
                        )}
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
