import { MaterialCondition } from "@/types";

export const materialConditionsData: MaterialCondition[] = [
  {
    id: "mmc",
    name: "Maximum Material Condition",
    abbreviation: "MMC",
    symbol: "Ⓜ",
    definition: "Maximum Material Condition (MMC) is the state of a feature of size wherein it contains the maximum amount of material within its prescribed limits of size.",
    explanation: "For an internal feature of size (like a hole or a slot), MMC is its smallest size (e.g., if a hole is ⌀10.0 +0.2/-0.0, the MMC size is ⌀10.0 because it leaves the most metal in the part). For an external feature of size (like a pin or shaft), MMC is its largest size (e.g., if a shaft is ⌀10.0 +0.0/-0.2, the MMC size is ⌀10.0 because it contains the most metal). In GD&T, referencing MMC (Ⓜ) in the Feature Control Frame allows for 'bonus tolerance'. As the physical feature of size departs from its MMC size towards its Least Material Condition (LMC) size, the difference is added directly to the allowable geometric tolerance, creating a larger tolerance zone for manufacturing.",
    formula: "Bonus Tolerance = |Actual Size - MMC Size|\nTotal Tolerance = Base Tolerance + Bonus Tolerance",
    examples: [
      {
        title: "Internal Feature (Hole) Location at MMC",
        given: {
          "Hole Nominal Limit": "⌀10.00 to ⌀10.20",
          "MMC Size": "⌀10.00",
          "Specified Position Tolerance": "⌀0.10 at MMC",
          "Actual Measured Hole Size": "⌀10.15"
        },
        steps: [
          "Determine the departure from MMC: Actual Size (10.15) - MMC Size (10.00) = 0.15 mm.",
          "Calculate Bonus Tolerance: Since it is an internal feature, the bonus is exactly equal to the departure = 0.15 mm.",
          "Calculate Total Position Tolerance: Specified Tolerance (0.10) + Bonus Tolerance (0.15) = 0.25 mm."
        ],
        result: "The actual allowed position tolerance at ⌀10.15 is ⌀0.25 mm instead of the base ⌀0.10 mm."
      },
      {
        title: "External Feature (Shaft) Perpendicularity at MMC",
        given: {
          "Shaft Nominal Limit": "⌀19.80 to ⌀20.00",
          "MMC Size": "⌀20.00",
          "Specified Perpendicularity": "0.05 at MMC",
          "Actual Measured Shaft Size": "⌀19.85"
        },
        steps: [
          "Determine the departure from MMC: MMC Size (20.00) - Actual Size (19.85) = 0.15 mm.",
          "Calculate Bonus Tolerance: Since it is an external feature, the bonus is exactly equal to the departure = 0.15 mm.",
          "Calculate Total Perpendicularity Tolerance: Specified Tolerance (0.05) + Bonus Tolerance (0.15) = 0.20 mm."
        ],
        result: "The actual allowed perpendicularity tolerance at ⌀19.85 is 0.20 mm instead of the base 0.05 mm."
      }
    ],
    inspectionScenarios: [
      "Allows the use of physical functional 'go' gauges. Instead of measuring X/Y coordinates of a hole pattern, a gauge is built with pins set at Virtual Condition (virtual size = MMC size - geometric tolerance for holes). If the part slides onto the gauge pins, it passes.",
      "CMM inspection calculations dynamically compute the bonus tolerance based on the measured diameter of each individual hole and add it to the position evaluation."
    ],
    gaugeDesign: "For an internal feature (hole): virtual condition pin diameter = MMC hole size - specified geometric tolerance at MMC. For an external feature (pin/shaft): virtual condition ring gauge hole diameter = MMC pin size + specified geometric tolerance at MMC."
  },
  {
    id: "lmc",
    name: "Least Material Condition",
    abbreviation: "LMC",
    symbol: "Ⓛ",
    definition: "Least Material Condition (LMC) is the state of a feature of size wherein it contains the minimum amount of material within its prescribed limits of size.",
    explanation: "For an internal feature (like a hole), LMC is its largest size (⌀10.20), containing the least metal. For an external feature (like a shaft), LMC is its smallest size (⌀19.80). Referencing LMC (Ⓛ) in a Feature Control Frame is used when maintaining minimum wall thickness or preventing breakout of material is critical (such as in castings, engine block ports, hydraulic valves near edges). Similar to MMC, LMC allows for bonus tolerance. As the feature size departs from LMC towards MMC, bonus tolerance is gained.",
    formula: "Bonus Tolerance = |Actual Size - LMC Size|\nTotal Tolerance = Base Tolerance + Bonus Tolerance",
    examples: [
      {
        title: "Minimum Wall Thickness Control (Hole Location)",
        given: {
          "Hole Limit": "⌀8.00 to ⌀8.30",
          "LMC Size": "⌀8.30",
          "Specified Position Tolerance": "⌀0.20 at LMC",
          "Actual Measured Hole Size": "⌀8.05"
        },
        steps: [
          "Determine the departure from LMC: LMC Size (8.30) - Actual Size (8.05) = 0.25 mm.",
          "Calculate Bonus Tolerance: The bonus is equal to the departure = 0.25 mm.",
          "Calculate Total Position Tolerance: Specified Tolerance (0.20) + Bonus Tolerance (0.25) = 0.45 mm."
        ],
        result: "At ⌀8.05, the total position tolerance is ⌀0.45 mm. The wall thickness is still guaranteed because the smaller hole size offset protects the minimum metal boundary."
      }
    ],
    inspectionScenarios: [
      "Inspected mostly via CMM or optical scanner. Physical functional gauges for LMC are difficult to design because they require spring-loaded pins to detect minimum material boundaries, making them rare and expensive.",
      "Frequently used on machined casting walls, plastic injection parts, and aerospace ribs to guarantee structural strength."
    ],
    gaugeDesign: "For internal feature (hole): LMC virtual condition boundary size = LMC hole size + geometric tolerance. For external feature (pin): LMC virtual condition boundary size = LMC pin size - geometric tolerance."
  },
  {
    id: "rfs",
    name: "Regardless of Feature Size",
    abbreviation: "RFS",
    symbol: "S (historical)",
    definition: "Regardless of Feature Size (RFS) is a condition where the specified geometric tolerance is fixed at the value on the drawing, regardless of the actual manufactured size of the feature.",
    explanation: "Under ASME Y14.5, RFS is the default condition for all geometric tolerances unless a modifier like MMC (Ⓜ) or LMC (Ⓛ) is explicitly specified. (Historically, a circled 'S' was used, but this is obsolete and omitted in modern standards). RFS means no bonus tolerance is allowed. Whether a hole is made at its smallest size, largest size, or anywhere in between, the location or orientation tolerance remains exactly the same. RFS is critical for high-speed rotating parts where balance is important, or press fits where alignment must be exact and independent of size variation.",
    formula: "Total Tolerance = Base Specified Tolerance (No Bonus Allowed)",
    examples: [
      {
        title: "Gear Shaft Balance Control",
        given: {
          "Shaft Diameter": "⌀30.00 ±0.05",
          "Specified Position (RFS)": "⌀0.02 relative to Datum Axis A",
          "Actual Measured Shaft Size": "⌀30.04"
        },
        steps: [
          "Confirm RFS condition: Since no modifier is present, RFS is active.",
          "Bonus Tolerance is 0.00 mm.",
          "Total allowed position tolerance remains exactly ⌀0.02 mm."
        ],
        result: "The allowed position tolerance is strictly ⌀0.02 mm, ensuring eccentricity is kept extremely low for balancing."
      }
    ],
    inspectionScenarios: [
      "Cannot use fixed-pin functional gauges. Inspection requires measuring instrument setups that adjust to the feature size (like expanding mandrels, spring-loaded chucks, or custom alignment fixtures) or direct CMM measurements.",
      "Commonly applied to coaxiality, symmetry, runout, and high-precision orientation controls."
    ],
    gaugeDesign: "Functional gauges cannot be used. Inspection requires variable instruments that contact the feature surface at all sizes, centering it relative to the datum axis."
  }
];
