import { StackUpDimension, StackUpResult } from "@/types";

export function calculateStackUp(dimensions: StackUpDimension[]): StackUpResult {
  let nominalGap = 0;
  
  let worstCaseMax = 0;
  let worstCaseMin = 0;
  
  let rssToleranceSquared = 0;

  dimensions.forEach((dim) => {
    const { nominal, tolerancePlus, toleranceMinus, direction } = dim;
    
    // Average tolerance (half of total tolerance range) for RSS statistical sum
    const tolRange = (tolerancePlus + toleranceMinus) / 2;
    rssToleranceSquared += tolRange * tolRange;

    if (direction === "positive") {
      nominalGap += nominal;
      worstCaseMax += (nominal + tolerancePlus);
      worstCaseMin += (nominal - toleranceMinus);
    } else {
      nominalGap -= nominal;
      // Subtracting negative direction boundaries:
      // Max gap is when positive is max and negative is min
      worstCaseMax -= (nominal - toleranceMinus);
      // Min gap is when positive is min and negative is max
      worstCaseMin -= (nominal + tolerancePlus);
    }
  });

  const rssTolerance = Math.sqrt(rssToleranceSquared);
  const rssMax = nominalGap + rssTolerance;
  const rssMin = nominalGap - rssTolerance;

  return {
    nominalGap,
    worstCaseMax,
    worstCaseMin,
    rssMax,
    rssMin,
  };
}
