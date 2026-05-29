export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  description: string;
  estimatedTime: string;
  role: string;
  iconName: "design" | "quality" | "machining" | "foundation";
  steps: Array<{
    id: string;
    title: string;
    module: "gdandt" | "tools" | "drawing" | "cad";
    category: string;
    slug: string;
  }>;
}

export const learningPathsData: LearningPath[] = [
  {
    id: "gdandt-core",
    slug: "gdandt-core",
    title: "Core GD&T Foundations",
    description: "The essential guide to geometric tolerancing rules, material modifier calculations, and datum features for all engineering levels.",
    estimatedTime: "2 hours",
    role: "All Engineers",
    iconName: "foundation",
    steps: [
      { id: "what-is-gdandt", title: "What is GD&T?", module: "gdandt", category: "fundamentals", slug: "what-is-gdandt" },
      { id: "traditional-vs-gdandt", title: "Traditional vs GD&T", module: "gdandt", category: "fundamentals", slug: "traditional-vs-gdandt" },
      { id: "feature-of-size", title: "Feature of Size", module: "gdandt", category: "fundamentals", slug: "feature-of-size" },
      { id: "straightness", title: "Straightness Tolerance", module: "gdandt", category: "symbols", slug: "straightness" },
      { id: "flatness", title: "Flatness Tolerance", module: "gdandt", category: "symbols", slug: "flatness" },
    ]
  },
  {
    id: "design-engineer",
    slug: "design-engineer",
    title: "Design & CAD Specialist",
    description: "Learn to build stable parametric CAD models, establish logical design intent, and apply correct functional datums and clearance fits.",
    estimatedTime: "3.5 hours",
    role: "Design / CAD Engineers",
    iconName: "design",
    steps: [
      { id: "sketching-rules", title: "Sketching Rules & Constraints", module: "cad", category: "rules", slug: "sketching-rules" },
      { id: "design-intent", title: "Understanding Design Intent", module: "cad", category: "rules", slug: "design-intent" },
      { id: "datum-system", title: "Datum Reference Frames", module: "gdandt", category: "datum-system", slug: "datum-system" },
      { id: "circularity", title: "Circularity & Runout", module: "gdandt", category: "symbols", slug: "circularity" },
    ]
  },
  {
    id: "quality-inspector",
    slug: "quality-inspector",
    title: "Metrology & Quality Inspector",
    description: "Master dimensional inspection. Read Vernier scales, calibrate outside micrometers, and set up coordinate measuring machines (CMM).",
    estimatedTime: "3 hours",
    role: "Quality / Metrology Inspectors",
    iconName: "quality",
    steps: [
      { id: "vernier-caliper", title: "Vernier Caliper Usage", module: "tools", category: "metrology", slug: "vernier-caliper" },
      { id: "micrometer-basics", title: "Micrometer Measurement", module: "tools", category: "metrology", slug: "micrometer-basics" },
      { id: "cmm-basics", title: "CMM Working Principles", module: "tools", category: "metrology", slug: "cmm-basics" },
      { id: "flatness", title: "Flatness Tolerance Zone", module: "gdandt", category: "symbols", slug: "flatness" },
    ]
  },
  {
    id: "cnc-machinist",
    slug: "cnc-machinist",
    title: "CNC Machinist & CNC Operator",
    description: "Tackle the workshop floor. Optimize speeds and feeds, interpret section view blueprints, and understand structural steels.",
    estimatedTime: "4 hours",
    role: "CNC / Manufacturing Operators",
    iconName: "machining",
    steps: [
      { id: "cnc-basics", title: "CNC Basics & Axes", module: "tools", category: "manufacturing", slug: "cnc-basics" },
      { id: "milling-parameters", title: "Milling Speeds & Feeds", module: "tools", category: "manufacturing", slug: "milling-parameters" },
      { id: "section-views", title: "Section & Detail Views", module: "drawing", category: "projection", slug: "section-views" },
      { id: "steel-grades", title: "Steel Grades & Selection", module: "tools", category: "materials", slug: "steel-grades" },
    ]
  }
];
