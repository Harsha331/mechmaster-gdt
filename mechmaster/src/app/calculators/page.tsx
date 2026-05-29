"use client";

import { Card, CardContent } from "@heroui/react";
import Link from "next/link";
import { Calculator, ArrowRight, Target, ShieldAlert, Layers, Maximize } from "lucide-react";

const calculators = [
  {
    title: "True Position Calculator",
    description: "Calculate positional deviation from basic coordinate dimensions and verify if hole alignment matches tolerances.",
    icon: <Target size={24} />,
    href: "/calculators/true-position",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20"
  },
  {
    title: "MMC Bonus Tolerance",
    description: "Determine the dynamic bonus tolerance gained when manufacturing features depart from Maximum Material Condition.",
    icon: <ShieldAlert size={24} />,
    href: "/calculators/mmc-bonus",
    color: "bg-violet-500/10 text-violet-500 border-violet-500/20"
  },
  {
    title: "Tolerance Stack-Up",
    description: "Build 1D dimension chains and perform Worst-Case and statistical (RSS) tolerance stack-up analysis.",
    icon: <Layers size={24} />,
    href: "/calculators/stack-up",
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
  },
  {
    title: "Hole & Shaft Fits",
    description: "Determine clearances, transitions, and press interferences according to ISO standard limits (e.g., H7/g6).",
    icon: <Maximize size={24} />,
    href: "/calculators/fits",
    color: "bg-orange-500/10 text-orange-500 border-orange-500/20"
  }
];

export default function CalculatorsHubPage() {
  return (
    <div className="content-wrapper py-10 space-y-10 animate-fade-in">
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-engineering-500 via-blueprint-500 to-neon-cyan bg-clip-text text-transparent w-fit">
          Engineering Calculators
        </h1>
        <p className="text-lg text-default-500 leading-relaxed font-medium">
          Accurate, real-time calculations for mechanical design and quality engineering. Visually verify alignments, stack-ups, virtual boundaries, and fits in a CAD-style simulation workspace.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {calculators.map((calc) => (
          <Link key={calc.title} href={calc.href} className="block">
            <Card className="card-hover h-full border border-divider bg-background cursor-pointer">
              <CardContent className="p-6 flex flex-col justify-between h-full space-y-4">
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${calc.color}`}>
                    {calc.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-foreground">{calc.title}</h3>
                    <p className="text-xs text-default-500 leading-relaxed">
                      {calc.description}
                    </p>
                  </div>
                </div>
                <div className="text-accent text-xs font-semibold inline-flex items-center gap-1 pt-2 border-t border-divider/50 w-fit">
                  Launch Calculator
                  <ArrowRight size={12} />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
