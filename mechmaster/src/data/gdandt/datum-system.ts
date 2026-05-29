import { DatumInfo } from "@/types";

export const datumSystemData: DatumInfo[] = [
  {
    type: "primary",
    label: "Primary Datum (Datum A)",
    dofRemoved: 3,
    dofTypes: ["1 Translation (Linear Z)", "2 Rotations (Rotational X, Rotational Y)"],
    description: "The primary datum is the first reference surface that contacts the fixture. It must establish a minimum of 3 non-colinear contact points, forming a stable plane. It aligns the part's main surface with the fixture, removing rotation in two planes and translation perpendicular to itself.",
    contactPoints: 3,
    realWorldExample: "A cylinder block resting flat on an engine mounting surface. This large flat surface acts as Datum A, orienting the engine vertically."
  },
  {
    type: "secondary",
    label: "Secondary Datum (Datum B)",
    dofRemoved: 2,
    dofTypes: ["1 Translation (Linear X)", "1 Rotation (Rotational Z)"],
    description: "The secondary datum is the second reference surface, which must be perpendicular to the primary datum. It establishes a minimum of 2 contact points (representing a line). It prevents the part from sliding sideways and rotating around the primary axis.",
    contactPoints: 2,
    realWorldExample: "Pushing the cylinder block flat against a rail on the assembly line. This perpendicular side surface acts as Datum B."
  },
  {
    type: "tertiary",
    label: "Tertiary Datum (Datum C)",
    dofRemoved: 1,
    dofTypes: ["1 Translation (Linear Y)"],
    description: "The tertiary datum is the third reference surface, perpendicular to both primary and secondary datums. It establishes a minimum of 1 contact point, which stops the final sliding movement of the part, fully constraining its location in 3D space.",
    contactPoints: 1,
    realWorldExample: "Pushing the cylinder block forward until it hits a stop pin on the fixture. This stop pin acts as Datum C."
  }
];

export const datumExplanations = {
  intro: "A datum system is a set of references that align the design intent with the physical part during manufacturing and quality inspection. It establishes the coordinate system, known as the Datum Reference Frame (DRF), which defines the origin for all basic dimensions.",
  dofOverview: "A free rigid body in three-dimensional space has six degrees of freedom (6 DOF): three translational movements along the X, Y, and Z axes, and three rotational movements around them. To inspect a part repeatably, we must lock these movements using the 3-2-1 principle.",
  rules: [
    "Datum features must be actual, physical features of the part (such as a flat face, hole, or slot).",
    "Datums are theoretically perfect planes, axes, or points established by the high-precision mating surfaces of the fixture or CMM table (the datum feature simulators).",
    "The order of datums in the Feature Control Frame (e.g. [A|B|C] vs [B|A|C]) is strictly hierarchical and dictates which surface acts as primary, secondary, and tertiary references."
  ],
  datumTargets: "When a surface is large or rough (like a casting or forging), using the entire surface as a datum causes instability. Engineers use 'datum targets'—specific points, lines, or small target areas defined on the drawing—to locate the part stably on specified fixture pins."
};
