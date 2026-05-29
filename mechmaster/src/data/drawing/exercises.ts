export interface DrawingExercise {
  id: string;
  title: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  slug: string;
}

export const drawingExercisesData: DrawingExercise[] = [
  {
    id: "proj-1",
    slug: "projection-direction",
    title: "First vs Third Angle Symbol Identification",
    question: "If a technical drawing has a projection symbol showing a small circle on the left and a trapezoid cone on the right, which projection system is the drawing using?",
    options: [
      "First-Angle Projection (Standard ISO)",
      "Third-Angle Projection (Standard ASME)",
      "Isometric Projection",
      "Cabinet Oblique Projection"
    ],
    correctAnswer: "Third-Angle Projection (Standard ASME)",
    explanation: "In Third-Angle projection (standard in North America), the side view is projected on the side it is viewed from. The cone symbol shows the circle (viewed from the right) on the left side of the cone, which represents Third-Angle. In First-Angle, the circle is on the right.",
  },
  {
    id: "sect-1",
    slug: "hatch-rules",
    title: "Section Hatching Rules",
    question: "Which of the following parts is typically NOT sectioned (hatched) on an assembly drawing when the cutting plane passes along its longitudinal axis?",
    options: [
      "Valve Body casting",
      "Standard threaded steel bolt or pin",
      "Aluminium cylinder wall",
      "Cast iron housing cover"
    ],
    correctAnswer: "Standard threaded steel bolt or pin",
    explanation: "Standard fasteners (bolts, nuts, rivets, screws), shafts, keys, and ribs are not cut in section views because they are solid, standard components. Sectioning them would clutter the drawing and obscure the assembly's structures.",
  },
  {
    id: "fcf-1",
    slug: "reading-fcf-callout",
    title: "Feature Control Frame Callout Reading",
    question: "In a Feature Control Frame, what does a circled 'M' following the tolerance value represent?",
    options: [
      "Metric thread callout",
      "Material thickness parameter",
      "Maximum Material Condition modifier",
      "Manufacturing tolerance multiplier"
    ],
    correctAnswer: "Maximum Material Condition modifier",
    explanation: "A circled 'M' (Ⓜ) stands for Maximum Material Condition. It means that the specified tolerance applies only when the feature is at its maximum material state (smallest hole or largest shaft). If the feature departs from this size, extra 'bonus tolerance' is gained.",
  }
];
