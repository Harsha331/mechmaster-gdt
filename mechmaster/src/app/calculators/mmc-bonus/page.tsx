"use client";

import { useState } from "react";
import { calculateMMCBonus } from "@/lib/calculators/mmcBonus";
import { InfoSection } from "@/components/content/InfoSection";
import Link from "next/link";
import { ArrowLeft, ShieldAlert, Settings, HelpCircle } from "lucide-react";
import { Separator } from "@heroui/react";

export default function MMCBonusCalculatorPage() {
  const [featureType, setFeatureType] = useState<"hole" | "shaft">("hole");
  const [baseTolerance, setBaseTolerance] = useState(0.10);
  const [mmcSize, setMmcSize] = useState(10.00);
  const [actualSize, setActualSize] = useState(10.15);

  // Validate bounds based on feature type
  const isHole = featureType === "hole";
  
  // Hole: actual size must be >= MMC size
  // Shaft: actual size must be <= MMC size
  const departure = isHole 
    ? Math.max(0, actualSize - mmcSize)
    : Math.max(0, mmcSize - actualSize);

  const bonus = departure;
  const totalTolerance = baseTolerance + bonus;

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
          <ShieldAlert size={28} className="text-accent" />
          MMC Bonus Tolerance Calculator
        </h1>
        <p className="text-base text-default-500 max-w-2xl leading-relaxed">
          Calculate the dynamic bonus tolerance and virtual condition boundaries gained when features of size are machined away from their Maximum Material Condition (MMC) size.
        </p>
      </div>

      <Separator className="my-2" />

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Form & Results (7 cols) */}
        <div className="lg:col-span-7 bg-default-50/50 border border-divider rounded-2xl p-6 space-y-6">
          <h4 className="font-bold text-sm font-mono uppercase tracking-wider border-b border-divider pb-2">
            MMC Parameters
          </h4>

          {/* Feature Type selector */}
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs text-foreground/80">Feature of Size Type:</span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setFeatureType("hole");
                  setActualSize(10.15);
                  setMmcSize(10.00);
                }}
                className={`flex-1 py-2 text-xs font-mono font-bold uppercase rounded-lg border transition-all ${
                  isHole
                    ? "bg-accent border-accent text-white shadow-sm"
                    : "bg-background border-divider text-default-600 hover:bg-default-100"
                }`}
              >
                Internal Feature (Hole/Slot)
              </button>
              <button
                onClick={() => {
                  setFeatureType("shaft");
                  setActualSize(19.85);
                  setMmcSize(20.00);
                }}
                className={`flex-1 py-2 text-xs font-mono font-bold uppercase rounded-lg border transition-all ${
                  !isHole
                    ? "bg-accent border-accent text-white shadow-sm"
                    : "bg-background border-divider text-default-600 hover:bg-default-100"
                }`}
              >
                External Feature (Shaft/Tab)
              </button>
            </div>
          </div>

          {/* Form Sliders */}
          <div className="space-y-4">
            {/* Specified Geometric Tolerance */}
            <div className="space-y-1">
              <div className="flex justify-between font-mono text-xs">
                <span>Specified Geometric Tolerance:</span>
                <span className="text-accent font-bold">{baseTolerance.toFixed(2)} mm</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="0.50"
                step="0.01"
                value={baseTolerance}
                onChange={(e) => setBaseTolerance(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-default-200 rounded-lg appearance-none cursor-pointer accent-accent dark:bg-graphite-700"
              />
            </div>

            {/* MMC Size */}
            <div className="space-y-1">
              <div className="flex justify-between font-mono text-xs">
                <span>Maximum Material Condition (MMC) Size:</span>
                <span className="font-bold">{mmcSize.toFixed(2)} mm</span>
              </div>
              <div className="text-[10px] text-default-400 font-mono">
                {isHole ? "Hole MMC = Minimum Limit of Size" : "Shaft MMC = Maximum Limit of Size"}
              </div>
              <input
                type="range"
                min={isHole ? "5.00" : "15.00"}
                max={isHole ? "15.00" : "25.00"}
                step="0.05"
                value={mmcSize}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setMmcSize(val);
                  // Ensure actual size is valid
                  setActualSize(isHole ? val + 0.15 : val - 0.15);
                }}
                className="w-full h-1.5 bg-default-200 rounded-lg appearance-none cursor-pointer accent-accent dark:bg-graphite-700"
              />
            </div>

            {/* Actual Size */}
            <div className="space-y-1">
              <div className="flex justify-between font-mono text-xs">
                <span>Manufactured Actual Size:</span>
                <span className="text-accent font-bold">{actualSize.toFixed(2)} mm</span>
              </div>
              <div className="text-[10px] text-default-400 font-mono">
                {isHole 
                  ? `Must be larger or equal to MMC (Limit: ${mmcSize.toFixed(2)} to ${(mmcSize + 0.5).toFixed(2)})`
                  : `Must be smaller or equal to MMC (Limit: ${(mmcSize - 0.5).toFixed(2)} to ${mmcSize.toFixed(2)})`
                }
              </div>
              <input
                type="range"
                min={isHole ? mmcSize : mmcSize - 0.5}
                max={isHole ? mmcSize + 0.5 : mmcSize}
                step="0.01"
                value={actualSize}
                onChange={(e) => setActualSize(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-default-200 rounded-lg appearance-none cursor-pointer accent-accent dark:bg-graphite-700"
              />
            </div>
          </div>

          {/* Results Output Block */}
          <div className="bg-background border border-divider rounded-xl p-5 font-mono text-xs space-y-2 shadow-inner">
            <h5 className="font-bold text-xs uppercase tracking-wider text-default-400">Calculation Results</h5>
            <div className="flex justify-between">
              <span>Specified Tolerance:</span>
              <span>{baseTolerance.toFixed(3)} mm</span>
            </div>
            <div className="flex justify-between text-success">
              <span>Departure from MMC (Bonus):</span>
              <span>+{bonus.toFixed(3)} mm</span>
            </div>
            <div className="flex justify-between border-t border-divider pt-2 font-bold text-sm text-accent">
              <span>Total Geometric Tolerance:</span>
              <span>{totalTolerance.toFixed(3)} mm</span>
            </div>
            <div className="flex justify-between border-t border-divider pt-2 font-bold text-xs text-default-600 dark:text-default-400">
              <span>Virtual Condition Boundary (⌀):</span>
              <span>{isHole 
                ? (mmcSize - baseTolerance).toFixed(3) 
                : (mmcSize + baseTolerance).toFixed(3)
              } mm</span>
            </div>
          </div>
        </div>

        {/* Right: Explanations (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h4 className="font-bold text-lg text-foreground/90 flex items-center gap-2">
              <Settings size={18} className="text-accent" />
              How Bonus Tolerance Works
            </h4>
            <p className="text-sm text-default-600 dark:text-default-300 leading-relaxed">
              When a feature of size is specified at MMC (Ⓜ), the drawing tolerance applies ONLY when the feature is made at its maximum material limit. 
            </p>
            <p className="text-sm text-default-600 dark:text-default-300 leading-relaxed">
              If the machinist drills a hole larger, or grinds a shaft smaller, material is removed. This departure from MMC creates extra clearance, allowing the feature's location or orientation to shift further without blocking assembly.
            </p>
          </div>

          <InfoSection type="warning" title="Virtual Condition Boundary">
            <p className="text-xs leading-relaxed">
              The Virtual Condition represents the extreme boundary generated by the combination of size limits and geometric tolerances. It defines the size of the mating functional gauge pins or rings:
            </p>
            <div className="text-[11px] font-mono mt-2 space-y-1 leading-relaxed">
              <p>• <strong>Hole (VC Pin)</strong> = MMC Size - Spec Tolerance</p>
              <p>• <strong>Shaft (VC Ring)</strong> = MMC Size + Spec Tolerance</p>
            </div>
          </InfoSection>
        </div>
      </div>
    </div>
  );
}
