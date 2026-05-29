"use client";

import { TruePositionHole } from "@/components/svg/TruePositionHole";
import { InfoSection } from "@/components/content/InfoSection";
import Link from "next/link";
import { ArrowLeft, Target, Wrench, ShieldAlert } from "lucide-react";
import { Separator } from "@heroui/react";

export default function TruePositionCalculatorPage() {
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
          <Target size={28} className="text-accent" />
          True Position Calculator
        </h1>
        <p className="text-base text-default-500 max-w-2xl leading-relaxed">
          Verify positional error deviation of holes, pins, or other features of size relative to nominal basic coordinates, including Maximum Material Condition (MMC) bonus tolerances.
        </p>
      </div>

      <Separator className="my-2" />

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Simulation (Right-hand visually / Left on lg grids: 7 cols) */}
        <div className="lg:col-span-7">
          <TruePositionHole />
        </div>

        {/* Math & Details (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Formula */}
          <div className="bg-background border border-divider rounded-xl p-5 space-y-3 shadow-sm font-mono text-xs">
            <h5 className="font-bold text-xs text-accent uppercase tracking-wider">The Position Formula</h5>
            <p className="text-default-500 font-sans leading-relaxed">
              True Position calculates the diameter of the cylindrical error zone centered at the nominal coordinates. The formula is:
            </p>
            <pre className="p-3 bg-default-50 rounded-lg text-foreground text-center font-bold text-sm overflow-x-auto">
              Deviation (⌀) = 2 × √((ΔX)² + (ΔY)²)
            </pre>
            <div className="space-y-1 text-[11px] text-default-400 font-sans leading-relaxed">
              <p>• <strong>ΔX</strong> = Measured X - Nominal (Basic) X</p>
              <p>• <strong>ΔY</strong> = Measured Y - Nominal (Basic) Y</p>
            </div>
          </div>

          {/* Coordinate vs Position explanation */}
          <div className="space-y-3">
            <h4 className="font-bold text-lg text-foreground/90 flex items-center gap-2">
              <Wrench size={18} className="text-accent" />
              Cylindrical vs. Square Zones
            </h4>
            <p className="text-sm text-default-600 dark:text-default-300 leading-relaxed">
              Under coordinate tolerancing (X/Y plus/minus), the tolerance zone is a <strong>square</strong> (e.g. 0.2 × 0.2 mm). This means that a hole drilled on the diagonal limit is rejected despite being fully functional. 
            </p>
            <p className="text-sm text-default-600 dark:text-default-300 leading-relaxed">
              By using GD&T Position, the tolerance zone is <strong>cylindrical</strong>, centered at the true position. The cylindrical zone diameter is equal to the diagonal of the square zone, giving manufacturing <strong>57% more tolerance area</strong> without sacrificing assembly.
            </p>
          </div>

          <InfoSection type="tip" title="Maximum Material Condition (MMC)">
            <p className="text-xs leading-relaxed">
              When the Maximum Material Condition (Ⓜ) is specified, you receive <strong>bonus tolerance</strong> equal to the feature's size departure from MMC. For holes, if they are manufactured larger than minimum size, the allowed location tolerance increases, reducing rework and scrap.
            </p>
          </InfoSection>
        </div>
      </div>
    </div>
  );
}
