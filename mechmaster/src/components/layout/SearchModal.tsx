"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Compass,
  Calculator,
  Wrench,
  BookOpen,
  PenTool,
  Monitor,
  ArrowRight,
} from "lucide-react";

interface SearchResultItem {
  title: string;
  description: string;
  href: string;
  category: string;
  icon: React.ReactNode;
}

const searchData: SearchResultItem[] = [
  { title: "What is GD&T?", description: "Introduction to Geometric Dimensioning and Tolerancing", href: "/gdandt/fundamentals/what-is-gdandt", category: "Fundamentals", icon: <BookOpen size={16} /> },
  { title: "Datum Reference Frame", description: "Understanding datum systems and DRF", href: "/gdandt/fundamentals/datum-reference-frame", category: "Fundamentals", icon: <BookOpen size={16} /> },
  { title: "Feature of Size", description: "Feature of size definition and application", href: "/gdandt/fundamentals/feature-of-size", category: "Fundamentals", icon: <BookOpen size={16} /> },
  { title: "Degrees of Freedom", description: "Understanding 6 DOF in datum systems", href: "/gdandt/fundamentals/degrees-of-freedom", category: "Fundamentals", icon: <BookOpen size={16} /> },
  { title: "Flatness", description: "Form control - flatness tolerance", href: "/gdandt/symbols/flatness", category: "GD&T Symbols", icon: <Compass size={16} /> },
  { title: "Straightness", description: "Form control - straightness tolerance", href: "/gdandt/symbols/straightness", category: "GD&T Symbols", icon: <Compass size={16} /> },
  { title: "Circularity", description: "Form control - circularity/roundness", href: "/gdandt/symbols/circularity", category: "GD&T Symbols", icon: <Compass size={16} /> },
  { title: "Cylindricity", description: "Form control - cylindricity tolerance", href: "/gdandt/symbols/cylindricity", category: "GD&T Symbols", icon: <Compass size={16} /> },
  { title: "Perpendicularity", description: "Orientation control - perpendicularity", href: "/gdandt/symbols/perpendicularity", category: "GD&T Symbols", icon: <Compass size={16} /> },
  { title: "Parallelism", description: "Orientation control - parallelism", href: "/gdandt/symbols/parallelism", category: "GD&T Symbols", icon: <Compass size={16} /> },
  { title: "Position Tolerance", description: "Location control - true position", href: "/gdandt/symbols/position", category: "GD&T Symbols", icon: <Compass size={16} /> },
  { title: "Profile of Surface", description: "Profile control - surface profile", href: "/gdandt/symbols/profile-of-surface", category: "GD&T Symbols", icon: <Compass size={16} /> },
  { title: "Total Runout", description: "Runout control - total runout", href: "/gdandt/symbols/total-runout", category: "GD&T Symbols", icon: <Compass size={16} /> },
  { title: "MMC - Maximum Material Condition", description: "Material condition modifier", href: "/gdandt/material-conditions", category: "Material Conditions", icon: <Compass size={16} /> },
  { title: "LMC - Least Material Condition", description: "Material condition modifier", href: "/gdandt/material-conditions", category: "Material Conditions", icon: <Compass size={16} /> },
  { title: "True Position Calculator", description: "Calculate positional tolerance error", href: "/calculators/true-position", category: "Calculators", icon: <Calculator size={16} /> },
  { title: "MMC Bonus Tolerance Calculator", description: "Calculate bonus tolerance from MMC", href: "/calculators/mmc-bonus", category: "Calculators", icon: <Calculator size={16} /> },
  { title: "Tolerance Stack-Up Calculator", description: "Worst case and RSS stack-up analysis", href: "/calculators/stack-up", category: "Calculators", icon: <Calculator size={16} /> },
  { title: "Hole/Shaft Fit Calculator", description: "ISO fits: H7/g6, H7/h6, etc.", href: "/calculators/fits", category: "Calculators", icon: <Calculator size={16} /> },
  { title: "CNC Basics", description: "CNC machining fundamentals", href: "/tools/manufacturing/cnc-basics", category: "Manufacturing", icon: <Wrench size={16} /> },
  { title: "Surface Finish Guide", description: "Surface roughness and finish standards", href: "/tools/manufacturing/surface-finish", category: "Manufacturing", icon: <Wrench size={16} /> },
  { title: "Steel Grades", description: "Steel material grades and properties", href: "/tools/materials/steel-grades", category: "Materials", icon: <Wrench size={16} /> },
  { title: "Vernier Caliper", description: "Vernier caliper usage and reading", href: "/tools/metrology/vernier-caliper", category: "Metrology", icon: <Wrench size={16} /> },
  { title: "CMM", description: "Coordinate Measuring Machine", href: "/tools/metrology/cmm", category: "Metrology", icon: <Wrench size={16} /> },
  { title: "Orthographic Projection", description: "First and third angle projection", href: "/drawing/orthographic-projection", category: "Drawing", icon: <PenTool size={16} /> },
  { title: "Welding Symbols", description: "Engineering welding symbol interpretation", href: "/drawing/welding-symbols", category: "Drawing", icon: <PenTool size={16} /> },
  { title: "Parametric Modelling", description: "Design intent and parametric CAD", href: "/cad/parametric-modelling", category: "CAD", icon: <Monitor size={16} /> },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");

  const filteredResults = useMemo(() => {
    if (!query.trim()) return searchData.slice(0, 8);
    const q = query.toLowerCase();
    return searchData.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  const groupedResults = useMemo(() => {
    const groups: Record<string, SearchResultItem[]> = {};
    filteredResults.forEach((result) => {
      if (!groups[result.category]) groups[result.category] = [];
      groups[result.category].push(result);
    });
    return groups;
  }, [filteredResults]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl mx-4 bg-background border border-divider rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-divider">
          <Search size={20} className="text-default-400 flex-shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder="Search topics, symbols, calculators..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-lg outline-none placeholder:text-default-300"
          />
          <button
            onClick={onClose}
            className="text-xs text-default-400 bg-default-100 px-2 py-1 rounded-md hover:bg-default-200 transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {Object.keys(groupedResults).length === 0 ? (
            <div className="py-12 text-center text-default-400">
              <Search size={40} className="mx-auto mb-3 opacity-50" />
              <p className="text-lg font-medium">No results found</p>
              <p className="text-sm">Try a different search term</p>
            </div>
          ) : (
            <div className="py-2">
              {Object.entries(groupedResults).map(([category, results]) => (
                <div key={category} className="mb-2">
                  <div className="px-4 py-2 text-xs font-semibold text-default-400 uppercase tracking-wider">
                    {category}
                  </div>
                  {results.map((result) => (
                    <Link
                      key={result.href}
                      href={result.href}
                      onClick={onClose}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-default-100 transition-colors cursor-pointer group"
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-default-100 flex items-center justify-center text-default-500 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                        {result.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">{result.title}</div>
                        <div className="text-xs text-default-400 truncate">{result.description}</div>
                      </div>
                      <ArrowRight size={14} className="text-default-300 group-hover:text-accent transition-colors" />
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
