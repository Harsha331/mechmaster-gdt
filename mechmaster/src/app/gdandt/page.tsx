"use client";

import { Card, CardContent } from "@heroui/react";
import Link from "next/link";
import { BookOpen, Compass, ShieldAlert, Layers, TableProperties, ArrowRight } from "lucide-react";
import { SymbolCard } from "@/components/content/SymbolCard";
import { symbolsData } from "@/data/gdandt/symbols";

const sections = [
  {
    title: "GD&T Fundamentals",
    description: "Learn what GD&T is, why it is used, Rule #1, Features of Size, and Basic Dimensions.",
    icon: <BookOpen size={24} />,
    href: "/gdandt/fundamentals/what-is-gdandt",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20"
  },
  {
    title: "Symbol Library",
    description: "Explore all 14 symbols across Form, Orientation, Location, Profile, and Runout categories.",
    icon: <Compass size={24} />,
    href: "/gdandt/symbols",
    color: "bg-violet-500/10 text-violet-500 border-violet-500/20"
  },
  {
    title: "Material Conditions",
    description: "Master Maximum Material Condition (MMC), Least Material Condition (LMC), and RFS calculations.",
    icon: <ShieldAlert size={24} />,
    href: "/gdandt/material-conditions",
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
  },
  {
    title: "Datum Reference Frame",
    description: "Understand Primary, Secondary, and Tertiary datums, degrees of freedom, and the 3-2-1 principle.",
    icon: <Layers size={24} />,
    href: "/gdandt/datum-system",
    color: "bg-orange-500/10 text-orange-500 border-orange-500/20"
  },
  {
    title: "ASME vs ISO GPS",
    description: "Compare the differences between American ASME Y14.5 and European/International ISO GPS standards.",
    icon: <TableProperties size={24} />,
    href: "/gdandt/standards",
    color: "bg-rose-500/10 text-rose-500 border-rose-500/20"
  }
];

export default function GDNTHubPage() {
  // Grab the first 3 symbols to preview on the hub page
  const symbolPreviews = symbolsData.slice(0, 3);

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Intro Hero */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-engineering-500 via-blueprint-500 to-neon-cyan bg-clip-text text-transparent w-fit">
          GD&T Knowledge Hub
        </h1>
        <p className="text-lg text-default-500 leading-relaxed font-medium">
          Welcome to the Master Geometric Dimensioning & Tolerancing (GD&T) module. This section provides a comprehensive learning track for precision engineering standards (ASME Y14.5 and ISO GPS).
        </p>
      </div>

      {/* Grid of Sections */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <Link key={section.title} href={section.href} className="block">
            <Card className="card-hover h-full border border-divider bg-background cursor-pointer">
              <CardContent className="p-6 space-y-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${section.color}`}>
                  {section.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-lg text-foreground">{section.title}</h3>
                  <p className="text-xs text-default-500 leading-relaxed">
                    {section.description}
                  </p>
                </div>
                <div className="text-accent text-xs font-semibold inline-flex items-center gap-1">
                  Start Learning
                  <ArrowRight size={12} />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Featured Symbols Preview */}
      <div className="space-y-6">
        <div className="flex justify-between items-end border-b border-divider pb-3">
          <div>
            <h3 className="text-2xl font-bold">Featured Symbols</h3>
            <p className="text-xs text-default-400">Quick-access to core geometric controls</p>
          </div>
          <Link href="/gdandt/symbols" className="text-accent text-sm font-semibold hover:underline inline-flex items-center gap-1">
            View All Symbols
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {symbolPreviews.map((symbol) => (
            <SymbolCard
              key={symbol.id}
              name={symbol.name}
              category={symbol.category}
              symbol={symbol.symbol}
              slug={symbol.slug}
              meaning={symbol.meaning}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
