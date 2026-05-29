import { MMCBonusInput, MMCBonusResult } from "@/types";

export function calculateMMCBonus(input: MMCBonusInput): MMCBonusResult {
  const { featureActualSize, mmcSize, geometricTolerance } = input;

  const departure = Math.max(0, Math.abs(featureActualSize - mmcSize));
  const bonusTolerance = departure;
  const totalTolerance = geometricTolerance + bonusTolerance;

  return {
    departure,
    bonusTolerance,
    totalTolerance,
  };
}
