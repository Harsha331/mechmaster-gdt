import { GDTFundamental } from "@/types";

export const fundamentalsData: GDTFundamental[] = [
  {
    id: "what-is-gdandt",
    slug: "what-is-gdandt",
    title: "Introduction to GD&T",
    definition: "Geometric Dimensioning and Tolerancing (GD&T) is a standardized symbolic language used on engineering drawings and 3D CAD models to define the allowable variation of geometric features.",
    engineeringExplanation: "GD&T defines the nominal (theoretically perfect) geometry of parts, and how much variation is allowed in their form, orientation, location, and runout. Unlike traditional coordinate dimensioning, which is based on plus/minus rectangular tolerances, GD&T focuses on the function and relationship of features. It uses a set of 14 symbols, modifiers, and datum systems governed by standard organizations: ASME Y14.5 in North America and ISO GPS (Geometrical Product Specifications) globally. By specifying tolerances based on how the part fits and functions in the final assembly, GD&T allows for wider manufacturing tolerances while guaranteeing assembly.",
    industryUsage: "Used across aerospace, automotive, medical device, and consumer electronics industries. Any precision manufacturing facility that works with CNC machining, injection molding, sheet metal fabrication, and quality inspection (CMM) relies on GD&T to ensure that parts designed in one country can be manufactured in another and assemble perfectly.",
    manufacturingImportance: "Ensures parts match their functional requirements. It protects manufacturers from over-tolerancing (specifying tolerances tighter than necessary), which increases manufacturing costs exponentially. By using concepts like Maximum Material Condition (MMC), manufacturers get 'bonus tolerances' when the size of a feature departs from its limit, saving scrap parts that are functional but outside coordinate limits.",
    inspectionMethod: "Inspected using CMMs (Coordinate Measuring Machines), optical comparators, surface plates with height gauges, go/no-go gauges, and specialized metrology software. GD&T provides unambiguous definitions of tolerance zones, making it clear how the part must be fixtured (held against datums) and measured during quality control.",
    commonMistakes: [
      "Specifying GD&T controls without establishing a valid Datum Reference Frame (DRF).",
      "Treating GD&T symbols as decorative rather than functional controls.",
      "Not understanding the difference between ASME Y14.5 and ISO GPS, which have different default rules (e.g., Rule #1 / Envelope Principle)."
    ],
    keyPoints: [
      "GD&T is a functional dimensioning language.",
      "Governed by ASME Y14.5 and ISO GPS standards.",
      "Saves manufacturing costs by providing functional tolerance zones (often cylindrical instead of square).",
      "Eliminates ambiguity in drawing interpretation and inspection."
    ],
    relatedTopics: ["traditional-vs-gdandt", "feature-of-size", "datum-concept"],
    order: 1
  },
  {
    id: "traditional-vs-gdandt",
    slug: "traditional-vs-gdandt",
    title: "Coordinate vs. Geometric Tolerancing",
    definition: "Coordinate tolerancing defines linear distances in X, Y, and Z axes with plus/minus tolerances, whereas GD&T defines 3D geometric tolerance zones (cylindrical, spherical, or between parallel planes) relative to a Datum Reference Frame.",
    engineeringExplanation: "Traditional coordinate tolerancing creates square or rectangular tolerance zones. For instance, a hole located at X=50±0.1 and Y=50±0.1 has a square tolerance zone of 0.2 x 0.2 mm. If the hole is drilled exactly at the diagonal limit (X=50.1, Y=50.1), it is √2 times further from the center (0.14 mm), which has a total deviation of 0.28 mm. This corner zone is 57% larger than the square area. If the mating part is circular, the corners are functional but are rejected under coordinate tolerancing. GD&T position tolerance solves this by specifying a cylindrical tolerance zone (e.g., ⌀0.28). This allows 57% more tolerance area for manufacturing while ensuring that a circular pin will still fit into the hole, without sacrificing assembly quality.",
    industryUsage: "Almost all modern engineering drawings use a hybrid approach where linear dimensions of features of size (shaft diameters, block widths) use plus/minus tolerances, but their location, orientation, and form are controlled using GD&T.",
    manufacturingImportance: "Coordinate tolerancing suffers from tolerance accumulation (stack-up) and lacks coordinate origin definition (which face is measured first). GD&T eliminates these problems, resulting in a 57% increase in placement tolerance for round holes and preventing assembly failure from stack-up.",
    inspectionMethod: "Coordinate measurements are done with calipers or micrometers but cannot isolate form or orientation errors. GD&T inspects location relative to specified datums, aligning the inspector's coordinate system with the physical datum surfaces.",
    commonMistakes: [
      "Using coordinate tolerancing for holes that must align in a high-precision assembly.",
      "Assuming a square tolerance zone is always safer than a cylindrical zone.",
      "Failing to account for the angular deviation that is permitted by simple coordinate tolerances."
    ],
    keyPoints: [
      "Coordinate tolerancing results in square/rectangular tolerance zones.",
      "GD&T allows cylindrical tolerance zones, offering 57% more manufacturing area.",
      "Coordinate dimensioning leads to assembly stack-up issues and measurement ambiguity."
    ],
    relatedTopics: ["what-is-gdandt", "feature-of-size", "basic-dimensions"],
    order: 2
  },
  {
    id: "feature-of-size",
    slug: "feature-of-size",
    title: "Feature vs. Feature of Size (FOS)",
    definition: "A feature is any physical portion of a part (like a flat surface or edge), whereas a Feature of Size (FOS) is a geometric shape (cylindrical, spherical, or two opposing parallel surfaces) that is associated with a size dimension.",
    engineeringExplanation: "Features of Size are critical in GD&T because they contain material conditions (Maximum Material Condition, MMC, and Least Material Condition, LMC) and possess an axis or center plane. A flat plate has features (its surfaces), but the plate thickness is a Feature of Size because it consists of two opposing parallel flat surfaces controlled by a single dimension. A hole is an internal cylindrical Feature of Size; a pin is an external cylindrical Feature of Size. Under ASME Y14.5, Rule #1 (the Envelope Principle) dictates that for a Feature of Size, the limits of size control the variation in form. Meaning, a shaft at maximum size must be perfectly straight (perfect form at MMC). Non-features of size (like a radius, chamfer, or single flat surface) do not have an axis or center plane and cannot accept MMC/LMC modifiers.",
    industryUsage: "Crucial for calculating clearances, interferences, and fit tolerances. Used to design mating pins and holes, slots and tabs, and to determine when 'bonus tolerance' can be applied to location or orientation controls.",
    manufacturingImportance: "Understanding FOS allows machinists to predict how tool wear affects the final assembly. For instance, as a drill bit wears down, the hole size decreases towards its MMC limit, reducing clearance. Machinists can target the LMC limit to maximize tool life.",
    inspectionMethod: "A Feature of Size is measured with micrometers or calipers to check its local size limits, and inspected with go/no-go gauges (which represent the envelope of perfect form at MMC) to verify fit.",
    commonMistakes: [
      "Applying MMC (Ⓜ) modifiers to a non-feature of size (like a flat surface or a chamfer).",
      "Forgetting Rule #1: a feature of size must have perfect form at maximum material condition (ASME).",
      "Using local measurements (like caliper points) to determine if a bent shaft fits into its mating part."
    ],
    keyPoints: [
      "Features of Size have opposed points, center axes, or center planes.",
      "Only Features of Size can accept MMC/LMC modifiers.",
      "ASME Rule #1 requires perfect form at MMC for Features of Size."
    ],
    relatedTopics: ["what-is-gdandt", "traditional-vs-gdandt", "basic-dimensions"],
    order: 3
  },
  {
    id: "datum-concept",
    slug: "datum-concept",
    title: "The Datum System & 3-2-1 Principle",
    definition: "A datum is a theoretically exact point, axis, or plane from which measurements are referenced. The 3-2-1 principle is a method used to physically locate and fixture a part relative to a Datum Reference Frame.",
    engineeringExplanation: "To manufacture or inspect a part, we must hold it steady. In a three-dimensional space, a free object has 6 degrees of freedom (DOF): 3 translational (X, Y, Z axes) and 3 rotational (U, V, W rotation around axes). The 3-2-1 locating principle uses a minimum of 6 contact points to constrain all 6 degrees of freedom: 3 points on a primary datum plane (constraining 1 translation and 2 rotations, e.g., Z, U, V), 2 points on a secondary datum plane (constraining 1 translation and 1 rotation, e.g., X, W), and 1 point on a tertiary datum plane (constraining the final translation, e.g., Y). Physical features of a part that contact the fixture are called 'datum features', while the perfect theoretical planes of the fixture are the 'datums'. Together they establish the Datum Reference Frame (DRF), which is the coordinate system for all drawing measurements.",
    industryUsage: "Applied when designing inspection fixtures, CNC machining setups, coordinate measuring machine (CMM) programs, and welding jigs. Every drawing must have a clear Datum Reference Frame so that engineering, manufacturing, and inspection all measure from the exact same surfaces.",
    manufacturingImportance: "Ensures repeatability. Without a datum system, a machinist might fixture the part from the left face, while the inspector fixtures it from the right face. If the part is slightly tapered, they will get different measurement results, leading to disputes and rejected parts.",
    inspectionMethod: "Physical datum features are clamped onto the precision ground surfaces of an inspection fixture or aligned in CMM software using a alignment procedure (e.g., plane-line-point alignment, which mirrors the 3-2-1 principle).",
    commonMistakes: [
      "Selecting datum features that are too small, rough, or unstable to serve as primary references.",
      "Specifying secondary or tertiary datums that are not perpendicular to the primary datum.",
      "Not distinguishing between the physical datum feature (the part surface) and the theoretical datum (the perfect fixture plane)."
    ],
    keyPoints: [
      "Datums are theoretically perfect reference points, lines, or planes.",
      "The 3-2-1 principle uses 6 contact points to fully constrain a part's 6 degrees of freedom.",
      "Establishing a Datum Reference Frame (DRF) is mandatory for repeatable measurements."
    ],
    relatedTopics: ["degrees-of-freedom", "what-is-gdandt", "basic-dimensions"],
    order: 4
  },
  {
    id: "degrees-of-freedom",
    slug: "degrees-of-freedom",
    title: "Degrees of Freedom & DRF",
    definition: "Degrees of Freedom (DOF) refer to the six independent translations and rotations that describe a rigid body's motion in 3D space, which are systematically constrained by the Datum Reference Frame (DRF).",
    engineeringExplanation: "Every tolerance zone has a shape, size, orientation, and location. To control location and orientation, the tolerance zone must be locked relative to the Datum Reference Frame. The DRF is constructed of three mutually perpendicular planes. When a datum feature is referenced in a Feature Control Frame, it restricts specific degrees of freedom. A primary datum feature (A) restricts 3 DOFs (1 translation, 2 rotations). A secondary datum feature (B) restricts 2 DOFs (1 translation, 1 rotation). A tertiary datum feature (C) restricts the remaining 1 DOF (1 translation). In some cases, a part doesn't need all 6 DOFs constrained. For example, a round plate controlled with a symmetric hole pattern only needs to constrain 5 DOFs (leaving rotation around the plate center open). The order in which datums are specified in the Feature Control Frame (Primary | Secondary | Tertiary) is critical because it determines which datum restricts which DOF.",
    industryUsage: "Used to model assembly constraints, kinematic mounts, aerospace fixturing, and high-precision automation equipment. CMM operators program the software alignment by selecting datums in the exact order specified in the Feature Control Frame.",
    manufacturingImportance: "Determines the machining sequence. The primary datum should be machined first (to establish the main setup plane), followed by the secondary and tertiary datums. All subsequent features are machined in the same setup to minimize error stacking.",
    inspectionMethod: "Verified by fixturing the part in a CMM, removing DOFs in software mathematically or physically using high-precision clamps and pins (e.g., standard fixture balls or pin slots).",
    commonMistakes: [
      "Reversing the order of datums in the Feature Control Frame (e.g., putting B as primary when A was designed as primary).",
      "Using a cylinder as a secondary datum but not specifying a tertiary datum to stop rotation around its axis when location is critical.",
      "Assuming that all 6 degrees of freedom must always be constrained for every feature."
    ],
    keyPoints: [
      "Rigid bodies in 3D space have 3 translational and 3 rotational degrees of freedom.",
      "The order of datums in the Feature Control Frame determines the constraint sequence.",
      "Only lock the degrees of freedom required for the feature's function."
    ],
    relatedTopics: ["datum-concept", "what-is-gdandt", "basic-dimensions"],
    order: 5
  },
  {
    id: "basic-dimensions",
    slug: "basic-dimensions",
    title: "Basic Dimensions",
    definition: "A basic dimension is a numerical value that describes the theoretically exact size, profile, orientation, or location of a feature or datum target, designated by a rectangle surrounding the dimension value.",
    engineeringExplanation: "Unlike standard dimensions, which have tolerance limits (e.g., 50.0 ±0.2), basic dimensions have zero tolerance on their own. They specify the theoretically perfect target location (the 'true position') or geometry of a feature. The allowable variation from this perfect basic dimension is specified inside the Feature Control Frame (FCF). For example, a hole's center might be located using basic dimensions X=50 and Y=50. The FCF then states that the hole's center must lie within a cylindrical tolerance zone of ⌀0.1, centered at the basic coordinate (50, 50). This separates the nominal location from the allowable variation. In CAD models, basic dimensions are the exact dimensions in the CAD database, and tolerances are applied relative to them.",
    industryUsage: "Standard practice in all modern engineering drawings using GD&T. Essential when applying position tolerance, profile of surface, angularity, and profile of a line controls.",
    manufacturingImportance: "Tells the programmer or machinist the exact target coordinates for CNC tool paths. It simplifies machining setups because there is no 'plus/minus tolerance' to split; the machinist targets the basic dimension directly.",
    inspectionMethod: "Inspectors input the basic dimensions into CMM coordinates as the nominal target, and the CMM measures the deviation of the physical feature from this nominal position to calculate the GD&T value.",
    commonMistakes: [
      "Adding a standard plus/minus tolerance to a basic dimension.",
      "Omitting basic dimensions when locating features controlled by position tolerance (making it impossible to calculate the true position).",
      "Putting a box around a dimension that is not associated with a GD&T control (which is technically invalid)."
    ],
    keyPoints: [
      "Basic dimensions represent theoretically perfect values and are enclosed in a box.",
      "Basic dimensions do not have tolerances; the tolerance is specified in a Feature Control Frame.",
      "Used to define the true position, exact angle, or nominal profile."
    ],
    relatedTopics: ["what-is-gdandt", "traditional-vs-gdandt", "degrees-of-freedom"],
    order: 6
  }
];
