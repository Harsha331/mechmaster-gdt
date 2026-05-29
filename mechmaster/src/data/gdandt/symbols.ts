import { GDTSymbol } from "@/types";

export const symbolsData: GDTSymbol[] = [
  {
    id: "flatness",
    slug: "flatness",
    name: "Flatness",
    category: "form",
    symbol: "⏥",
    svgPath: "M5,20 L15,8 L35,8 L25,20 Z",
    meaning: "Flatness controls the variation of a surface relative to an ideal flat plane. It specifies that all surface elements must lie within a tolerance zone defined by two parallel planes.",
    application: "Used on sealing surfaces (like cylinder heads, oil pans, valve blocks), mating surfaces that require structural stability, and datum features to establish a stable reference plane.",
    whenToUse: [
      "When a flat surface needs a tight seal (often with a gasket).",
      "When a surface is used as a primary datum and needs to be stable (not rock).",
      "To control waviness or warping on thin sheets of metal."
    ],
    whenNotToUse: [
      "Do not use flatness to control the thickness of a plate (use simple size dimensions).",
      "Do not reference datums in the flatness control frame (form tolerances cannot have datums)."
    ],
    toleranceZone: "Two parallel planes separated by the specified tolerance value. The entire physical surface must lie between these two planes.",
    datumRequired: false,
    drawingExample: "A flatness control of 0.05 mm is applied to the bottom surface of a manifold. FCF looks like: [ ⏥ | 0.05 ]",
    inspectionMethod: "Inspected using a surface plate and dial indicator, a CMM (Coordinate Measuring Machine) that probes multiple points to calculate peak-to-valley distance, or optical interferometry for very high precision surfaces.",
    manufacturingExample: "Achieved via surface grinding, milling, double-disk grinding, or lapping operations.",
    asmeReference: "ASME Y14.5-2018 Section 8.4.2",
    isoReference: "ISO 1101 Flatness",
    relatedSymbols: ["straightness", "parallelism", "profile-of-surface"]
  },
  {
    id: "straightness",
    slug: "straightness",
    name: "Straightness",
    category: "form",
    symbol: "⎯",
    svgPath: "M5,15 L35,15",
    meaning: "Straightness controls the variation of a line element on a surface, or the axis of a cylinder. In surface straightness, all elements along a specified line must lie between two parallel lines. In axis straightness, the derived median line of the feature must lie within a cylindrical tolerance zone.",
    application: "Used on shafts, pins, rods, hydraulic cylinders, and columns. Axis straightness is commonly used with Maximum Material Condition (MMC) to control assembly fit (Rule #1 override).",
    whenToUse: [
      "On a long cylinder (like a shaft) to ensure it does not bend and bind in its bearing.",
      "On the line elements of a cylinder to prevent localized high spots.",
      "With MMC (Ⓜ) to guarantee that a pin fits inside a hole."
    ],
    whenNotToUse: [
      "Do not use surface straightness if you want to control the entire 3D surface form (use flatness or cylindricity instead).",
      "Do not reference a datum in the Feature Control Frame."
    ],
    toleranceZone: "For surface elements: two parallel lines separated by the tolerance. For axis straightness: a cylinder of the specified diameter.",
    datumRequired: false,
    drawingExample: "A straightness control of ⌀0.1 at MMC is applied to the axis of a pin. FCF looks like: [ ⎯ | ⌀0.1 Ⓜ ]",
    inspectionMethod: "Surface straightness is inspected on a surface plate with a dial indicator. Axis straightness is inspected using a go/no-go functional sleeve gauge (at MMC) or a CMM measuring circles along the length and calculating axis deviation.",
    manufacturingExample: "Achieved using centreless grinding, lathe turning, or wire straightening operations.",
    asmeReference: "ASME Y14.5-2018 Section 8.4.1",
    isoReference: "ISO 1101 Straightness",
    relatedSymbols: ["flatness", "cylindricity", "circularity"]
  },
  {
    id: "circularity",
    slug: "circularity",
    name: "Circularity",
    category: "form",
    symbol: "⌓",
    svgPath: "M20,5 A15,15 0 1,1 19.9,5 Z",
    meaning: "Circularity (also called roundness) controls the 2D circular shape of a feature of revolution (cylinder, cone, sphere). It requires that at any cross-section perpendicular to the axis, all points on the surface must lie between two concentric circles.",
    application: "Used on bearing journals, shafts, valve pins, pistons, and rotating parts to ensure even wear, smooth rotation, and prevent vibration or fluid leakage.",
    whenToUse: [
      "To control the roundness of rotating shafts to prevent bearing failure.",
      "On pipes or tubes that must be clamped or connected without leaking."
    ],
    whenNotToUse: [
      "Do not use circularity if you need to control the entire 3D shape of a cylinder including its taper or straightness (use cylindricity instead).",
      "Do not reference datums."
    ],
    toleranceZone: "Two concentric circles in a 2D plane separated radially by the tolerance value. Every cross-section is checked independently.",
    datumRequired: false,
    drawingExample: "A circularity control of 0.03 mm is applied to a shaft. FCF looks like: [ ⌓ | 0.03 ]",
    inspectionMethod: "Inspected using a roundness tester (spindle-type instrument), a V-block with a dial indicator (though this can miss certain lobing patterns), or CMM circle measurements.",
    manufacturingExample: "Achieved via cylindrical grinding, precision lathe turning, or honing.",
    asmeReference: "ASME Y14.5-2018 Section 8.4.3",
    isoReference: "ISO 1101 Circularity",
    relatedSymbols: ["cylindricity", "straightness", "circular-runout"]
  },
  {
    id: "cylindricity",
    slug: "cylindricity",
    name: "Cylindricity",
    category: "form",
    symbol: "⌭",
    svgPath: "M10,5 L30,5 A10,5 0 0,1 30,15 L10,15 A10,5 0 0,1 10,5 Z",
    meaning: "Cylindricity controls the 3D surface form of a cylinder. It requires that all points on the surface must lie between two coaxial cylinders separated by the tolerance value.",
    application: "Used on high-precision pins, hydraulic plungers, engine cylinders, engine pistons, and spindle shafts where roundness, straightness, and taper must be tightly controlled together.",
    whenToUse: [
      "On critical hydraulic valves where any taper or barrel shape would cause pressure loss or sticking.",
      "On high-speed motor shafts to ensure perfect balance and alignment inside bearings."
    ],
    whenNotToUse: [
      "Do not use cylindricity if a simpler control (like circularity and straightness separately) is cheaper and sufficient.",
      "Do not use on non-cylindrical parts."
    ],
    toleranceZone: "The 3D space between two coaxial cylinders whose radial distance is equal to the tolerance value.",
    datumRequired: false,
    drawingExample: "A cylindricity control of 0.02 mm is applied to a piston pin. FCF looks like: [ ⌭ | 0.02 ]",
    inspectionMethod: "Inspected using a high-precision roundness tester with vertical travel to measure multiple sections, or a specialized 3D CMM scan.",
    manufacturingExample: "Achieved via precision centerless grinding, lapping, or honing.",
    asmeReference: "ASME Y14.5-2018 Section 8.4.4",
    isoReference: "ISO 1101 Cylindricity",
    relatedSymbols: ["circularity", "straightness", "total-runout"]
  },
  {
    id: "perpendicularity",
    slug: "perpendicularity",
    name: "Perpendicularity",
    category: "orientation",
    symbol: "⏛",
    svgPath: "M5,20 L35,20 M20,20 L20,5",
    meaning: "Perpendicularity controls how close a surface, line element, or axis is to a 90-degree angle relative to one or more datum references.",
    application: "Used on mounting brackets, columns, flat faces of gear shafts, housing covers, and cylinders that press-fit into flat plates.",
    whenToUse: [
      "On the face of a gear to ensure it mounts square to the shaft axis.",
      "On a pin axis to ensure it stands upright from a base plate so it aligns with the mating part."
    ],
    whenNotToUse: [
      "Do not use without referencing at least one datum.",
      "Do not use perpendicularity if the nominal angle is not 90 degrees (use angularity instead)."
    ],
    toleranceZone: "For flat surfaces: the space between two parallel planes perpendicular to the datum. For axes: a cylindrical zone perpendicular to the datum.",
    datumRequired: true,
    drawingExample: "A perpendicularity control of 0.08 mm is applied to a side face relative to Datum A. FCF: [ ⏛ | 0.08 | A ]",
    inspectionMethod: "Inspected using a squareness comparator on a surface plate, a coordinate measuring machine (probing base datum first, then side face), or cylindrical square gauges.",
    manufacturingExample: "Achieved via squaring cuts on a mill, surface grinding, or fixtured lathe work.",
    asmeReference: "ASME Y14.5-2018 Section 9.4.2",
    isoReference: "ISO 1101 Perpendicularity",
    relatedSymbols: ["parallelism", "angularity", "position"]
  },
  {
    id: "parallelism",
    slug: "parallelism",
    name: "Parallelism",
    category: "orientation",
    symbol: "∥",
    svgPath: "M10,20 L25,5 M18,20 L33,5",
    meaning: "Parallelism controls how close a surface, axis, or line element is to being parallel (0 degrees) to one or more datum references.",
    application: "Used on support blocks, parallel plates, rails, sliding guides, and spacer washers to ensure uniform gap and smooth linear motion.",
    whenToUse: [
      "On parallel faces of a sliding keyway to prevent jamming.",
      "On a spacer ring to ensure both faces are parallel, preventing angular misalignment when clamped."
    ],
    whenNotToUse: [
      "Do not use parallelism when flatness of a single face is all that is required.",
      "Do not use without datums."
    ],
    toleranceZone: "The space between two parallel planes parallel to the datum plane, separated by the tolerance distance.",
    datumRequired: true,
    drawingExample: "A parallelism control of 0.05 mm is applied to the top surface relative to bottom Datum B. FCF: [ ∥ | 0.05 | B ]",
    inspectionMethod: "Measured on a surface plate by resting the datum feature on the plate and sweeping a dial indicator across the top surface, or using a CMM.",
    manufacturingExample: "Achieved via double-disk grinding, milling in a precision vise, or lapping.",
    asmeReference: "ASME Y14.5-2018 Section 9.4.1",
    isoReference: "ISO 1101 Parallelism",
    relatedSymbols: ["perpendicularity", "angularity", "flatness"]
  },
  {
    id: "angularity",
    slug: "angularity",
    name: "Angularity",
    category: "orientation",
    symbol: "∠",
    svgPath: "M10,20 L30,20 M10,20 L25,5",
    meaning: "Angularity controls the orientation of a surface, axis, or center plane at any specified angle (other than 90° or 0°) relative to a datum reference.",
    application: "Used on chamfers, tapered shafts, V-blocks, wedges, turbine blades, and angled mounting pads.",
    whenToUse: [
      "On angled faces of mechanical slides to ensure proper contact and sliding friction.",
      "On intake manifolds to ensure carburetor or fuel system mounts at the correct angle."
    ],
    whenNotToUse: [
      "Do not use without basic dimensions establishing the nominal angle.",
      "Do not use without at least one datum."
    ],
    toleranceZone: "The space between two parallel planes oriented at the basic angle to the datum plane.",
    datumRequired: true,
    drawingExample: "An angularity control of 0.1 mm is applied to a 45° face relative to Datum A. FCF: [ ∠ | 0.1 | A ]",
    inspectionMethod: "Proved using sine bars, bevel protractors on surface plates, custom functional angle blocks, or CMM measurements.",
    manufacturingExample: "Achieved by tilting the mill head, using angled fixtures, or 5-axis CNC machining.",
    asmeReference: "ASME Y14.5-2018 Section 9.4.3",
    isoReference: "ISO 1101 Angularity",
    relatedSymbols: ["perpendicularity", "parallelism", "profile-of-surface"]
  },
  {
    id: "position",
    slug: "position",
    name: "Position",
    category: "location",
    symbol: "⌖",
    svgPath: "M20,5 L20,35 M5,20 L35,20 M20,20 circle(10)",
    meaning: "Position tolerance (commonly called True Position) controls the location of a feature of size (hole, pin, slot, tab) relative to its theoretically exact basic coordinates and referenced datums. It defines a cylindrical or rectangular tolerance zone centered on the true position.",
    application: "The most widely used GD&T symbol. Applied to bolt patterns, mating pins, shafts, slots, fasteners, and assembly holes.",
    whenToUse: [
      "To control the location of hole patterns for bolts to ensure alignment with mating parts.",
      "With MMC (Ⓜ) to allow bonus tolerance and functional gauge inspection.",
      "To locate pins, tabs, or keys."
    ],
    whenNotToUse: [
      "Do not use on non-features of size (like a simple flat face - use profile instead).",
      "Do not use without basic dimensions defining the nominal location."
    ],
    toleranceZone: "Most commonly, a cylindrical zone of diameter 'T' centered at the true position axis. Can also be a zone between two parallel planes.",
    datumRequired: true,
    drawingExample: "A position control of ⌀0.25 at MMC is applied to a bolt pattern relative to Datums A, B, and C. FCF: [ ⌖ | ⌀0.25 Ⓜ | A | B | C ]",
    inspectionMethod: "Inspected using CMMs (calculating deviation in X/Y and using the formula 2*√((ΔX)² + (ΔY)²)), or using functional 'go' gauges pins fixed at virtual condition size.",
    manufacturingExample: "Achieved by drilling, boring, CNC milling, or stamping.",
    asmeReference: "ASME Y14.5-2018 Section 10",
    isoReference: "ISO 1101 Position",
    relatedSymbols: ["profile-of-surface", "concentricity", "symmetry"]
  },
  {
    id: "profile-of-surface",
    slug: "profile-of-surface",
    name: "Profile of a Surface",
    category: "profile",
    symbol: "⌒",
    svgPath: "M5,20 C10,5 30,5 35,20",
    meaning: "Profile of a surface controls the 3D form, orientation, location, and size of a surface. The tolerance zone is a 3D volume bounded by two surface envelopes offset from the nominal CAD geometry.",
    application: "Used on complex, organic curves (car bodies, turbine blades, plastic housings, ergonimic handles) or when a single control is needed for a surface's location, orientation, and form together.",
    whenToUse: [
      "On curved or aerodynamic surfaces that cannot be defined by simple geometry.",
      "As a general profile tolerance in drawing title blocks to control all surfaces not toleranced directly."
    ],
    whenNotToUse: [
      "Do not use if simple tolerances (like flatness or size) are sufficient and easier to inspect.",
      "Ensure basic dimensions or 3D CAD models define the nominal shape."
    ],
    toleranceZone: "A 3D zone bounded by two parallel envelope surfaces offset from the nominal CAD geometry by the tolerance value.",
    datumRequired: false, // can be used with or without datums
    drawingExample: "A profile control of 0.1 mm is applied to a car wing mirror housing. FCF: [ ⌒ | 0.1 | A | B ]",
    inspectionMethod: "Inspected using CMMs with CAD comparison software, laser scanners, or custom check fixtures with dial indicators.",
    manufacturingExample: "Achieved via 3D CNC milling, injection molding, casting, or stamping.",
    asmeReference: "ASME Y14.5-2018 Section 11",
    isoReference: "ISO 1101 Profile of Surface",
    relatedSymbols: ["profile-of-line", "flatness", "position"]
  },
  {
    id: "circular-runout",
    slug: "circular-runout",
    name: "Circular Runout",
    category: "runout",
    symbol: "↗",
    svgPath: "M10,20 L30,5 M20,5 L30,5 L30,15",
    meaning: "Circular runout controls the composite variation of circularity and coaxiality in a cross-section of a rotating part. The measurement is taken at individual circular paths along the part's surface as it rotates 360° around a datum axis.",
    application: "Used on shafts, gear blanks, pulleys, brake discs, and rotor shafts to control wobble and eccentricity.",
    whenToUse: [
      "On bearing journals to prevent wobble.",
      "On transmission shafts to control radial runout and ensure smooth gear engagement."
    ],
    whenNotToUse: [
      "Do not use without establishing a datum axis (usually established by two bearings or centers).",
      "Do not use if axial and radial errors must be controlled over the entire surface simultaneously (use total runout instead)."
    ],
    toleranceZone: "For radial surfaces: the 2D space between two concentric circles perpendicular to the datum axis. Measured independently at each axial location.",
    datumRequired: true,
    drawingExample: "A circular runout of 0.05 mm is applied to a shaft journal relative to Datum Axis A-B. FCF: [ ↗ | 0.05 | A-B ]",
    inspectionMethod: "Resting the datum features on V-blocks (or chucking on centers), placing a dial indicator against the surface, rotating the part 360°, and recording the Full Indicator Movement (FIM).",
    manufacturingExample: "Achieved via precision turning, grinding between centers, or grinding on mandrel fixtures.",
    asmeReference: "ASME Y14.5-2018 Section 12",
    isoReference: "ISO 1101 Runout",
    relatedSymbols: ["total-runout", "circularity", "concentricity"]
  }
];
