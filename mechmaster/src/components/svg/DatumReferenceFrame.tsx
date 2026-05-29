"use client";

import { useState } from "react";

export function DatumReferenceFrame() {
  const [activePlane, setActivePlane] = useState<"primary" | "secondary" | "tertiary" | null>(null);

  const getDetails = () => {
    switch (activePlane) {
      case "primary":
        return {
          title: "Primary Datum Plane (XY Plane)",
          points: "3 contact points minimum",
          dof: "Constrains Z translation, X rotation, Y rotation (3 DOF)",
          color: "text-blue-500 dark:text-cyan-400"
        };
      case "secondary":
        return {
          title: "Secondary Datum Plane (YZ Plane)",
          points: "2 contact points minimum",
          dof: "Constrains X translation, Z rotation (2 DOF)",
          color: "text-violet-500 dark:text-purple-400"
        };
      case "tertiary":
        return {
          title: "Tertiary Datum Plane (XZ Plane)",
          points: "1 contact point minimum",
          dof: "Constrains Y translation (1 DOF)",
          color: "text-emerald-500 dark:text-teal-400"
        };
      default:
        return {
          title: "Datum Reference Frame (DRF)",
          points: "Select a plane to inspect",
          dof: "Constrains all 6 Degrees of Freedom when complete.",
          color: "text-default-400"
        };
    }
  };

  const details = getDetails();

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-default-50/50 border border-divider rounded-2xl w-full max-w-lg shadow-inner">
      <div className="w-full text-center">
        <h4 className="font-bold text-sm text-foreground/80 font-mono uppercase tracking-wider mb-1">
          3D Datum Reference Frame (3-2-1)
        </h4>
        <p className="text-xs text-default-400">
          Click or hover on the planes to see how coordinate frames lock degrees of freedom.
        </p>
      </div>

      {/* 3D Isometric SVG */}
      <div className="relative w-full bg-background border border-divider rounded-xl overflow-hidden h-64 flex items-center justify-center p-4">
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
          {/* Base Grid Perspective */}
          <path d="M 50,220 L 200,280 L 350,220 L 200,160 Z" stroke="#e2e8f0" strokeWidth="0.5" className="dark:stroke-graphite-800" />
          <path d="M 125,190 L 275,250" stroke="#e2e8f0" strokeWidth="0.5" className="dark:stroke-graphite-800" />
          <path d="M 275,190 L 125,250" stroke="#e2e8f0" strokeWidth="0.5" className="dark:stroke-graphite-800" />

          {/* Coordinate Axes */}
          <g className="stroke-default-400" strokeWidth="1.5">
            {/* Origin to Z */}
            <line x1="200" y1="200" x2="200" y2="40" markerEnd="url(#arrow)" />
            {/* Origin to X */}
            <line x1="200" y1="200" x2="340" y2="256" markerEnd="url(#arrow)" />
            {/* Origin to Y */}
            <line x1="200" y1="200" x2="60" y2="256" markerEnd="url(#arrow)" />
          </g>
          <text x="205" y="50" className="fill-default-400 font-mono text-xs font-bold">Z</text>
          <text x="345" y="254" className="fill-default-400 font-mono text-xs font-bold">X</text>
          <text x="45" y="254" className="fill-default-400 font-mono text-xs font-bold">Y</text>

          {/* PRIMARY DATUM PLANE (Bottom plane) */}
          <polygon
            points="100,200 200,240 300,200 200,160"
            className={`cursor-pointer transition-all duration-300 ${
              activePlane === "primary" ? "fill-blue-500/25 stroke-blue-500" : "fill-blue-500/5 stroke-blue-500/30 hover:fill-blue-500/15"
            }`}
            strokeWidth="2"
            onMouseEnter={() => setActivePlane("primary")}
            onClick={() => setActivePlane("primary")}
          />
          <text x="200" y="210" textAnchor="middle" className="fill-blue-500 font-mono text-[10px] font-bold pointer-events-none">PRIMARY (A)</text>

          {/* SECONDARY DATUM PLANE (Vertical Left) */}
          <polygon
            points="100,100 200,140 200,240 100,200"
            className={`cursor-pointer transition-all duration-300 ${
              activePlane === "secondary" ? "fill-violet-500/25 stroke-violet-500" : "fill-violet-500/5 stroke-violet-500/30 hover:fill-violet-500/15"
            }`}
            strokeWidth="2"
            onMouseEnter={() => setActivePlane("secondary")}
            onClick={() => setActivePlane("secondary")}
          />
          <text x="145" y="165" textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 font-mono text-[10px] font-bold pointer-events-none">SECONDARY (B)</text>

          {/* TERTIARY DATUM PLANE (Vertical Right) */}
          <polygon
            points="200,140 300,100 300,200 200,240"
            className={`cursor-pointer transition-all duration-300 ${
              activePlane === "tertiary" ? "fill-emerald-500/25 stroke-emerald-500" : "fill-emerald-500/5 stroke-emerald-500/30 hover:fill-emerald-500/15"
            }`}
            strokeWidth="2"
            onMouseEnter={() => setActivePlane("tertiary")}
            onClick={() => setActivePlane("tertiary")}
          />
          <text x="255" y="165" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[10px] font-bold pointer-events-none">TERTIARY (C)</text>

          {/* Isometric Block outline (mating part shape sitting on planes) */}
          <path
            d="M 140,165 L 140,125 L 200,149 L 260,125 L 260,165 L 200,189 Z"
            stroke="#94a3b8"
            strokeWidth="1.2"
            strokeDasharray="4,3"
            className="pointer-events-none"
          />
          <path
            d="M 200,149 L 200,189"
            stroke="#94a3b8"
            strokeWidth="1.2"
            strokeDasharray="4,3"
            className="pointer-events-none"
          />

          {/* SVG Marker Definitions */}
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-default-400" />
            </marker>
          </defs>
        </svg>
      </div>

      {/* Info Output */}
      <div className="w-full bg-background border border-divider rounded-xl p-4 font-mono text-xs space-y-2 min-h-[96px] shadow-inner transition-all duration-300">
        <div className={`font-bold text-sm ${details.color}`}>
          {details.title}
        </div>
        <div className="text-[11px] text-default-500">
          {details.points}
        </div>
        <div className="text-[11px] text-foreground/80 leading-relaxed font-semibold mt-1">
          {details.dof}
        </div>
      </div>
    </div>
  );
}
