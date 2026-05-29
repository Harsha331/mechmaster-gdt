export const standardsComparisonData = {
  title: "ASME Y14.5 vs. ISO GPS Standards",
  description: "Mechanical drawings are governed by either the American Society of Mechanical Engineers (ASME) or the International Organization for Standardization (ISO) GPS (Geometrical Product Specifications). While their symbolic languages are similar, their default rules and interpretations have critical differences.",
  headers: ["Concept / Rule", "ASME Y14.5 (e.g., Y14.5-2018)", "ISO GPS (e.g., ISO 8015 / ISO 1101)"],
  rows: [
    [
      "Default Size Rule",
      "Rule #1 (Envelope Principle): A feature of size must have perfect form at MMC (Maximum Material Condition). Form is controlled by size.",
      "Independency Principle (ISO 8015): By default, size and form are independent. A cylinder can be bent or tapered even at maximum size, unless the Envelope symbol Ⓔ is specified."
    ],
    [
      "Primary Standard Base",
      "ASME Y14.5 is a single, self-contained standard covering most dimensioning and tolerancing rules.",
      "ISO GPS is a modular system of dozens of interconnected standards (ISO 8015, ISO 1101, ISO 5459, ISO 14405, etc.)."
    ],
    [
      "Concentricity & Symmetry",
      "Concentricity and Symmetry symbols are active and widely used for coaxiality and coplanarity controls.",
      "Concentricity and Symmetry were deleted in Y14.5-2018 (recommending Position or Runout instead) but remain active in ISO."
    ],
    [
      "Basic Dimension Symbol",
      "Enclosed in a rectangular box: e.g., [50] (called a Basic dimension).",
      "Enclosed in a rectangular box: e.g., [50] (called a Theoretically Exact Dimension - TED)."
    ],
    [
      "Free State Modifier",
      "Specified using the modifier Ⓕ inside the Feature Control Frame.",
      "Specified using the modifier Ⓕ, governed by ISO 10579 for non-rigid parts."
    ],
    [
      "Datum Feature Simulators",
      "Historically called 'Datum Feature Simulators', now 'True Geometric Counterparts'. Perfect by default.",
      "Called 'Datum Feature Simulators' or 'Associated Features'. Form errors on simulators are accounted for in advanced cases."
    ],
    [
      "Profile Tolerancing Default",
      "Profile of a surface is bilateral (evenly split on both sides of the nominal boundary) by default, unless 🆄 (unequally disposed) is used.",
      "Profile of a surface is bilateral by default, unless the modifier 🆄🆉 (tolerance zone offset) is specified."
    ]
  ],
  summaryNotes: [
    "ASME Rule #1 overrides the ISO default of independency. If you are drawing a shaft that fits into a bushing under ISO rules, you MUST add the Ⓔ modifier (e.g. ⌀20 h7 Ⓔ) or it might not assemble.",
    "ASME Y14.5 is widely used in the United States, Japan, and parts of Asia, while ISO GPS is the legal standard in Europe and is gaining global adoption.",
    "It is standard practice to write the governing standard in the drawing title block (e.g. 'TOLERANCING PER ASME Y14.5-2018' or 'GEOMETRICAL TOLERANCING PER ISO 1101 AND ISO 8015') to avoid legal and technical disputes."
  ]
};
