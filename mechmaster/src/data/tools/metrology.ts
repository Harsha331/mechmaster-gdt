import { EngineeringTopic } from "@/types";

export const metrologyData: EngineeringTopic[] = [
  {
    id: "vernier-caliper",
    slug: "vernier-caliper",
    title: "Vernier Caliper Usage",
    description: "How to read analog vernier scales (0.02 mm and 0.05 mm), maintain accuracy, and perform outside, inside, and depth measurements.",
    category: "metrology",
    module: "tools",
    order: 1,
    content: {
      overview: "The Vernier caliper is a versatile, slide-based measurement tool used to measure internal, external, depth, and step dimensions of parts. It features a main beam scale and a sliding vernier scale that allows for fractional interpolation, enabling accuracy down to 0.02 mm (0.001 inches). While digital calipers are now common, understanding analog vernier reading remains a fundamental engineering skill.",
      sections: [
        {
          title: "How to Read a 0.02 mm Vernier Scale",
          content: "To read an analog Vernier scale, follow these three steps:\n\n1. **Read the Main Scale**: Find the zero mark on the sliding vernier scale. Look to the left of this zero and read the whole millimeter value on the main beam scale (e.g. if the zero is past the 24 mm mark, write down 24.00 mm).\n2. **Find the Matching Line**: Look along the sliding vernier scale (which has 50 divisions for 0.02 mm resolution) until you find the exact line that aligns perfectly with a line on the main beam scale.\n3. **Add the Values**: Multiply the line index by the vernier resolution (0.02 mm) and add it to your main scale reading (e.g., if the 18th line aligns: 18 × 0.02 = 0.36 mm. Total measurement = 24.00 + 0.36 = 24.36 mm).",
          type: "text"
        },
        {
          title: "Caliper Measurement Functions",
          content: "Every standard Vernier caliper features four distinct measurement zones:",
          type: "table",
          tableData: {
            headers: ["Caliper Feature", "Measurement Type", "Best Practices"],
            rows: [
              ["Outside Jaws", "External dimensions (shaft diameter, block width)", "Ensure jaws are flat against the part; do not measure with the thin tips as they can flex under pressure."],
              ["Inside Jaws", "Internal dimensions (hole diameter, slot width)", "Insert jaws deep into the feature; align jaws parallel to the slot or diametrically perpendicular to the hole to find the maximum reading."],
              ["Depth Rod", "Depth measurements (blind holes, counterbores)", "Hold the bottom base flat against the top edge; push the slider down until the rod touches bottom. Keep the caliper perpendicular."],
              ["Step Faces", "Step height (parallel offset faces)", "Use the back shoulder faces of the beam and slider. Provides a more stable reference than the depth rod for shallow steps."]
            ]
          }
        }
      ],
      keyPoints: [
        "A caliper's typical accuracy is ±0.02 mm (±0.001\").",
        "Always clean jaw faces and zero the caliper before starting measurements.",
        "Do not apply excessive pressure on the slider, as jaw flexing introduces Abbe error."
      ],
      tips: [
        "To check if your caliper jaws are worn or dirty, close them completely and hold them up to a light source. If you can see light passing between the jaws, they are damaged or dirty, resulting in incorrect readings."
      ],
      warnings: [
        "Never use calipers to measure parts that are rotating in a lathe or running on a mill. This is extremely dangerous and will destroy the measurement jaws immediately."
      ]
    }
  },
  {
    id: "micrometer-basics",
    slug: "micrometer-basics",
    title: "Micrometer Measurement",
    description: "Understanding outside micrometers, reading the sleeve and thimble scale, and the critical role of the ratchet stop in maintaining constant pressure.",
    category: "metrology",
    module: "tools",
    order: 2,
    content: {
      overview: "A micrometer (often called a micrometer screw gauge) is a high-precision measurement tool utilizing a calibrated screw thread. It provides much higher resolution and accuracy than a caliper, typically resolving down to 0.001 mm (0.00005 inches). Outside micrometers are used to inspect critical shaft diameters, bearing journals, and ground pin dimensions.",
      sections: [
        {
          title: "Reading a Metric Micrometer (0.01 mm Resolution)",
          content: "Standard micrometers have a sleeve (barrel) scale with 1 mm marks on top and 0.5 mm offset marks on the bottom, and a rotating thimble scale with 50 divisions. Each complete rotation of the thimble advances the spindle by 0.5 mm.\n\nTo read a measurement:\n1. **Read Sleeve Millimeters**: Look at the sleeve scale and read the last visible whole millimeter line (e.g. 12.00 mm).\n2. **Check the 0.5 mm line**: Check if the lower half-millimeter line is visible past the whole mm line. If visible, add 0.50 mm (e.g. 12.50 mm).\n3. **Read Thimble Divisions**: Read the number on the thimble scale that aligns with the sleeve center line. Multiply by 0.01 and add it (e.g. if thimble line 32 aligns: 32 × 0.01 = 0.32 mm. Total = 12.50 + 0.32 = 12.82 mm).",
          type: "text"
        },
        {
          title: "The Role of the Ratchet Stop",
          content: "The ratchet stop at the end of the thimble is the most critical feature of a micrometer. Standard screw threads can easily generate hundreds of pounds of clamping force, which will compress the part and stretch the micrometer frame (introducing Abbe error). The ratchet stop slips and clicks when a standardized contact force is reached. **Always turn the micrometer using the ratchet stop when contacting the part**, rotating it until it clicks 3 times. This ensures repeatable measurements regardless of the inspector's hand strength.",
          type: "text"
        }
      ],
      keyPoints: [
        "Micrometers typically offer an accuracy of ±0.002 mm (±0.0001\").",
        "The ratchet stop ensures constant measurement force, preventing frame expansion.",
        "Calibration must be verified using precision gauge blocks (slip gauges) prior to inspection."
      ],
      tips: [
        "Micrometers are highly sensitive to thermal expansion. Holding the C-frame of a micrometer in your bare hands for long periods will warm up the steel and cause the frame to expand, leading to an artificially small reading. Hold it by the insulated plastic cover."
      ],
      warnings: [
        "Never tighten a micrometer onto a part using the large thimble itself. Excessive force will strip the internal high-precision threads, ruining the instrument."
      ]
    }
  },
  {
    id: "cmm-basics",
    slug: "cmm-basics",
    title: "CMM working principles",
    description: "Introduction to Coordinate Measuring Machines (CMM), touch-trigger probes, probe calibration, and mathematical coordinate system alignment.",
    category: "metrology",
    module: "tools",
    order: 3,
    content: {
      overview: "A Coordinate Measuring Machine (CMM) is a device that measures the physical geometry of an object by sensing discrete points on its surface using a touch-trigger, scanning, or laser probe. CMMs are the primary tool for verifying complex GD&T parameters (such as true position patterns, surface profile, and runout) because they can mathematically construct coordinate frames (DRFs) in 3D space.",
      sections: [
        {
          title: "Touch-Trigger Probes and Ruby Spheres",
          content: "CMMs typically use touch-trigger probes with ruby ball stylus tips. When the ruby sphere contacts the part surface, a highly sensitive internal switch triggers, recording the exact machine coordinate (X, Y, Z) of the machine's axes. Because the point recorded is the center of the ruby sphere, the CMM software must offset the coordinate by the radius of the ball perpendicular to the contact vector. This is called 'probe radius compensation'. To do this accurately, the probe must be calibrated first against a high-precision calibration sphere of known diameter.",
          type: "text"
        },
        {
          title: "Mathematical Alignment (The DRF)",
          content: "A CMM alignment creates a relationship between the physical part and the CAD coordinate system. This is done by measuring the datums in the sequence specified on the drawing:\n\n1. **Level (Primary Datum)**: Probing 3 points on a plane defines the Z-axis vector, locking two rotational degrees of freedom (roll, pitch) and Z translation.\n2. **Rotate (Secondary Datum)**: Probing 2 points on a perpendicular line defines the X-axis orientation, locking the yaw rotation and one translation (e.g. Y).\n3. **Origin (Tertiary Datum)**: Probing 1 point locks the final translational origin (e.g. X). Together, this constructs G54 in the CMM software, mirroring the 3-2-1 principle.",
          type: "text"
        }
      ],
      keyPoints: [
        "CMMs measure 3D coordinates using physical ruby touch probes or optical sensors.",
        "Probe calibration is mandatory to compensate for ball radius and stylus flex.",
        "CMM software calculates GD&T tolerances mathematically from the collected coordinates."
      ],
      tips: [
        "Ensure the part has reached thermal equilibrium in the temperature-controlled quality lab (typically kept at 20°C / 68°F) before running a CMM program. Even a small thermal expansion in a large aluminum plate will fail tight tolerances."
      ],
      warnings: [
        "Avoid touching ruby probe tips with bare hands. Finger oils attract fine dust, which alters the effective radius of the ball and corrupts sub-micron measurements."
      ]
    }
  }
];
