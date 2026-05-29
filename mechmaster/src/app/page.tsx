"use client";

import { Button, Card, CardContent, CardFooter, Chip } from "@heroui/react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Calculator,
  Wrench,
  PenTool,
  Monitor,
  GraduationCap,
  ArrowRight,
  BookOpen,
  Target,
  Ruler,
  Settings,
  Zap,
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const modules = [
  {
    title: "GD&T Master",
    description:
      "Complete Geometric Dimensioning & Tolerancing knowledge base with ASME Y14.5 and ISO GPS standards.",
    icon: <Compass size={28} />,
    href: "/gdandt",
    color: "from-blue-500 to-cyan-500",
    tag: "Core Module",
    features: ["14 GD&T Symbols", "Datum Systems", "Material Conditions"],
  },
  {
    title: "Calculators",
    description:
      "Engineering calculators for true position, MMC bonus tolerance, stack-up analysis, and ISO fits.",
    icon: <Calculator size={28} />,
    href: "/calculators",
    color: "from-violet-500 to-purple-500",
    tag: "Interactive",
    features: ["True Position", "Stack-Up Analysis", "ISO Fits"],
  },
  {
    title: "Engineering Tools",
    description:
      "Manufacturing processes, material properties, and metrology instruments for real-world engineering.",
    icon: <Wrench size={28} />,
    href: "/tools",
    color: "from-emerald-500 to-teal-500",
    tag: "Reference",
    features: ["CNC & Machining", "Material Grades", "Metrology"],
  },
  {
    title: "Engineering Drawings",
    description:
      "Master orthographic projection, section views, welding symbols, and drawing interpretation.",
    icon: <PenTool size={28} />,
    href: "/drawing",
    color: "from-orange-500 to-amber-500",
    tag: "Visual",
    features: ["Projections", "Welding Symbols", "GD&T Callouts"],
  },
  {
    title: "CAD Knowledge",
    description:
      "CAD concepts applicable to SolidWorks, Fusion 360, CATIA, NX, and Creo for design engineers.",
    icon: <Monitor size={28} />,
    href: "/cad",
    color: "from-rose-500 to-pink-500",
    tag: "Multi-CAD",
    features: ["Parametric Design", "Assemblies", "Best Practices"],
  },
  {
    title: "Learning Paths",
    description:
      "Structured learning paths for beginners, design engineers, manufacturing engineers, and quality engineers.",
    icon: <GraduationCap size={28} />,
    href: "/learn",
    color: "from-sky-500 to-indigo-500",
    tag: "Guided",
    features: ["Progress Tracking", "Quizzes", "Certificates"],
  },
];

const stats = [
  { value: "14+", label: "GD&T Symbols", icon: <Compass size={20} /> },
  { value: "40+", label: "Engineering Topics", icon: <BookOpen size={20} /> },
  { value: "4", label: "Calculators", icon: <Calculator size={20} /> },
  { value: "100+", label: "Practice Questions", icon: <Target size={20} /> },
];

