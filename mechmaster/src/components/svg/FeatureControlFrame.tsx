"use client";

import { useState } from "react";
import { GDTSymbol } from "./GDTSymbol";

interface FCFProps {
  symbol: string;
  tolerance: string;
  modifier?: "M" | "L" | "";
  primaryDatum?: string;
  secondaryDatum?: string;
  tertiaryDatum?: string;
  className?: string;
}

export function FeatureControlFrame({
  symbol,
  tolerance,
  modifier = "",
  primaryDatum = "",
  secondaryDatum = "",
  tertiaryDatum = "",
  className = "",
}: FCFProps) {
  const [activeCell, setActiveCell] = useState<string | null>(null);

  const getExplanation = (cell: string) => {
    switch (cell) {
      case "symbol":
        return `Geometric Control Symbol: Controls the feature's '${symbol}'. It defines the nature of the tolerance zone.`;
      case "tolerance":
        return `Tolerance Zone Value: The maximum allowed geometric variation is ${tolerance}. The '⌀' symbol denotes a cylindrical tolerance zone.`;
      case "modifier":
        return modifier === "M"
          ? "Material Condition Modifier (MMC): Applies the Maximum Material Condition rule, allowing 'bonus tolerance' as the feature size departs from MMC."
          : modifier === "L"
          ? "Material Condition Modifier (LMC): Applies the Least Material Condition rule, allowing 'bonus tolerance' as the feature size departs from LMC."
          : "";
      case "primary":
        return `Primary Datum [${primaryDatum}]: Establishes the primary reference plane or axis. It must contact the fixture at a minimum of 3 points and constrains 3 degrees of freedom.`;
      case "secondary":
        return `Secondary Datum [${secondaryDatum}]: Establishes the secondary reference. It is perpendicular to the primary datum, contacting at a minimum of 2 points, and constrains 2 degrees of freedom.`;
      case "tertiary":
        return `Tertiary Datum [${tertiaryDatum}]: Establishes the tertiary reference. It is perpendicular to both primary and secondary datums, contacting at 1 point, and constrains the final degree of freedom.`;
      default:
        return "";
    }
  };

  return (
    <div className={`flex flex-col items-center gap-4 p-4 bg-default-50/50 border border-divider rounded-xl ${className}`}>
      <div className="text-[10px] text-default-400 font-mono uppercase tracking-widest">
        Interactive Feature Control Frame
      </div>

      {/* Frame Container */}
      <div className="flex select-none border-2 border-foreground dark:border-default-400 font-mono text-xl h-14 overflow-hidden rounded-md shadow-md bg-background">
        {/* Symbol Cell */}
        <div
          className={`flex items-center justify-center w-14 border-r-2 border-foreground dark:border-default-400 transition-colors cursor-help ${
            activeCell === "symbol" ? "bg-accent/10 text-accent" : "hover:bg-default-100"
          }`}
          onMouseEnter={() => setActiveCell("symbol")}
          onMouseLeave={() => setActiveCell(null)}
        >
          <GDTSymbol symbolName={symbol} size={22} />
        </div>

        {/* Tolerance Cell */}
        <div
          className={`flex items-center justify-center px-4 border-r-2 border-foreground dark:border-default-400 transition-colors cursor-help gap-1 ${
            activeCell === "tolerance" ? "bg-accent/10 text-accent" : "hover:bg-default-100"
          }`}
          onMouseEnter={() => setActiveCell("tolerance")}
          onMouseLeave={() => setActiveCell(null)}
        >
          <span>{tolerance}</span>
        </div>

        {/* Modifier Cell (optional) */}
        {modifier && (
          <div
            className={`flex items-center justify-center w-12 border-r-2 border-foreground dark:border-default-400 transition-colors cursor-help ${
              activeCell === "modifier" ? "bg-accent/10 text-accent" : "hover:bg-default-100"
            }`}
            onMouseEnter={() => setActiveCell("modifier")}
            onMouseLeave={() => setActiveCell(null)}
          >
            <span className="border border-foreground dark:border-default-400 rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold">
              {modifier === "M" ? "Ⓜ" : "Ⓛ"}
            </span>
          </div>
        )}

        {/* Primary Datum Cell */}
        {primaryDatum && (
          <div
            className={`flex items-center justify-center w-14 ${
              secondaryDatum ? "border-r-2" : ""
            } border-foreground dark:border-default-400 transition-colors cursor-help font-bold ${
              activeCell === "primary" ? "bg-accent/10 text-accent" : "hover:bg-default-100"
            }`}
            onMouseEnter={() => setActiveCell("primary")}
            onMouseLeave={() => setActiveCell(null)}
          >
            {primaryDatum}
          </div>
        )}

        {/* Secondary Datum Cell */}
        {secondaryDatum && (
          <div
            className={`flex items-center justify-center w-14 ${
              tertiaryDatum ? "border-r-2" : ""
            } border-foreground dark:border-default-400 transition-colors cursor-help font-bold ${
              activeCell === "secondary" ? "bg-accent/10 text-accent" : "hover:bg-default-100"
            }`}
            onMouseEnter={() => setActiveCell("secondary")}
            onMouseLeave={() => setActiveCell(null)}
          >
            {secondaryDatum}
          </div>
        )}

        {/* Tertiary Datum Cell */}
        {tertiaryDatum && (
          <div
            className={`flex items-center justify-center w-14 border-foreground dark:border-default-400 transition-colors cursor-help font-bold ${
              activeCell === "tertiary" ? "bg-accent/10 text-accent" : "hover:bg-default-100"
            }`}
            onMouseEnter={() => setActiveCell("tertiary")}
            onMouseLeave={() => setActiveCell(null)}
          >
            {tertiaryDatum}
          </div>
        )}
      </div>

      {/* Explanation Box */}
      <div className="h-16 flex items-center justify-center text-center max-w-md">
        {activeCell ? (
          <p className="text-sm text-accent font-medium leading-snug animate-fade-in">
            {getExplanation(activeCell)}
          </p>
        ) : (
          <p className="text-sm text-default-400 italic">
            Hover over any compartment of the frame to inspect its engineering meaning.
          </p>
        )}
      </div>
    </div>
  );
}
