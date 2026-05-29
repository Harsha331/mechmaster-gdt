// Type definitions for the MECHMASTER GD&T application

// ============================================
// GD&T Types
// ============================================

export interface GDTSymbol {
  id: string;
  slug: string;
  name: string;
  category: GDTCategory;
  symbol: string;
  svgPath: string;
  meaning: string;
  application: string;
  whenToUse: string[];
  whenNotToUse: string[];
  toleranceZone: string;
  datumRequired: boolean;
  drawingExample: string;
  inspectionMethod: string;
  manufacturingExample: string;
  asmeReference: string;
  isoReference: string;
  relatedSymbols: string[];
}

export type GDTCategory =
  | "form"
  | "orientation"
  | "location"
  | "profile"
  | "runout";

export interface GDTFundamental {
  id: string;
  slug: string;
  title: string;
  definition: string;
  engineeringExplanation: string;
  industryUsage: string;
  manufacturingImportance: string;
  inspectionMethod: string;
  commonMistakes: string[];
  keyPoints: string[];
  relatedTopics: string[];
  order: number;
}

export interface MaterialCondition {
  id: string;
  name: string;
  abbreviation: string;
  symbol: string;
  definition: string;
  explanation: string;
  formula: string;
  examples: CalculationExample[];
  inspectionScenarios: string[];
  gaugeDesign: string;
}

export interface CalculationExample {
  title: string;
  given: Record<string, number | string>;
  steps: string[];
  result: string;
}

export interface DatumInfo {
  type: "primary" | "secondary" | "tertiary";
  label: string;
  dofRemoved: number;
  dofTypes: string[];
  description: string;
  contactPoints: number;
  realWorldExample: string;
}

// ============================================
// Calculator Types
// ============================================

export interface TruePositionInput {
  measuredX: number;
  measuredY: number;
  nominalX: number;
  nominalY: number;
  tolerance: number;
  featureSize?: number;
  mmcSize?: number;
}

export interface TruePositionResult {
  deltaX: number;
  deltaY: number;
  truePosition: number;
  withinTolerance: boolean;
  bonusTolerance?: number;
  totalTolerance?: number;
}

export interface MMCBonusInput {
  featureActualSize: number;
  mmcSize: number;
  geometricTolerance: number;
}

export interface MMCBonusResult {
  departure: number;
  bonusTolerance: number;
  totalTolerance: number;
}

export interface StackUpDimension {
  id: string;
  name: string;
  nominal: number;
  tolerancePlus: number;
  toleranceMinus: number;
  direction: "positive" | "negative";
}

export interface StackUpResult {
  nominalGap: number;
  worstCaseMax: number;
  worstCaseMin: number;
  rssMax: number;
  rssMin: number;
}

export interface FitInput {
  nominalDiameter: number;
  holeDesignation: string;
  shaftDesignation: string;
}

export interface FitResult {
  holeTolerance: { min: number; max: number };
  shaftTolerance: { min: number; max: number };
  maxClearance: number;
  minClearance: number;
  fitType: "clearance" | "transition" | "interference";
}

// ============================================
// Engineering Tools Types
// ============================================

export interface EngineeringTopic {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  module: string;
  content: TopicContent;
  order: number;
}

export interface TopicContent {
  overview: string;
  sections: TopicSection[];
  keyPoints?: string[];
  tips?: string[];
  warnings?: string[];
}

export interface TopicSection {
  title: string;
  content: string;
  type?: "text" | "table" | "list" | "formula" | "comparison";
  tableData?: TableData;
  listItems?: string[];
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

// ============================================
// Learning Types
// ============================================

export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedHours: number;
  topics: LearningTopic[];
}

export interface LearningTopic {
  id: string;
  title: string;
  href: string;
  module: string;
  duration: number; // minutes
  order: number;
}

// ============================================
// Quiz Types
// ============================================

export interface Quiz {
  id: string;
  title: string;
  description: string;
  module: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  timeLimit: number; // minutes
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  type: "mcq" | "drawing" | "calculation";
  question: string;
  image?: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  points: number;
}

// ============================================
// User Types
// ============================================

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  profession: string;
  experienceLevel: "beginner" | "intermediate" | "advanced";
  role: "user" | "admin";
  avatarUrl?: string;
  createdAt: Date;
  lastActive: Date;
}

export interface UserProgress {
  userId: string;
  completedTopics: string[];
  quizScores: Record<string, number>;
  totalPoints: number;
  level: string;
  streak: number;
  lastActivity: Date;
}

export interface Bookmark {
  topicId: string;
  module: string;
  title: string;
  href: string;
  savedAt: Date;
}

// ============================================
// Search Types
// ============================================

export interface SearchResult {
  title: string;
  description: string;
  href: string;
  category: string;
  module: string;
  relevance: number;
}

// ============================================
// Navigation Types
// ============================================

export interface SidebarItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  children?: SidebarItem[];
  badge?: string;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}
