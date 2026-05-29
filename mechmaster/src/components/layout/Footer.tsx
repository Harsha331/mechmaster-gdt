import Link from "next/link";
import { Separator } from "@heroui/react";

const footerSections = [
  {
    title: "GD&T",
    links: [
      { label: "Fundamentals", href: "/gdandt/fundamentals" },
      { label: "Symbol Library", href: "/gdandt/symbols" },
      { label: "Material Conditions", href: "/gdandt/material-conditions" },
      { label: "Datum System", href: "/gdandt/datum-system" },
      { label: "ASME vs ISO", href: "/gdandt/standards" },
    ],
  },
  {
    title: "Calculators",
    links: [
      { label: "True Position", href: "/calculators/true-position" },
      { label: "MMC Bonus", href: "/calculators/mmc-bonus" },
      { label: "Stack-Up Analysis", href: "/calculators/stack-up" },
      { label: "Hole/Shaft Fits", href: "/calculators/fits" },
    ],
  },
  {
    title: "Engineering",
    links: [
      { label: "Manufacturing", href: "/tools/manufacturing" },
      { label: "Materials", href: "/tools/materials" },
      { label: "Metrology", href: "/tools/metrology" },
      { label: "Drawings", href: "/drawing" },
      { label: "CAD Knowledge", href: "/cad" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Learning Paths", href: "/learn" },
      { label: "Quizzes", href: "/quiz" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-default-50 border-t border-divider mt-auto">
      <div className="content-wrapper py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-engineering-500 to-blueprint-600 flex items-center justify-center">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2v20M2 12h20" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-sm tracking-tight">MECHMASTER</div>
                <div className="text-[10px] text-default-400 tracking-widest">GD&T KNOWLEDGE HUB</div>
              </div>
            </div>
            <p className="text-sm text-default-500 max-w-xs">
              Premium learning platform for mechanical engineering professionals. Master GD&T, manufacturing, metrology, and CAD.
            </p>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-sm mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-default-500 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-default-400">
          <div>© {new Date().getFullYear()} MECHMASTER GD&T. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <span className="text-xs">Built for engineers, by engineers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
