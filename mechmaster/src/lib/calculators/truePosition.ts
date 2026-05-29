import { TruePositionInput, TruePositionResult } from "@/types";

export function calculateTruePosition(input: TruePositionInput): TruePositionResult {
  const { measuredX, measuredY, nominalX, nominalY, tolerance, featureSize, mmcSize } = input;

  const deltaX = measuredX - nominalX;
  const deltaY = measuredY - nominalY;
  const truePosition = 2 * Math.sqrt(deltaX * deltaX + deltaY * deltaY);

  let bonusTolerance = 0;
  if (featureSize !== undefined && mmcSize !== undefined) {
    // For internal features (holes), size increases from MMC, so bonus is actual - MMC
    // For external features (pins), size decreases from MMC, so bonus is MMC - actual
    // We can assume internal feature (hole) is default, but let's check direction:
    // If featureSize > mmcSize and it's a hole, bonus is featureSize - mmcSize.
    // If it's a pin, MMC is the larger size, so bonus is mmcSize - featureSize.
    // In our MMC calculator logic, we can inspect both directions or define it clearly:
    // Let's implement it for both hole and shaft by checking if featureSize > mmcSize.
    // Standard rule: Bonus = |Actual - MMC| if departing towards LMC.
    // For a hole: MMC is smallest size. Departure is actual - MMC.
    // For a pin: MMC is largest size. Departure is MMC - actual.
    // So: |actual - MMC| is always the absolute departure towards LMC.
    bonusTolerance = Math.max(0, Math.abs(featureSize - mmcSize));
  }

  const totalTolerance = tolerance + bonusTolerance;
  const withinTolerance = truePosition <= totalTolerance;

  return {
    deltaX,
    deltaY,
    truePosition,
    withinTolerance,
    bonusTolerance,
    totalTolerance,
  };
}
