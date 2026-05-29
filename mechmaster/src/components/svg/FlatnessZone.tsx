"use client";

import { useState } from "react";

export function FlatnessZone() {
  const [tolerance, setTolerance] = useState(0.1);
  const [waviness, setWaviness] = useState(6);

  // Generate a wavy line representing the actual surface elements
  const generateSurfacePath = () => {
    let path = "M 30,100 ";
    const steps = 14;
    const startX = 30;
    const endX = 370;
    const stepWidth = (endX - startX) / steps;
    const centerY = 100;

    for (let i = 0; i <= steps; i++) {
      const x = startX + i * stepWidth;
      // alternate peak and valley
      const amplitude = (i % 2 === 0 ? 1 : -1) * waviness;
      // dampen ends
      const factor = Math.sin((i / steps) * Math.PI);
      const y = centerY + amplitude * factor;
      if (i === 0) {
        path = `M ${x},${y} `;
      } else {
        // use bezier curve for smoothness
        const prevX = x - stepWidth;
        const cpX1 = prevX + stepWidth / 3;
        const cpX2 = prevX + (2 * stepWidth) / 3;
        const prevY = centerY + (i % 2 === 0 ? -1 : 1) * waviness * Math.sin(((i - 1) / steps) * Math.PI);
        path += `C ${cpX1},${prevY} ${cpX2},${y} ${x},${y} `;
      }
    }
    return path;
  };

  // Bounds for parallel planes
  const scale = 150; // visual scaling factor for tolerance values
  const upperY = 100 - tolerance * scale;
  const lowerY = 100 + tolerance * scale;

  // Check if surface is inside boundaries
  const isOutOfTolerance = waviness > tolerance * scale;

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-default-50/50 border border-divider rounded-2xl w-full max-w-lg shadow-inner">
      <div className="w-full text-center">
        <h4 className="font-bold text-sm text-foreground/80 font-mono uppercase tracking-wider mb-1">
          Flatness Tolerance Zone
        </h4>
        <p className="text-xs text-default-400">
          The surface must lie entirely between two parallel planes (tolerance boundaries).
        </p>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full bg-background border border-divider rounded-xl overflow-hidden h-64 flex items-center justify-center p-4">
        <svg viewBox="0 0 400 200" className="w-full h-full" fill="none">
          {/* Engineering grid lines */}
          <line x1="30" y1="100" x2="370" y2="100" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="5,5" className="dark:stroke-graphite-700" />
          
          {/* Upper Tolerance Boundary Plane */}
          <line x1="20" y1={upperY} x2="380" y2={upperY} className="stroke-accent" strokeWidth="2" />
          <text x="360" y={upperY - 8} className="fill-accent font-mono text-[10px] text-right font-bold">UPPER BOUNDARY</text>

          {/* Tolerance Zone (Shaded Area) */}
          <rect x="20" y={upperY} width="360" height={lowerY - upperY} className="fill-accent/10 stroke-none" />

          {/* Lower Tolerance Boundary Plane */}
          <line x1="20" y1={lowerY} x2="380" y2={lowerY} className="stroke-accent" strokeWidth="2" />
          <text x="360" y={lowerY + 14} className="fill-accent font-mono text-[10px] text-right font-bold">LOWER BOUNDARY</text>

          {/* Actual Surface (Wavy Line) */}
          <path
            d={generateSurfacePath()}
            className={`${isOutOfTolerance ? "stroke-danger" : "stroke-foreground"}`}
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Height Dimension line representing tolerance */}
          <g className="text-accent">
            <line x1="25" y1={upperY} x2="25" y2={lowerY} stroke="currentColor" strokeWidth="1" />
            <line x1="20" y1={upperY} x2="30" y2={upperY} stroke="currentColor" strokeWidth="1" />
            <line x1="20" y1={lowerY} x2="30" y2={lowerY} stroke="currentColor" strokeWidth="1" />
            <text x="35" y="104" className="fill-accent font-mono text-xs font-bold">
              t = {tolerance.toFixed(2)} mm
            </text>
          </g>

          {/* Dynamic Pass/Fail Tag */}
          <g transform="translate(160, 20)">
            <rect
              x="0"
              y="0"
              width="80"
              height="24"
              rx="6"
              className={isOutOfTolerance ? "fill-danger/20 stroke-danger" : "fill-success/20 stroke-success"}
              strokeWidth="1.5"
            />
            <text
              x="40"
              y="16"
              textAnchor="middle"
              className={`font-mono text-xs font-bold ${isOutOfTolerance ? "fill-danger" : "fill-success"}`}
            >
              {isOutOfTolerance ? "FAILED" : "PASSED"}
            </text>
          </g>
        </svg>
      </div>

      {/* Control Sliders */}
      <div className="w-full space-y-4">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between font-mono text-xs text-foreground/80">
            <span>Tolerance (Zone Width):</span>
            <span className="text-accent font-bold">{tolerance.toFixed(2)} mm</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="0.5"
            step="0.01"
            value={tolerance}
            onChange={(e) => setTolerance(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-default-200 rounded-lg appearance-none cursor-pointer accent-accent dark:bg-graphite-700"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex justify-between font-mono text-xs text-foreground/80">
            <span>Surface Error (Waviness):</span>
            <span className={isOutOfTolerance ? "text-danger font-bold" : "text-foreground font-bold"}>
              {(waviness / scale).toFixed(3)} mm
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="60"
            step="1"
            value={waviness}
            onChange={(e) => setWaviness(parseInt(e.target.value))}
            className="w-full h-1.5 bg-default-200 rounded-lg appearance-none cursor-pointer accent-accent dark:bg-graphite-700"
          />
        </div>
      </div>
    </div>
  );
}
