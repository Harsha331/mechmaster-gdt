"use client";

interface GDTSymbolProps {
  symbolName: string;
  size?: number;
  className?: string;
}

export function GDTSymbol({ symbolName, size = 24, className = "text-foreground" }: GDTSymbolProps) {
  const normName = symbolName.toLowerCase();

  // Render SVG paths for the 10 GD&T symbols
  switch (normName) {
    case "flatness":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <polygon points="10,26 18,14 34,14 26,26" />
        </svg>
      );
    case "straightness":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <line x1="8" y1="20" x2="32" y2="20" />
        </svg>
      );
    case "circularity":
    case "roundness":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <circle cx="20" cy="20" r="12" />
        </svg>
      );
    case "cylindricity":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <circle cx="20" cy="20" r="10" />
          <line x1="8" y1="8" x2="32" y2="32" strokeWidth="1.5" />
          <line x1="8" y1="32" x2="32" y2="8" strokeWidth="1.5" />
        </svg>
      );
    case "perpendicularity":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <line x1="8" y1="30" x2="32" y2="30" />
          <line x1="20" y1="30" x2="20" y2="10" />
        </svg>
      );
    case "parallelism":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <line x1="14" y1="30" x2="26" y2="10" />
          <line x1="22" y1="30" x2="34" y2="10" />
        </svg>
      );
    case "angularity":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <line x1="8" y1="30" x2="32" y2="30" />
          <line x1="12" y1="30" x2="28" y2="10" />
        </svg>
      );
    case "position":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <circle cx="20" cy="20" r="10" />
          <line x1="20" y1="6" x2="20" y2="34" />
          <line x1="6" y1="20" x2="34" y2="20" />
        </svg>
      );
    case "profile-of-surface":
    case "profile of surface":
    case "profile of a surface":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <path d="M8,26 C12,12 28,12 32,26" />
          <line x1="8" y1="26" x2="32" y2="26" strokeWidth="1.5" />
        </svg>
      );
    case "circular-runout":
    case "circular runout":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <line x1="12" y1="28" x2="28" y2="12" />
          <polyline points="20,12 28,12 28,20" />
        </svg>
      );
    default:
      // Return character fallback wrapped in standard text SVG
      return (
        <span className={`text-xl font-mono ${className}`}>
          {symbolName}
        </span>
      );
  }
}
