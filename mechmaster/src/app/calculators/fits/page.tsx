"use client";

import { useState } from "react";
import { calculateFit } from "@/lib/calculators/fits";
import { InfoSection } from "@/components/content/InfoSection";
import Link from "next/link";
import { ArrowLeft, Maximize, Settings, HelpCircle } from "lucide-react";
import { Separator } from "@heroui/react";

export default function FitsCalculatorPage() {
  const [nominal, setNominal] = useState(30);
  const [holeClass, setHoleClass] = useState("H7");
  const [shaftClass, setShaftClass] = useState("g6");

  const result = calculateFit({
    nominalDiameter: nominal,
    holeDesignation: holeClass,
    shaftDesignation: shaftClass,
  });

  // Calculate visual scaling
  const scale = 3000; // visual scaling in pixels per mm
  const toleranceRange = 0.05; // max visual variance
  const holeDevMax = (result.holeTolerance.max - nominal) * scale;
  const holeDevMin = (result.holeTolerance.min - nominal) * scale;
  
  const shaftDevMax = (result.shaftTolerance.max - nominal) * scale;
  const shaftDevMin = (result.shaftTolerance.min - nominal) * scale;

  // Visual offsets for drawing
  const baseHoleRadius = 80;
  const outerBoxSize = 130;

  return (
    <div className="content-wrapper py-10 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <Link
          href="/calculators"
          className="inline-flex items-center text-sm text-default-500 hover:text-accent transition-colors gap-1.5 font-medium w-fit"
        >
          <ArrowLeft size={16} />
          Back to Calculators
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <Maximize size={28} className="text-accent" />
          Hole & Shaft Fits Calculator (ISO 286)
        </h1>
        <p className="text-base text-default-500 max-w-2xl leading-relaxed">
          Calculate hole and shaft size limits, clearances, and interferences under standard ISO limits and fits system (e.g. H7/g6, H7/p6).
        </p>
      </div>

      <Separator className="my-2" />

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Diagram (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center gap-4 bg-default-50/50 border border-divider rounded-2xl p-6 shadow-inner">
          <h4 className="font-bold text-sm text-foreground/80 font-mono uppercase tracking-wider text-center">
            Fit Visualization
          </h4>

          {/* SVG Diagram showing Shaft inside Hole */}
          <div className="relative w-full aspect-square max-w-[280px] bg-background border border-divider rounded-xl overflow-hidden flex items-center justify-center p-2">
            <svg viewBox="-140 -140 280 280" className="w-full h-full" fill="none">
              {/* Outer Plate representing the Hole */}
              <rect x={-outerBoxSize} y={-outerBoxSize} width={outerBoxSize * 2} height={outerBoxSize * 2} className="stroke-default-300" strokeWidth="2.5" />
              <circle cx="0" cy="0" r={baseHoleRadius + holeDevMin} className="stroke-default-400" strokeWidth="1.5" />
              {/* Outer tolerance boundary */}
              <circle cx="0" cy="0" r={baseHoleRadius + holeDevMax} className="stroke-accent" strokeWidth="1.5" strokeDasharray="3,2" />

              {/* Shaded Hole Tolerance Zone */}
              <path
                d={`M 0,0 
                    M -${baseHoleRadius + holeDevMax},0 
                    A ${baseHoleRadius + holeDevMax},${baseHoleRadius + holeDevMax} 0 1,1 ${baseHoleRadius + holeDevMax},0 
                    A ${baseHoleRadius + holeDevMax},${baseHoleRadius + holeDevMax} 0 1,1 -${baseHoleRadius + holeDevMax},0
                    M -${baseHoleRadius + holeDevMin},0
                    A ${baseHoleRadius + holeDevMin},${baseHoleRadius + holeDevMin} 0 1,0 ${baseHoleRadius + holeDevMin},0
                    A ${baseHoleRadius + holeDevMin},${baseHoleRadius + holeDevMin} 0 1,0 -${baseHoleRadius + holeDevMin},0`}
                className="fill-accent/10 stroke-none"
                fillRule="evenodd"
              />
              
              {/* Shaft Cylinder */}
              <circle cx="0" cy="0" r={baseHoleRadius + shaftDevMax} className="stroke-orange-500" strokeWidth="1.8" />
              <circle cx="0" cy="0" r={baseHoleRadius + shaftDevMin} className="stroke-orange-500/60" strokeWidth="1" strokeDasharray="3,2" />

              {/* Shaded Shaft Tolerance Zone */}
              <path
                d={`M 0,0 
                    M -${baseHoleRadius + shaftDevMax},0 
                    A ${baseHoleRadius + shaftDevMax},${baseHoleRadius + shaftDevMax} 0 1,1 ${baseHoleRadius + shaftDevMax},0 
                    A ${baseHoleRadius + shaftDevMax},${baseHoleRadius + shaftDevMax} 0 1,1 -${baseHoleRadius + shaftDevMax},0
                    M -${baseHoleRadius + shaftDevMin},0
                    A ${baseHoleRadius + shaftDevMin},${baseHoleRadius + shaftDevMin} 0 1,0 ${baseHoleRadius + shaftDevMin},0
                    A ${baseHoleRadius + shaftDevMin},${baseHoleRadius + shaftDevMin} 0 1,0 -${baseHoleRadius + shaftDevMin},0`}
                className="fill-orange-500/20 stroke-none"
                fillRule="evenodd"
              />

              {/* Axis centerline crosshair */}
              <line x1="-120" y1="0" x2="120" y2="0" className="centerline" />
              <line x1="0" y1="-120" x2="0" y2="120" className="centerline" />

              {/* Text labels */}
              <text x="6" y="-115" className="fill-default-400 font-mono text-[9px] font-bold">HOLE SURFACE</text>
              <text x="6" y="-60" className="fill-orange-500 font-mono text-[9px] font-bold">SHAFT</text>
            </svg>
          </div>

          {/* Fit Type Tag */}
          <div className={`px-4 py-1.5 rounded-full border text-xs font-mono font-bold uppercase ${
            result.fitType === "clearance"
              ? "bg-success/20 border-success text-success"
              : result.fitType === "interference"
              ? "bg-danger/20 border-danger text-danger"
              : "bg-warning/20 border-warning text-warning"
          }`}>
            {result.fitType} Fit
          </div>
        </div>

        {/* Right: Inputs & Numerical Results (7 cols) */}
        <div className="lg:col-span-7 bg-default-50/50 border border-divider rounded-2xl p-6 space-y-6">
          <h4 className="font-bold text-sm font-mono uppercase tracking-wider border-b border-divider pb-2">
            ISO Limits Parameters
          </h4>

          {/* Nominal size & selectors */}
          <div className="grid grid-cols-12 gap-4">
            {/* Nominal Diameter */}
            <div className="col-span-12 sm:col-span-4 flex flex-col gap-1.5">
              <span className="font-mono text-xs text-foreground/80">Nominal Size (mm):</span>
              <input
                type="number"
                min="1"
                max="120"
                value={nominal}
                onChange={(e) => setNominal(Math.min(120, Math.max(1, parseInt(e.target.value) || 30)))}
                className="h-10 px-3 border border-divider rounded-lg bg-background text-foreground outline-none text-right font-mono font-bold"
              />
            </div>
            {/* Hole Designation */}
            <div className="col-span-6 sm:col-span-4 flex flex-col gap-1.5">
              <span className="font-mono text-xs text-foreground/80">Hole Limit Class:</span>
              <select
                value={holeClass}
                onChange={(e) => setHoleClass(e.target.value)}
                className="h-10 px-3 border border-divider rounded-lg bg-background text-foreground outline-none font-mono"
              >
                <option value="H7">H7 (Precision Fitting)</option>
                <option value="H8">H8 (General Fitting)</option>
              </select>
            </div>
            {/* Shaft Designation */}
            <div className="col-span-6 sm:col-span-4 flex flex-col gap-1.5">
              <span className="font-mono text-xs text-foreground/80">Shaft Limit Class:</span>
              <select
                value={shaftClass}
                onChange={(e) => setShaftClass(e.target.value)}
                className="h-10 px-3 border border-divider rounded-lg bg-background text-foreground outline-none font-mono"
              >
                <option value="g6">g6 (Sliding/Rotational)</option>
                <option value="h6">h6 (Locating Fit)</option>
                <option value="k6">k6 (Transition/Light Press)</option>
                <option value="p6">p6 (Press / Interference)</option>
              </select>
            </div>
          </div>

          {/* Results Output Block */}
          <div className="bg-background border border-divider rounded-xl p-5 font-mono text-xs space-y-4 shadow-inner">
            <h5 className="font-bold text-xs uppercase tracking-wider text-default-400">Tolerance Limits</h5>
            
            {/* Side-by-side Limits */}
            <div className="grid sm:grid-cols-2 gap-4 border-b border-divider pb-3">
              <div>
                <div className="font-bold text-[10px] text-accent uppercase tracking-widest mb-1">Hole Limits ({holeClass})</div>
                <div className="flex justify-between">
                  <span>Max Limit:</span>
                  <span className="font-bold">{result.holeTolerance.max.toFixed(3)} mm</span>
                </div>
                <div className="flex justify-between">
                  <span>Min Limit:</span>
                  <span className="font-bold">{result.holeTolerance.min.toFixed(3)} mm</span>
                </div>
              </div>
              <div>
                <div className="font-bold text-[10px] text-orange-500 uppercase tracking-widest mb-1">Shaft Limits ({shaftClass})</div>
                <div className="flex justify-between">
                  <span>Max Limit:</span>
                  <span className="font-bold">{result.shaftTolerance.max.toFixed(3)} mm</span>
                </div>
                <div className="flex justify-between">
                  <span>Min Limit:</span>
                  <span className="font-bold">{result.shaftTolerance.min.toFixed(3)} mm</span>
                </div>
              </div>
            </div>

            {/* Clearances */}
            <div className="space-y-1">
              <div className="flex justify-between text-success">
                <span>Maximum Clearance:</span>
                <span className="font-bold">{result.maxClearance >= 0 ? "+" : ""}{result.maxClearance.toFixed(3)} mm</span>
              </div>
              <div className="flex justify-between text-danger">
                <span>Minimum Clearance (Interference if negative):</span>
                <span className="font-bold">{result.minClearance >= 0 ? "+" : ""}{result.minClearance.toFixed(3)} mm</span>
              </div>
            </div>
          </div>

          <InfoSection type="note" title="Fit Classification Explanations">
            <p className="text-xs leading-relaxed">
              • <strong>Clearance Fit (H7/g6, H7/h6)</strong>: Hole is always larger than the shaft. Allows sliding or free rotation of parts.
            </p>
            <p className="text-xs leading-relaxed mt-1">
              • <strong>Transition Fit (H7/k6)</strong>: Tolerances overlap. The assembly may have a slight clearance or tight interference. Requires light force to tap together.
            </p>
            <p className="text-xs leading-relaxed mt-1">
              • <strong>Interference Fit (H7/p6)</strong>: Shaft is always larger than the hole. Requires press-fitting (hydraulic press) or thermal contraction/expansion to assemble.
            </p>
          </InfoSection>
        </div>
      </div>
    </div>
  );
}
