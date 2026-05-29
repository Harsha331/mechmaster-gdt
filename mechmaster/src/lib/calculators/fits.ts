import { FitInput, FitResult } from "@/types";

// ISO standard limits lookup table (values in microns / μm, 1 μm = 0.001 mm)
// Key format: size_min-size_max (inclusive-exclusive)
interface LimitRange {
  min: number;
  max: number;
}

const holeLimits: Record<string, Record<string, LimitRange>> = {
  H7: {
    "0-3": { min: 0, max: 10 },
    "3-6": { min: 0, max: 12 },
    "6-10": { min: 0, max: 15 },
    "10-18": { min: 0, max: 18 },
    "18-30": { min: 0, max: 21 },
    "30-50": { min: 0, max: 25 },
    "50-80": { min: 0, max: 30 },
    "80-120": { min: 0, max: 35 },
  },
  H8: {
    "0-3": { min: 0, max: 14 },
    "3-6": { min: 0, max: 18 },
    "6-10": { min: 0, max: 22 },
    "10-18": { min: 0, max: 27 },
    "18-30": { min: 0, max: 33 },
    "30-50": { min: 0, max: 39 },
    "50-80": { min: 0, max: 46 },
    "80-120": { min: 0, max: 54 },
  }
};

const shaftLimits: Record<string, Record<string, LimitRange>> = {
  g6: {
    "0-3": { min: -10, max: -2 },
    "3-6": { min: -12, max: -4 },
    "6-10": { min: -14, max: -5 },
    "10-18": { min: -17, max: -6 },
    "18-30": { min: -20, max: -7 },
    "30-50": { min: -25, max: -9 },
    "50-80": { min: -29, max: -10 },
    "80-120": { min: -34, max: -12 },
  },
  h6: {
    "0-3": { min: -6, max: 0 },
    "3-6": { min: -8, max: 0 },
    "6-10": { min: -9, max: 0 },
    "10-18": { min: -11, max: 0 },
    "18-30": { min: -13, max: 0 },
    "30-50": { min: -16, max: 0 },
    "50-80": { min: -19, max: 0 },
    "80-120": { min: -22, max: 0 },
  },
  k6: {
    "0-3": { min: 0, max: 6 },
    "3-6": { min: 1, max: 9 },
    "6-10": { min: 1, max: 10 },
    "10-18": { min: 1, max: 12 },
    "18-30": { min: 2, max: 15 },
    "30-50": { min: 2, max: 18 },
    "50-80": { min: 2, max: 21 },
    "80-120": { min: 3, max: 25 },
  },
  p6: {
    "0-3": { min: 6, max: 12 },
    "3-6": { min: 12, max: 20 },
    "6-10": { min: 15, max: 24 },
    "10-18": { min: 18, max: 29 },
    "18-30": { min: 22, max: 35 },
    "30-50": { min: 26, max: 42 },
    "50-80": { min: 32, max: 51 },
    "80-120": { min: 37, max: 59 },
  }
};

// Size range helper
function getSizeRangeKey(dia: number): string {
  if (dia > 0 && dia <= 3) return "0-3";
  if (dia > 3 && dia <= 6) return "3-6";
  if (dia > 6 && dia <= 10) return "6-10";
  if (dia > 10 && dia <= 18) return "10-18";
  if (dia > 18 && dia <= 30) return "18-30";
  if (dia > 30 && dia <= 50) return "30-50";
  if (dia > 50 && dia <= 80) return "50-80";
  if (dia > 80 && dia <= 120) return "80-120";
  return "30-50"; // Default fallback
}

export function calculateFit(input: FitInput): FitResult {
  const { nominalDiameter, holeDesignation, shaftDesignation } = input;

  const rangeKey = getSizeRangeKey(nominalDiameter);

  // Get hole limits
  const holeClass = holeLimits[holeDesignation] || holeLimits.H7;
  const holeLimitMicrons = holeClass[rangeKey] || { min: 0, max: 25 };

  // Get shaft limits
  const shaftClass = shaftLimits[shaftDesignation] || shaftLimits.h6;
  const shaftLimitMicrons = shaftClass[rangeKey] || { min: -16, max: 0 };

  // Convert microns to mm and add to nominal
  const holeMin = nominalDiameter + holeLimitMicrons.min / 1000;
  const holeMax = nominalDiameter + holeLimitMicrons.max / 1000;

  const shaftMin = nominalDiameter + shaftLimitMicrons.min / 1000;
  const shaftMax = nominalDiameter + shaftLimitMicrons.max / 1000;

  // Clearances
  const maxClearance = holeMax - shaftMin;
  const minClearance = holeMin - shaftMax;

  // Determine fit type
  let fitType: "clearance" | "transition" | "interference" = "clearance";
  if (minClearance > 0) {
    fitType = "clearance";
  } else if (maxClearance < 0) {
    fitType = "interference";
  } else {
    fitType = "transition";
  }

  return {
    holeTolerance: { min: holeMin, max: holeMax },
    shaftTolerance: { min: shaftMin, max: shaftMax },
    maxClearance,
    minClearance,
    fitType,
  };
}
