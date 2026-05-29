"use client";

import { Card, CardContent } from "@heroui/react";
import Link from "next/link";
import { Wrench, Settings, ShieldAlert, Target, ArrowRight } from "lucide-react";

const toolCategories = [
  {
    title: "Manufacturing & CNC",
    description: "CNC basics, G-code guides, milling speed and feed parameters, and surface finish roughness classifications.",
    icon: <Settings size={24} />,
    href: "/tools/manufacturing",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20"
  },
  {
    title: "Engineering Materials",
    description: "Mechanical properties of structural steels, carbon alloys, aluminium grades, tempers, and hardness scale conversions.",
    icon: <ShieldAlert size={24} />,
    href: "/tools/materials",
    color: "bg-violet-500/10 text-violet-500 border-violet-500/20"
  },
  {
    title: "Metrology & Inspection",
    description: "Working principles of Vernier calipers, micrometers, height gauges, and CMM touch probe alignments.",
    icon: <Target size={24} />,
    href: "/tools/metrology",
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
  }
];

export default function ToolsHubPage() {
  return (
    <div className="content-wrapper py-10 space-y-10 animate-fade-in">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-engineering-500 via-blueprint-500 to-neon-cyan bg-clip-text text-transparent w-fit">
          Engineering Tools & Reference
        </h1>
        <p className="text-lg text-default-500 leading-relaxed font-medium">
          Quick reference handbooks for the manufacturing floor and design office. Access speed and feed calculators, material grade databases, and precision metrology inspection principles.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {toolCategories.map((cat) => (
          <Link key={cat.title} href={cat.href} className="block">
            <Card className="card-hover h-full border border-divider bg-background cursor-pointer">
              <CardContent className="p-6 flex flex-col justify-between h-full space-y-4">
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${cat.color}`}>
                    {cat.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-foreground">{cat.title}</h3>
                    <p className="text-xs text-default-500 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <div className="text-accent text-xs font-semibold inline-flex items-center gap-1 pt-2 border-t border-divider/50 w-fit">
                  Open Reference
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
