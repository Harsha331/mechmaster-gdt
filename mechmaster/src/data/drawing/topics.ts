import { EngineeringTopic } from "@/types";

export const drawingData: EngineeringTopic[] = [
  {
    id: "orthographic-projection",
    slug: "orthographic-projection",
    title: "Orthographic Projections",
    description: "Understanding 2D drawing projections, including front, top, and side views, and the critical differences between First-Angle and Third-Angle projection systems.",
    category: "projection",
    module: "drawing",
    order: 1,
    content: {
      overview: "An orthographic projection is a method of representing a three-dimensional object in two dimensions by projecting its views perpendicular to the drawing planes. It is the international standard for technical drawings, allowing designers to convey precise shapes and dimensions to manufacturers without perspective distortion.",
      sections: [
        {
          title: "Standard Views Layout",
          content: "A standard technical drawing sheet utilizes a multi-view layout, typically consisting of three core views:\n\n• **Front View**: The primary view showing the most detail, outline, and height/width of the part.\n• **Top (Plan) View**: Projected perpendicular to the front view, looking down from the top. Shows width and depth.\n• **Right Side View**: Projected to the side, looking at the right face of the part. Shows height and depth.\n\nHidden features are drawn using dashed lines, and symmetry axes or center circles are designated using thin centerlines.",
          type: "text"
        },
        {
          title: "First-Angle vs. Third-Angle Projection",
          content: "There are two standard projection systems. Their layouts are mirror images of each other, designated in the title block by a cone projection symbol:",
          type: "table",
          tableData: {
            headers: ["Feature / Parameter", "First-Angle Projection (Standard in Europe/ISO)", "Third-Angle Projection (Standard in USA/ASME)"],
            rows: [
              ["Drawing Symbol", "Cone symbol: Circle on right, tapered cone trapezoid on left (viewed from left).", "Cone symbol: Tapered cone trapezoid on right, circle on left (viewed from right)."],
              ["Projection Concept", "The object is placed between the observer and the projection plane. Think of it as 'rolling' the part on the page.", "The projection plane is placed between the observer and the object. Think of it as 'pulling' views out."],
              ["Top View Location", "Placed BELOW the Front view.", "Placed ABOVE the Front view."],
              ["Right Side View Location", "Placed on the LEFT side of the Front view.", "Placed on the RIGHT side of the Front view."]
            ]
          }
        }
      ],
      keyPoints: [
        "Orthographic projections map 3D parts into flat 2D planes without distortion.",
        "First-Angle projection is dominant in Europe (ISO); Third-Angle is dominant in North America (ASME).",
        "Title blocks always specify the projection method using standard cone symbols."
      ],
      tips: [
        "To easily identify First vs. Third angle: in Third-Angle (USA), the view of the right side is drawn on the right. In First-Angle (Europe), the view of the right side is drawn on the left."
      ],
      warnings: [
        "Mismatches in projection interpretation (interpreting a First-Angle drawing as Third-Angle) will cause manufacturers to make mirror-image parts, which will be completely useless for assembly."
      ]
    }
  },
  {
    id: "section-views",
    slug: "section-views",
    title: "Section & Detail Views",
    description: "Reading section view hatch lines, cutting planes, offset sections, broken-out sections, and enlarged detail views.",
    category: "projection",
    module: "drawing",
    order: 2,
    content: {
      overview: "Section views are technical drawings that expose the internal details of a part by 'cutting' through it. They are essential for displaying internal dimensions, holes, seals, threads, and assemblies that are obscured by solid outer walls. Detail views zoom in on small, complex features to clarify tolerances and dimensions.",
      sections: [
        {
          title: "Types of Section Views",
          content: "• **Full Section**: The cutting plane cuts straight through the entire part along its axis of symmetry. Shows a complete internal half-cut.\n• **Half Section**: Used for symmetrical parts. The cutting plane removes one-quarter of the part, showing half external and half internal features in one view.\n• **Offset Section**: The cutting plane 'steps' or jogs to pass through multiple features that are not in a straight line (e.g. cutting through a cylinder head to show three offset valve holes).\n• **Broken-Out Section**: Removes a small localized chunk of the part to show a single internal feature without sectioning the whole view.",
          type: "text"
        },
        {
          title: "Hatch Patterns & Assembly Sections",
          content: "Sectioned solid areas are filled with thin diagonal lines called **hatching** (section lines). In assemblies, different materials and adjoining parts use alternating hatch angles (e.g. 45° for part A, 135° for part B) and densities to make boundaries visible. Standard fasteners, shafts, keys, spokes, and ribs are **never sectioned** (cut) along their axes, even if the cutting plane passes directly through them, because doing so would obscure the assembly's structure.",
          type: "text"
        }
      ],
      keyPoints: [
        "Cutting Plane lines use thick arrows pointing in the direction of the observer's view (e.g. SECTION A-A).",
        "Hatching patterns represent cut metal faces; empty spaces represent internal cavities.",
        "Detail views are designated by circles with letters (e.g. DETAIL B) and specify a scale factor (e.g. SCALE 4:1)."
      ],
      tips: [
        "In cross-sections, cast iron is represented by standard evenly-spaced diagonal lines. Steel is represented by double-diagonal line pairs, and bronze/brass by dotted/alternating lines, though notes should always specify the exact alloy."
      ],
      warnings: [
        "Never place dimensions inside section lines if it can be avoided. If a dimension must be placed there, the hatch lines must be broken or cleared around the numerical text to maintain readability."
      ]
    }
  }
];