const gdtSymbolPreviews = [
  { symbol: "⏥", name: "Flatness" },
  { symbol: "⌭", name: "Cylindricity" },
  { symbol: "⏛", name: "Perpendicularity" },
  { symbol: "⌖", name: "Position" },
  { symbol: "⌓", name: "Circularity" },
  { symbol: "↗", name: "Angularity" },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 engineering-grid-animated" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />

        {/* Floating SVG decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 right-[10%] opacity-10 dark:opacity-20"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <svg width="300" height="300" viewBox="0 0 300 300">
              <circle cx="150" cy="150" r="140" stroke="currentColor" strokeWidth="0.5" fill="none" className="text-engineering-500" />
              <circle cx="150" cy="150" r="100" stroke="currentColor" strokeWidth="0.5" fill="none" className="text-engineering-500" />
              <circle cx="150" cy="150" r="60" stroke="currentColor" strokeWidth="0.5" fill="none" className="text-engineering-500" />
              <line x1="150" y1="0" x2="150" y2="300" stroke="currentColor" strokeWidth="0.3" className="text-engineering-500" />
              <line x1="0" y1="150" x2="300" y2="150" stroke="currentColor" strokeWidth="0.3" className="text-engineering-500" />
            </svg>
          </motion.div>

          <motion.div
            className="absolute bottom-20 left-[5%] opacity-10 dark:opacity-15"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="200" height="200" viewBox="0 0 200 200">
              <rect x="20" y="20" width="160" height="120" stroke="currentColor" strokeWidth="1" fill="none" className="text-blueprint-500" />
              <line x1="20" y1="80" x2="180" y2="80" stroke="currentColor" strokeWidth="0.5" strokeDasharray="8,4" className="text-blueprint-400" />
              <line x1="100" y1="20" x2="100" y2="140" stroke="currentColor" strokeWidth="0.5" strokeDasharray="8,4" className="text-blueprint-400" />
              <text x="100" y="170" textAnchor="middle" fontSize="10" className="fill-blueprint-500">DATUM A</text>
            </svg>
          </motion.div>
        </div>

        <div className="content-wrapper relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <Chip
                  color="accent"
                  variant="soft"
                  size="lg"
                  className="mb-4"
                >
                  <Zap size={14} className="mr-1 inline" />
                  Professional Engineering Learning Platform
                </Chip>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
              >
                <span className="block">Master</span>
                <span className="block bg-gradient-to-r from-engineering-500 via-blueprint-500 to-neon-cyan bg-clip-text text-transparent">
                  GD&T Engineering
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg sm:text-xl text-default-500 max-w-2xl mx-auto"
              >
                The complete knowledge hub for Geometric Dimensioning &
                Tolerancing, mechanical engineering, manufacturing, and CAD.
                Built for professionals who demand precision.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
              >
                <Link
                  href="/gdandt"
                  className="inline-flex items-center justify-center font-semibold text-base px-8 h-12 bg-accent text-white rounded-xl shadow-lg hover:bg-accent-hover transition-all gap-2"
                >
                  Explore GD&T
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/calculators"
                  className="inline-flex items-center justify-center font-semibold text-base px-8 h-12 border border-divider hover:bg-default-100 rounded-xl transition-all gap-2"
                >
                  Try Calculators
                  <Calculator size={18} />
                </Link>
              </motion.div>

              {/* Quick GD&T symbols preview */}
              <motion.div
                variants={fadeInUp}
                className="flex justify-center gap-4 pt-8 flex-wrap"
              >
                {gdtSymbolPreviews.map((s, i) => (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-12 h-12 rounded-xl bg-default-100 dark:bg-default-50/10 border border-divider flex items-center justify-center text-xl font-mono hover:bg-accent/10 hover:border-accent/30 transition-all cursor-default">
                      {s.symbol}
                    </div>
                    <span className="text-[10px] text-default-400">
                      {s.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-divider bg-default-50/50">
        <div className="content-wrapper">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="flex justify-center mb-2 text-accent">
                  {stat.icon}
                </div>
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-engineering-600 to-blueprint-500 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-default-500 mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-20">
        <div className="content-wrapper">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp}>
              <Chip variant="soft" size="sm" className="mb-4">
                Explore Modules
              </Chip>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Everything You Need to{" "}
              <span className="text-accent">Master Engineering</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-default-500 max-w-2xl mx-auto"
            >
              Comprehensive modules covering GD&T, manufacturing, materials,
              metrology, CAD, and engineering drawings — all in one platform.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {modules.map((module) => (
              <motion.div key={module.title} variants={fadeInUp}>
                <Link href={module.href} className="block">
                  <Card className="card-hover h-full border border-divider bg-background cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center text-white shadow-lg`}
                        >
                          {module.icon}
                        </div>
                        <Chip size="sm" variant="soft" color="accent">
                          {module.tag}
                        </Chip>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{module.title}</h3>
                      <p className="text-default-500 text-sm leading-relaxed mb-4">
                        {module.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {module.features.map((feature) => (
                          <Chip
                            key={feature}
                            size="sm"
                            variant="soft"
                            color="default"
                            className="text-xs"
                          >
                            {feature}
                          </Chip>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="border-t border-divider px-6 py-3">
                      <div className="flex items-center text-accent text-sm font-medium">
                        Explore Module
                        <ArrowRight size={14} className="ml-1" />
                      </div>
                    </CardFooter>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Feature Control Frame Example Section */}
      <section className="py-20 bg-default-50/50 border-y border-divider">
        <div className="content-wrapper">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeInUp} className="space-y-6">
              <Chip variant="soft" color="accent" size="sm">
                Learn by Example
              </Chip>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Interactive{" "}
                <span className="text-accent">Engineering Diagrams</span>
              </h2>
              <p className="text-default-500 leading-relaxed">
                Every topic includes professional SVG engineering drawings with
                tolerance zones highlighted in blue, CAD-style annotations, and
                interactive examples that help you understand complex GD&T
                concepts visually.
              </p>
              <div className="space-y-3">
                {[
                  "Feature Control Frames with live interpretation",
                  "Animated tolerance zone visualizations",
                  "Datum Reference Frame 3D illustrations",
                  "Inspection setup diagrams",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/gdandt/symbols"
                className="inline-flex items-center justify-center font-medium text-sm px-4 h-10 bg-accent/10 text-accent hover:bg-accent/20 rounded-xl transition-all gap-2 w-fit"
              >
                Browse GD&T Symbols
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Feature Control Frame SVG Example */}
            <motion.div variants={fadeInUp} className="flex justify-center">
              <div className="bg-background border border-divider rounded-2xl p-8 shadow-lg w-full max-w-md">
                <div className="text-xs text-default-400 mb-4 font-mono uppercase tracking-wider">
                  Feature Control Frame Example
                </div>

                <svg viewBox="0 0 400 300" className="w-full" fill="none">
                  {/* Part outline */}
                  <rect x="50" y="60" width="300" height="150" className="engineering-line" strokeWidth="2" />
                  {/* Hole */}
                  <circle cx="200" cy="135" r="25" className="engineering-line" strokeWidth="1.5" />
                  {/* Center lines */}
                  <line x1="200" y1="95" x2="200" y2="175" className="centerline" />
                  <line x1="160" y1="135" x2="240" y2="135" className="centerline" />
                  {/* Tolerance zone */}
                  <circle cx="200" cy="135" r="35" className="tolerance-zone" />
                  {/* Feature Control Frame */}
                  <g transform="translate(120, 220)">
                    <rect x="0" y="0" width="160" height="28" className="engineering-line" strokeWidth="1.5" />
                    <line x1="40" y1="0" x2="40" y2="28" className="engineering-line" strokeWidth="1.5" />
                    <line x1="100" y1="0" x2="100" y2="28" className="engineering-line" strokeWidth="1.5" />
                    <line x1="130" y1="0" x2="130" y2="28" className="engineering-line" strokeWidth="1.5" />
                    <circle cx="20" cy="14" r="8" className="engineering-line" strokeWidth="1" />
                    <line x1="12" y1="14" x2="28" y2="14" className="engineering-line" strokeWidth="1" />
                    <line x1="20" y1="6" x2="20" y2="22" className="engineering-line" strokeWidth="1" />
                    <text x="70" y="19" textAnchor="middle" fontSize="12" fontFamily="monospace" className="fill-foreground">⌀ 0.25</text>
                    <text x="115" y="19" textAnchor="middle" fontSize="11" fontFamily="monospace" className="fill-foreground">Ⓜ</text>
                    <text x="145" y="19" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="bold" className="fill-foreground">A</text>
                  </g>
                  {/* Leader line */}
                  <line x1="200" y1="160" x2="200" y2="220" className="engineering-line" strokeWidth="1" />
                  {/* Dimension */}
                  <g className="text-engineering-500 dark:text-neon-cyan">
                    <line x1="50" y1="40" x2="200" y2="40" stroke="currentColor" strokeWidth="0.8" />
                    <line x1="50" y1="35" x2="50" y2="60" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="200" y1="35" x2="200" y2="60" stroke="currentColor" strokeWidth="0.5" />
                    <text x="125" y="36" textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="monospace">75.00</text>
                  </g>
                  {/* Datum triangle */}
                  <g transform="translate(50, 210)">
                    <polygon points="0,0 -8,16 8,16" className="engineering-line" fill="none" strokeWidth="1.5" />
                    <text x="0" y="28" textAnchor="middle" fontSize="12" fontWeight="bold" className="fill-foreground">A</text>
                  </g>
                </svg>

                <div className="mt-4 text-center">
                  <p className="text-sm text-default-500">
                    Position tolerance ⌀0.25 at MMC, referenced to Datum A
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="py-20">
        <div className="content-wrapper">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Built for <span className="text-accent">Engineers</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-default-500 max-w-xl mx-auto">
              Whether you&apos;re a student or a seasoned professional, MECHMASTER has the tools and knowledge you need.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: "Design Engineers", desc: "Master GD&T for functional dimensioning and tolerance analysis.", icon: <Ruler size={24} /> },
              { title: "Manufacturing Engineers", desc: "Understand machining, processes, and manufacturing constraints.", icon: <Settings size={24} /> },
              { title: "Quality Engineers", desc: "Learn inspection methods, metrology, and CMM measurement techniques.", icon: <Target size={24} /> },
              { title: "Students", desc: "Build a strong engineering foundation with guided learning paths.", icon: <GraduationCap size={24} /> },
            ].map((role) => (
              <motion.div key={role.title} variants={fadeInUp}>
                <Card className="h-full border border-divider bg-background text-center">
                  <CardContent className="p-6 flex flex-col items-center">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-4">
                      {role.icon}
                    </div>
                    <h3 className="font-bold text-lg mb-2">{role.title}</h3>
                    <p className="text-default-500 text-sm">{role.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-engineering-600 to-blueprint-700 dark:from-graphite-900 dark:to-graphite-950 relative overflow-hidden">
        <div className="absolute inset-0 engineering-grid opacity-10" />
        <div className="content-wrapper relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="space-y-6"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-white">
              Start Your Engineering Journey Today
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-white/70 max-w-xl mx-auto">
              Join thousands of engineers who are mastering GD&T and advancing
              their careers with MECHMASTER.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="/auth/signup"
                className="inline-flex items-center justify-center font-semibold text-base px-8 h-12 bg-white text-engineering-700 rounded-xl hover:bg-white/90 transition-all gap-2"
              >
                Get Started Free
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/gdandt"
                className="inline-flex items-center justify-center font-semibold text-base px-8 h-12 border border-white/30 hover:bg-white/10 text-white rounded-xl transition-all"
              >
                Browse Content
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
