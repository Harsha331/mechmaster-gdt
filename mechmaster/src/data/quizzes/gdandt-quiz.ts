export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  module: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  questions: QuizQuestion[];
}

export const gdandtQuizzes: Quiz[] = [
  {
    id: "gdandt-fundamentals",
    title: "GD&T Fundamentals Quiz",
    description: "Test your understanding of basic GD&T rules, Rule #1 (Envelope Principle), feature of size, and datum reference systems.",
    module: "GD&T",
    difficulty: "beginner",
    questions: [
      {
        id: "q1",
        question: "According to ASME Rule #1 (the Envelope Principle), what is the requirement for a pin or shaft at Maximum Material Condition (MMC)?",
        options: [
          "It must have perfect form, meaning it must be perfectly straight and round at its maximum size limit.",
          "It must have zero surface roughness.",
          "It can be bent as long as its local cross-sections are within size limits.",
          "It must be checked with a coordinate measuring machine (CMM) only."
        ],
        correctAnswer: "It must have perfect form, meaning it must be perfectly straight and round at its maximum size limit.",
        explanation: "Rule #1 (ASME Y14.5) states that the form of an individual feature of size is controlled by its limits of size. At Maximum Material Condition (MMC), the feature must have perfect form (a perfect boundary envelope). As the size departs from MMC towards LMC, form variation (like bending) is allowed."
      },
      {
        id: "q2",
        question: "Which geometric tolerance does NOT require a datum reference in its feature control frame?",
        options: [
          "Parallelism",
          "Flatness",
          "Profile of a Surface",
          "True Position"
        ],
        correctAnswer: "Flatness",
        explanation: "Flatness is a Form tolerance. Form tolerances (Flatness, Straightness, Circularity, Cylindricity) control the shape of a feature itself and never reference datums. Orientation (Parallelism), Location (Position), and Runout tolerances always require a datum reference."
      },
      {
        id: "q3",
        question: "If a hole callout is Ø10.0 +0.1/-0.0 with a Position tolerance of Ø0.2 at MMC, what is the total allowed position tolerance if the hole is manufactured at Ø10.1?",
        options: [
          "Ø0.2",
          "Ø0.1",
          "Ø0.3",
          "Ø0.0"
        ],
        correctAnswer: "Ø0.3",
        explanation: "At MMC (smallest hole, which is Ø10.0), the allowed position tolerance is Ø0.2. When the hole is made at Ø10.1, it departs from MMC by 0.1 mm. This departure adds directly as 'bonus tolerance'. Total tolerance = base tolerance (0.2) + bonus (0.1) = 0.3 mm."
      }
    ]
  },
  {
    id: "advanced-gdandt",
    title: "Advanced GD&T Application Quiz",
    description: "Challenge yourself with compound datums, composite position tolerance zones, and virtual boundaries calculations.",
    module: "GD&T",
    difficulty: "advanced",
    questions: [
      {
        id: "q4",
        question: "For a pin with a diameter of Ø20.0 ±0.2 and a Perpendicularity tolerance of Ø0.1 at MMC, what is the diameter of the Virtual Condition boundary?",
        options: [
          "Ø19.7",
          "Ø20.1",
          "Ø20.3",
          "Ø19.9"
        ],
        correctAnswer: "Ø20.3",
        explanation: "For an external feature of size (shaft/pin), the Virtual Condition (VC) is calculated as: MMC size + geometric tolerance. MMC is the largest size (20.0 + 0.2 = 20.2). VC = 20.2 + 0.1 perpendicularity tolerance = 20.3 mm."
      },
      {
        id: "q5",
        question: "What is the primary difference between a composite position tolerance frame (two segments under a single symbol) and two single-segment frames?",
        options: [
          "Composite controls location of the pattern (upper) and orientation/spacing of features (lower) with linked datum rules; single-segment segment frames are fully independent.",
          "Composite segment applies only to milling; single segment applies to turning.",
          "Composite segment requires ISO standards; single segment requires ASME standards.",
          "There is no functional difference; they are synonymous."
        ],
        correctAnswer: "Composite controls location of the pattern (upper) and orientation/spacing of features (lower) with linked datum rules; single-segment segment frames are fully independent.",
        explanation: "Composite tolerancing (one symbol, two entries) has a linked relationship where the lower segment (feature-relating control) governs only feature-to-feature relationships and orientation to datums, but not location to the pattern-locating datums. Double single-segment frames are completely independent requirements."
      }
    ]
  }
];
