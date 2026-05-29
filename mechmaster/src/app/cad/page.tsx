"use client";

import { Card, CardContent, CardFooter, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/react";
import Link from "next/link";
import { Laptop, ArrowRight, CheckSquare, Layers, Wrench, ShieldAlert } from "lucide-react";
import { cadData } from "@/data/cad/topics";

const cadSoftwareList = [
  {
    name: "SolidWorks",
    developer: "Dassault Systèmes",
    tier: "Mid-Range",
    primaryUse: "Industrial machinery, consumer products, automation systems. Industry standard for general mechanical design.",
  },
  {
    name: "Autodesk Inventor",
    developer: "Autodesk",
    tier: "Mid-Range",
    primaryUse: "Sheet metal, machine frames, piping runs. High integration with AutoCAD structures.",
  },
  {
    name: "Fusion 360",
    developer: "Autodesk",
    tier: "Cloud-Based / Budget",
    primaryUse: "Startups, prototyping, CNC machining (integrated CAM), hobbyist projects.",
  },
  {
    name: "CATIA",
    developer: "Dassault Systèmes",
    tier: "High-End (PLM)",
    primaryUse: "Aerospace structures, automotive sheet metal and surfacing (Class-A curves). Extremely large assemblies.",
  },
  {
    name: "Siemens NX",
    developer: "Siemens",
    tier: "High-End (PLM)",
    primaryUse: "Automotive engine design, heavy industry aerospace, advanced simulation, and tooling design. Leading CAM features.",
  },
  {
    name: "PTC Creo",
    developer: "PTC",
    tier: "High-End",
    primaryUse: "Complex consumer electronics, engine assemblies, sheet metal. Extremely robust parametric solver.",
  }
];

export default function CADHubPage() {
  return (
    <div className="content-wrapper py-10 space-y-12 animate-fade-in">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-engineering-500 via-blueprint-500 to-neon-cyan bg-clip-text text-transparent w-fit">
          3D CAD Knowledge & Design Intent
        </h1>
        <p className="text-lg text-default-500 leading-relaxed font-medium">
          Master the art of stable parametric solid modeling. Learn to write robust 2D sketch constraints, design models that update automatically without rebuild failures, and understand industry-standard engineering software suites.
        </p>
      </div>

      {/* Grid of Topics / Lessons */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Laptop className="text-accent" size={24} />
          Core CAD Lessons
        </h2>
        
        <div className="grid sm:grid-cols-2 gap-6">
          {cadData.map((topic) => (
            <Link key={topic.id} href={`/cad/${topic.slug}`} className="block">
              <Card className="card-hover h-full border border-divider bg-background cursor-pointer flex flex-col justify-between">
                <CardContent className="p-6 space-y-3">
                  <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                    {topic.category}
                  </span>
                  <h3 className="font-bold text-xl text-foreground">{topic.title}</h3>
                  <p className="text-sm text-default-500 leading-relaxed">
                    {topic.description}
                  </p>
                </CardContent>
                <CardFooter className="border-t border-divider px-6 py-3 bg-default-50/50">
                  <span className="text-accent text-xs font-semibold inline-flex items-center gap-1">
                    Start Lesson
                    <ArrowRight size={12} />
                  </span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Professional CAD Packages Reference Table */}
      <div className="border-t border-divider pt-10 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Layers className="text-accent" size={24} />
            Industrial 3D CAD Software Comparison
          </h2>
          <p className="text-sm text-default-500">
            A reference list of standard parametric modeling platforms used by professional engineering firms globally.
          </p>
        </div>

        <div className="border border-divider rounded-xl overflow-hidden bg-default-50/20 max-w-4xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-divider bg-default-100/50 font-mono text-xs text-default-500">
                  <th className="p-4 font-bold">SOFTWARE</th>
                  <th className="p-4 font-bold">DEVELOPER</th>
                  <th className="p-4 font-bold">CLASSIFICATION</th>
                  <th className="p-4 font-bold">PRIMARY INDUSTRY / APPLICATION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-divider/50 bg-background">
                {cadSoftwareList.map((sw, idx) => (
                  <tr key={idx} className="hover:bg-default-50/50 transition-colors">
                    <td className="p-4 font-bold text-foreground">{sw.name}</td>
                    <td className="p-4 text-default-600 dark:text-default-300">{sw.developer}</td>
                    <td className="p-4 font-mono text-xs text-accent">{sw.tier}</td>
                    <td className="p-4 text-xs text-default-500 leading-relaxed">{sw.primaryUse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
