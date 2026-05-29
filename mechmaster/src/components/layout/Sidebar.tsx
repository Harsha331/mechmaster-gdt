"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, BookOpen, Compass, ShieldAlert, Layers, TableProperties } from "lucide-react";

interface SidebarItem {
  title: string;
  href: string;
}

interface SidebarSection {
  title: string;
  icon: React.ReactNode;
  items: SidebarItem[];
}

const sidebarSections: SidebarSection[] = [
  {
    title: "Fundamentals",
    icon: <BookOpen size={16} />,
    items: [
      { title: "What is GD&T?", href: "/gdandt/fundamentals/what-is-gdandt" },
      { title: "Coordinate vs GD&T", href: "/gdandt/fundamentals/traditional-vs-gdandt" },
      { title: "Feature of Size", href: "/gdandt/fundamentals/feature-of-size" },
      { title: "The Datum System", href: "/gdandt/fundamentals/datum-concept" },
      { title: "Degrees of Freedom", href: "/gdandt/fundamentals/degrees-of-freedom" },
      { title: "Basic Dimensions", href: "/gdandt/fundamentals/basic-dimensions" }
    ]
  },
  {
    title: "GD&T Symbols",
    icon: <Compass size={16} />,
    items: [
      { title: "Overview", href: "/gdandt/symbols" },
      { title: "Flatness", href: "/gdandt/symbols/flatness" },
      { title: "Straightness", href: "/gdandt/symbols/straightness" },
      { title: "Circularity", href: "/gdandt/symbols/circularity" },
      { title: "Cylindricity", href: "/gdandt/symbols/cylindricity" },
      { title: "Perpendicularity", href: "/gdandt/symbols/perpendicularity" },
      { title: "Parallelism", href: "/gdandt/symbols/parallelism" },
      { title: "Angularity", href: "/gdandt/symbols/angularity" },
      { title: "Position", href: "/gdandt/symbols/position" },
      { title: "Profile of Surface", href: "/gdandt/symbols/profile-of-surface" },
      { title: "Circular Runout", href: "/gdandt/symbols/circular-runout" }
    ]
  },
  {
    title: "Material Conditions",
    icon: <ShieldAlert size={16} />,
    items: [
      { title: "MMC / LMC / RFS", href: "/gdandt/material-conditions" }
    ]
  },
  {
    title: "Datum Reference Frame",
    icon: <Layers size={16} />,
    items: [
      { title: "3-2-1 Locating Principle", href: "/gdandt/datum-system" }
    ]
  },
  {
    title: "Standards Comparison",
    icon: <TableProperties size={16} />,
    items: [
      { title: "ASME vs ISO GPS", href: "/gdandt/standards" }
    ]
  }
];

export function Sidebar() {
  const pathname = usePathname();
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    "Fundamentals": true,
    "GD&T Symbols": true,
    "Material Conditions": true,
    "Datum Reference Frame": true,
    "Standards Comparison": true
  });

  const toggleSection = (title: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const isActive = (href: string) => pathname === href;

  return (
    <aside className="w-full lg:w-64 border-r border-divider h-full lg:min-h-[calc(100vh-4rem)] p-4 bg-background/50 backdrop-blur-md overflow-y-auto space-y-4">
      <div className="font-mono text-xs uppercase tracking-widest text-default-400 font-bold px-3 py-1">
        GD&T Module Lessons
      </div>

      <nav className="space-y-1">
        {sidebarSections.map(section => {
          const isExpanded = expandedSections[section.title];
          return (
            <div key={section.title} className="space-y-1">
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.title)}
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-semibold text-foreground/80 hover:text-foreground rounded-lg hover:bg-default-100/50 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <span className="text-accent">{section.icon}</span>
                  {section.title}
                </span>
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>

              {/* Collapsible Content */}
              {isExpanded && (
                <div className="pl-6 space-y-0.5 animate-slide-up">
                  {section.items.map(item => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block text-xs py-1.5 px-3 rounded-md transition-colors ${
                          active
                            ? "text-accent bg-accent/10 font-bold"
                            : "text-default-500 hover:text-foreground hover:bg-default-100/30"
                        }`}
                      >
                        {item.title}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
