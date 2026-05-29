import { EngineeringTopic } from "@/types";

export const cadData: EngineeringTopic[] = [
  {
    id: "sketching-rules",
    slug: "sketching-rules",
    title: "Sketching Rules & Constraints",
    description: "The foundations of parametric CAD sketching: fully defining sketches, applying geometric relations, and avoiding common constraint failures.",
    category: "rules",
    module: "cad",
    order: 1,
    content: {
      overview: "Parametric 3D CAD modeling (in SolidWorks, Fusion 360, Inventor, NX) begins with 2D sketches that are extruded or revolved into 3D features. The stability of your 3D CAD model depends directly on the quality of your 2D sketches. A properly constructed sketch must be fully defined using geometric relations and dimensions.",
      sections: [
        {
          title: "The Three Sketch States",
          content: "In CAD sketching, your lines can be in one of three states, usually indicated by color:\n\n• **Under-Defined (Blue lines)**: Lacks sufficient dimensions or relations. The geometry can be dragged with the mouse, which makes the model unstable. If parent geometry changes, under-defined sketches will shift unpredictably.\n• **Fully-Defined (Black lines)**: Exactly enough dimensions and geometric constraints exist to lock the position, orientation, and size of every line relative to the origin (X0, Y0). This is the standard required for all production CAD models.\n• **Over-Defined (Red/Yellow lines)**: Contains conflicting or redundant dimensions or relations (e.g. dimensioning a square's width as 10 mm, and then adding a second dimension of 10 mm to the same edge). The CAD solver cannot resolve conflicting math, resulting in rebuild errors.",
          type: "text"
        },
        {
          title: "Core Geometric Relations",
          content: "Geometric relations are mathematical constraints between sketch elements. Using relations instead of numerical dimensions makes sketches cleaner and easier to edit:",
          type: "table",
          tableData: {
            headers: ["Relation Type", "Applies To", "Function / Result"],
            rows: [
              ["Coincident", "Point to Line, or Point to Point", "Locks two points together, or locks a point onto a line. Used to close profiles."],
              ["Collinear", "Line to Line", "Forces two line elements to lie along the exact same infinite straight line path."],
              ["Concentric", "Arc/Circle to Arc/Circle", "Aligns the center points of two circles or arcs. Essential for hole alignment."],
              ["Tangent", "Circle/Arc to Line, or Arc to Arc", "Ensures a smooth, continuous curve transition with no sharp corners at the intersection point."],
              ["Symmetric", "Two Points/Lines relative to Centerline", "Mirrors geometry across a centerline. Keeps slots or blocks centered automatically."]
            ]
          }
        }
      ],
      keyPoints: [
        "Always anchor your initial sketch line or point onto the coordinate origin (0, 0).",
        "A fully defined sketch is represented by black lines and a 'Fully Defined' status bar.",
        "Prefer geometric relations (like Equal or Tangent) over typing duplicate dimensions."
      ],
      tips: [
        "Before finishing a sketch, drag any blue endpoints. If they move, you are missing a dimension or geometric constraint. Find it and lock it down!"
      ],
      warnings: [
        "Leaving sketches under-defined is a major source of assembly rebuild crashes. A simple edit to one feature can cause under-defined geometry in downstream sketches to warp or jump coordinates."
      ]
    }
  },
  {
    id: "design-intent",
    slug: "design-intent",
    title: "Understanding Design Intent",
    description: "How modeling choices (equations, parent-child relations, origin placement) determine how a 3D part adapts when dimensions are changed.",
    category: "rules",
    module: "cad",
    order: 2,
    content: {
      overview: "Design intent is the engineer's plan for how a 3D model should behave when dimensions are modified. A well-designed CAD part adjusts its size and location automatically according to logical relationships (e.g., a mounting hole pattern remaining centered on a plate, even if the plate width is doubled).",
      sections: [
        {
          title: "Modeling Methods Comparison",
          content: "Consider a flat plate of width W, with a hole that must always remain in the exact center. There are two ways to model this:",
          type: "comparison",
          tableData: {
            headers: ["Parameter / Scenario", "Method A: Coordinate Offset", "Method B: Symmetric Constraint (Intent)"],
            rows: [
              ["Sketch Definition", "Dimension the hole center from the left edge as a fixed distance (e.g. 50 mm, when plate is 100 mm).", "Lock the hole center coincident with the midpoint of the plate, or use a symmetric relation relative to a centerline."],
              ["Result of changing Plate Width to 150 mm", "The hole remains at 50 mm from the left edge. The hole is now off-center. Requires manual edit.", "The hole automatically shifts to 75 mm, remaining in the exact center. Zero manual edits required."],
              ["Engineering Effort", "High risk of manual errors. Requires editing multiple features during design updates.", "Robust model. The design adapts automatically without breaking downstream assembly components."]
            ]
          }
        },
        {
          title: "Parent-Child Relationships",
          content: "In parametric CAD, features in the tree are built hierarchically. A feature built on top of another becomes its 'child'. If you delete or heavily edit the 'parent' feature, the child feature will lose its reference, causing 'dangling reference' errors (red alerts in your feature tree). To build stable models: \n\n• Reference primary datum planes (Front, Top, Right) instead of temporary face geometries where possible.\n• Keep sketches simple; do not build complex sketches with dozens of fillets and chamfers. Build fillets as separate 3D features at the end of the tree.",
          type: "text"
        }
      ],
      keyPoints: [
        "Design intent defines how a CAD model behaves during dimensional updates.",
        "Midpoint and symmetric relations ensure features remain centered automatically.",
        "Reference coordinate planes instead of physical faces to minimize parent-child rebuild failures."
      ],
      tips: [
        "When modeling symmetrical parts, use the Midplane Extrude option. This places the primary coordinate plane in the exact center of the block, which is extremely useful for mirroring features later."
      ],
      warnings: [
        "Avoid using 'external references' (contextual constraints between parts in an assembly) unless you have a robust PDM system. They frequently break when parts are renamed or moved between folders, causing model corruption."
      ]
    }
  }
];
