"use client";

import { useState } from "react";

export function TruePositionHole() {
  const [dx, setDx] = useState(0.08); // X axis error in mm
  const [dy, setDy] = useState(-0.06); // Y axis error in mm
  const [baseTolerance, setBaseTolerance] = useState(0.20); // base location tolerance in mm
  const [useMMC, setUseMMC] = useState(true);
  
  // Hole size parameters (for MMC bonus)
  const holeMMC = 10.00;
  const holeLMC = 10.30;
  const [actualHoleSize, setActualHoleSize] = useState(10.15); // manufactured size

  // Calculate Bonus Tolerance
  const bonus = useMMC ? Math.max(0, actualHoleSize - holeMMC) : 0;
  const totalTolerance = baseTolerance + bonus;

  // Calculate True Position Deviation: 2 * sqrt(dx^2 + dy^2)
  const truePositionDeviation = 2 * Math.sqrt(dx * dx + dy * dy);
  
  const isPassed = truePositionDeviation <= totalTolerance;

  // Visual scaling
  const scale = 500; // pixels per mm (e.g. 0.1 mm = 50 px)
  const toleranceRadius = (totalTolerance / 2) * scale;
  const baseRadius = (baseTolerance / 2) * scale;
  const errorX = dx * scale;
  const errorY = dy * scale;

  return (
    <div className="flex flex-col md:flex-row gap-6 p-6 bg-default-50/50 border border-divider rounded-2xl w-full max-w-3xl shadow-inner">
      {/* Visual SVG Panel */}
      <div className="flex-1 flex flex-col items-center gap-4">
        <h4 className="font-bold text-sm text-foreground/80 font-mono uppercase tracking-wider text-center">
          Location (True Position) Simulation
        </h4>
        
        <div className="relative w-full aspect-square max-w-[320px] bg-background border border-divider rounded-xl overflow-hidden flex items-center justify-center p-2">
          <svg viewBox="-150 -150 300 300" className="w-full h-full" fill="none">
            {/* Grid background */}
            <circle cx="0" cy="0" r="140" stroke="#cbd5e1" strokeWidth="0.25" strokeDasharray="3,3" className="dark:stroke-graphite-700" />
            <circle cx="0" cy="0" r="100" stroke="#cbd5e1" strokeWidth="0.25" strokeDasharray="3,3" className="dark:stroke-graphite-700" />
            <circle cx="0" cy="0" r="50" stroke="#cbd5e1" strokeWidth="0.25" strokeDasharray="3,3" className="dark:stroke-graphite-700" />
            <line x1="-140" y1="0" x2="140" y2="0" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="5,5" className="dark:stroke-graphite-700" />
            <line x1="0" y1="-140" x2="0" y2="140" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="5,5" className="dark:stroke-graphite-700" />

            {/* True Position (Nominal Center) Crosshair */}
            <g className="stroke-default-400">
              <line x1="-12" y1="0" x2="12" y2="0" strokeWidth="1.5" />
              <line x1="0" y1="-12" x2="0" y2="12" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="4" fill="none" strokeWidth="1.5" />
            </g>
            <text x="6" y="-8" className="fill-default-400 font-mono text-[9px] font-bold">TRUE POSITION</text>

            {/* Base Tolerance Zone Boundary (dotted) */}
            {useMMC && bonus > 0 && (
              <circle
                cx="0"
                cy="0"
                r={baseRadius}
                stroke="#64748b"
                strokeWidth="1.2"
                strokeDasharray="4,2"
              />
            )}

            {/* Total Tolerance Zone (Blue Shaded Circle) */}
            <circle
              cx="0"
              cy="0"
              r={toleranceRadius}
              className="fill-accent/15 stroke-accent"
              strokeWidth="2"
            />
            <text x={-toleranceRadius + 4} y={toleranceRadius - 6} className="fill-accent font-mono text-[9px] font-bold">
              TOLERANCE ZONE (⌀{totalTolerance.toFixed(2)})
            </text>

            {/* Measured Hole Center (Actual Position) */}
            <g transform={`translate(${errorX}, ${-errorY})`}>
              {/* Hole silhouette outline */}
              <circle
                cx="0"
                cy="0"
                r="35"
                className="stroke-default-300"
                strokeWidth="1"
                strokeDasharray="3,3"
              />
              {/* Actual Axis point */}
              <circle
                cx="0"
                cy="0"
                r="6"
                className={isPassed ? "fill-success" : "fill-danger"}
              />
              <circle
                cx="0"
                cy="0"
                r="10"
                className={isPassed ? "stroke-success" : "stroke-danger"}
                strokeWidth="1.5"
              />
              <text x="14" y="4" className={`font-mono text-[10px] font-bold ${isPassed ? "fill-success" : "fill-danger"}`}>
                ACTUAL AXIS
              </text>
            </g>

            {/* Error Vector Line (Nominal Center to Actual Center) */}
            <line
              x1="0"
              y1="0"
              x2={errorX}
              y2={-errorY}
              className={isPassed ? "stroke-success/60" : "stroke-danger/60"}
              strokeWidth="2"
              strokeDasharray="3,3"
            />
          </svg>
        </div>

        {/* Pass/Fail Status Banner */}
        <div className={`px-4 py-1.5 rounded-full border text-xs font-mono font-bold ${
          isPassed 
            ? "bg-success/20 border-success text-success" 
            : "bg-danger/20 border-danger text-danger"
        }`}>
          {isPassed ? "IN TOLERANCE (PASSED)" : "OUT OF TOLERANCE (FAILED)"}
        </div>
      </div>

      {/* Control Panel */}
      <div className="flex-1 flex flex-col justify-center gap-5">
        <h5 className="font-bold text-sm font-mono border-b border-divider pb-2">
          SIMULATION CONTROLS
        </h5>

        {/* MMC Toggle & Size Slider */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 font-mono text-xs font-bold text-foreground/80 cursor-pointer">
            <input
              type="checkbox"
              checked={useMMC}
              onChange={(e) => setUseMMC(e.target.checked)}
              className="w-4 h-4 rounded border-divider text-accent focus:ring-accent"
            />
            Apply MMC (Ⓜ) Modifier
          </label>

          {useMMC && (
            <div className="space-y-1 pl-6">
              <div className="flex justify-between font-mono text-xs">
                <span>Hole Diameter:</span>
                <span className="text-accent font-bold">{actualHoleSize.toFixed(2)} mm</span>
              </div>
              <div className="flex text-[10px] text-default-400 justify-between font-mono">
                <span>MMC: 10.00 (Min Size)</span>
                <span>LMC: 10.30 (Max Size)</span>
              </div>
              <input
                type="range"
                min={holeMMC}
                max={holeLMC}
                step="0.01"
                value={actualHoleSize}
                onChange={(e) => setActualHoleSize(parseFloat(e.target.value))}
                className="w-full h-1 bg-default-200 rounded-lg appearance-none cursor-pointer accent-accent dark:bg-graphite-700"
              />
            </div>
          )}
        </div>

        {/* X Deviation Slider */}
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-xs">
            <span>X-Axis Error (ΔX):</span>
            <span className="font-bold">{dx >= 0 ? "+" : ""}{dx.toFixed(2)} mm</span>
          </div>
          <input
            type="range"
            min="-0.20"
            max="0.20"
            step="0.01"
            value={dx}
            onChange={(e) => setDx(parseFloat(e.target.value))}
            className="w-full h-1 bg-default-200 rounded-lg appearance-none cursor-pointer accent-accent dark:bg-graphite-700"
          />
        </div>

        {/* Y Deviation Slider */}
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-xs">
            <span>Y-Axis Error (ΔY):</span>
            <span className="font-bold">{dy >= 0 ? "+" : ""}{dy.toFixed(2)} mm</span>
          </div>
          <input
            type="range"
            min="-0.20"
            max="0.20"
            step="0.01"
            value={dy}
            onChange={(e) => setDy(parseFloat(e.target.value))}
            className="w-full h-1 bg-default-200 rounded-lg appearance-none cursor-pointer accent-accent dark:bg-graphite-700"
          />
        </div>

        {/* Numeric Live Data */}
        <div className="bg-background border border-divider rounded-xl p-4 font-mono text-xs space-y-2 shadow-inner">
          <div className="flex justify-between">
            <span>Base Tolerance:</span>
            <span>{baseTolerance.toFixed(2)} mm</span>
          </div>
          {useMMC && (
            <div className="flex justify-between text-success">
              <span>MMC Bonus (⌀):</span>
              <span>+{bonus.toFixed(2)} mm</span>
            </div>
          )}
          <div className="flex justify-between border-t border-divider pt-1.5 font-bold">
            <span>Total Allowed Limit (⌀):</span>
            <span className="text-accent">{totalTolerance.toFixed(2)} mm</span>
          </div>
          <div className="flex justify-between border-t border-divider pt-1.5 font-bold">
            <span>Actual Deviation (⌀):</span>
            <span className={isPassed ? "text-success" : "text-danger"}>
              {truePositionDeviation.toFixed(3)} mm
            </span>
          </div>
          <div className="text-[10px] text-default-400 italic pt-1 border-t border-divider/50">
            Formula: Deviation = 2 × √((ΔX)² + (ΔY)²)
          </div>
        </div>
      </div>
    </div>
  );
}
