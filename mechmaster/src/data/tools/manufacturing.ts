import { EngineeringTopic } from "@/types";

export const manufacturingData: EngineeringTopic[] = [
  {
    id: "cnc-basics",
    slug: "cnc-basics",
    title: "CNC Machining Basics",
    description: "Introduction to Computer Numerical Control (CNC) milling and turning, coordinate systems, and essential G-code programming.",
    category: "manufacturing",
    module: "tools",
    order: 1,
    content: {
      overview: "Computer Numerical Control (CNC) is the automated control of machining tools (such as drills, mills, lathes, and 3D printers) using a computer program. In CNC, machine tools function through numerical control, where a software program written in G-code and M-code commands coordinates the movement of cutting tool heads and workpieces in X, Y, and Z coordinate axes.",
      sections: [
        {
          title: "The Cartesian Coordinate System",
          content: "CNC machines operate using the standard Cartesian coordinate system. In a vertical milling machine, the X-axis controls left-to-right table movement, the Y-axis controls front-to-back table movement, and the Z-axis controls vertical movement of the spindle tool. The origin (X0, Y0, Z0) is established by the programmer as 'Work Coordinate System' (usually G54) on a physical corner or center of the raw stock material.",
          type: "text"
        },
        {
          title: "Core G-Codes (Motion Commands)",
          content: "G-codes control the movement and behavior of the cutting tool. The most commonly used G-codes in CNC programming include:",
          type: "table",
          tableData: {
            headers: ["G-Code", "Command Name", "Function"],
            rows: [
              ["G00", "Rapid Positioning", "Moves the tool at maximum machine speed to target coordinates. Used for positioning, not cutting."],
              ["G01", "Linear Interpolation", "Moves the tool in a straight line at a specified feed rate (F) to perform straight cuts."],
              ["G02", "Circular Interpolation CW", "Moves the tool along a clockwise arc of radius (R) or offset (I, J) at a specified feed rate."],
              ["G03", "Circular Interpolation CCW", "Moves the tool along a counter-clockwise arc at a specified feed rate."],
              ["G90", "Absolute Programming", "All coordinate locations are referenced to the G54 work coordinate origin."],
              ["G91", "Incremental Programming", "Coordinates are referenced to the tool's current position (useful for loops)."]
            ]
          }
        },
        {
          title: "Core M-Codes (Miscellaneous Commands)",
          content: "M-codes control auxiliary machine functions like spindle rotation, coolant control, and program execution:",
          type: "table",
          tableData: {
            headers: ["M-Code", "Function", "Description"],
            rows: [
              ["M03", "Spindle ON Clockwise", "Starts spindle rotation in clockwise direction (standard for cutting tools)."],
              ["M05", "Spindle Stop", "Stops spindle rotation completely before tool changes or program ends."],
              ["M08", "Coolant ON", "Activates flood coolant to lubricate the cutter and flush chips away."],
              ["M09", "Coolant OFF", "Stops flood coolant flow."],
              ["M06", "Tool Change", "Executes an automatic tool change to the specified tool number (e.g., T1 M06)."],
              ["M30", "Program End & Rewind", "Stops all machine movement, turns off spindle/coolant, and resets program to start."]
            ]
          }
        }
      ],
      keyPoints: [
        "Work Coordinate System (G54) establishes the X0, Y0, Z0 origin on the part.",
        "G-codes control cutting tool motion, while M-codes control auxiliary machine hardware.",
        "Always use G00 only for safe air movements, never while tool is engaged in material."
      ],
      tips: [
        "In vertical milling, Z0 is almost always set to the top surface of the finished part, making it easy to touch off tools and inspect depth."
      ],
      warnings: [
        "A missing decimal point in G-code coordinates (e.g. writing X10 instead of X10.0) can be interpreted by older machine controls as 10 microns (0.01 mm), resulting in severe machine crashes."
      ]
    }
  },
  {
    id: "milling-parameters",
    slug: "milling-parameters",
    title: "Milling Speeds & Feeds",
    description: "How to calculate cutting speed (SFM), spindle speed (RPM), feed rate (IPM), and chip load for CNC milling cutters.",
    category: "manufacturing",
    module: "tools",
    order: 2,
    content: {
      overview: "Milling speeds and feeds are the mathematical parameters that dictate spindle rotation speed and table advance rate. Setting these correctly determines tool life, surface finish quality, and material removal rates. They are calculated based on raw material hardness, cutting tool material (Carbide or HSS), tool diameter, and the number of cutting flutes.",
      sections: [
        {
          title: "Spindle Speed Calculation (RPM)",
          content: "Spindle speed is calculated from the recommended Surface Footage (SFM or Vc) of the material. SFM is the linear speed at which the outer edge of the cutter sweeps against the material.\n\nFormula: RPM = (SFM × 3.82) / Cutter Diameter\nWhere: Cutter Diameter is in inches. (For metric: RPM = (Vc × 1000) / (π × D), where Vc is in m/min and D is in mm).",
          type: "text"
        },
        {
          title: "Table Feed Rate Calculation (IPM)",
          content: "Feed rate is the speed at which the workpiece advances into the cutter. It depends on spindle RPM, number of flutes (teeth) on the cutter, and the recommended chip load (Feed per Tooth - Fz).\n\nFormula: Feed Rate (F) = RPM × Flutes (N) × Chip Load (Fz)\nWhere: Feed Rate is in inches per minute (IPM) or mm per minute.",
          type: "text"
        },
        {
          title: "Starting Parameters Table (Carbide Tooling)",
          content: "Starting guideline speeds and feeds for general machining (roughing cuts) using standard carbide end mills:",
          type: "table",
          tableData: {
            headers: ["Material", "Cutting Speed (SFM)", "Cutting Speed (m/min)", "Recommended Chip Load (1/2\" End Mill)"],
            rows: [
              ["Aluminium (6061-T6)", "800 - 1500", "240 - 450", "0.05 - 0.10 mm per tooth (0.002\" - 0.004\")"],
              ["Mild Steel (1018)", "250 - 450", "75 - 135", "0.03 - 0.08 mm per tooth (0.001\" - 0.003\")"],
              ["Stainless Steel (304)", "150 - 250", "45 - 75", "0.02 - 0.05 mm per tooth (0.0008\" - 0.002\")"],
              ["Titanium (Grade 5)", "80 - 150", "24 - 45", "0.02 - 0.04 mm per tooth (0.0008\" - 0.0015\")"]
            ]
          }
        }
      ],
      keyPoints: [
        "Spindle RPM is determined by cutter diameter and material cutting speed.",
        "Table feed rate depends on spindle RPM, flute count, and chip thickness per tooth.",
        "Excessive RPM causes friction and heat, destroying the cutter's edge. Too low feed rate causes rubbing and fast wear."
      ],
      tips: [
        "When milling tough materials, use climb milling instead of conventional milling to reduce heat and improve surface finish."
      ],
      warnings: [
        "Never calculate feed rate without verifying tool diameter and material compatibility. Running carbide tools too slow in hard steels can cause immediate chipping of the cutting edges."
      ]
    }
  },
  {
    id: "surface-finish",
    slug: "surface-finish",
    title: "Surface Finish Guide",
    description: "Understanding surface roughness parameters (Ra, Rz, Rmax), machining symbols, and typical roughness values for manufacturing processes.",
    category: "manufacturing",
    module: "tools",
    order: 3,
    content: {
      overview: "Surface finish (also known as surface texture or roughness) describes the local deviations of a material surface from its perfect nominal plane. Roughness is defined using statistical parameters that describe peak-to-valley heights. In engineering drawings, surface roughness is controlled using standardized symbols and values to ensure parts mate, seal, slide, or resist fatigue correctly.",
      sections: [
        {
          title: "Key Roughness Parameters",
          content: "Roughness is measured in micrometers (μm) or microinches (μin):\n\n• **Ra (Roughness Average)**: The arithmetic average of all absolute values of surface deviations from the mean line over the evaluation length. It is the most widely used profile parameter.\n• **Rz (Ten-Point Mean Roughness)**: The average distance between the five highest peaks and five deepest valleys within the evaluation length. Rz is more sensitive to isolated peaks or scratches than Ra.\n• **Rt (Total Height)**: The absolute maximum distance between the highest peak and lowest valley over the entire evaluation length.",
          type: "text"
        },
        {
          title: "Roughness Values by Process",
          content: "Typical surface roughness values (Ra) achieved by various manufacturing processes:",
          type: "table",
          tableData: {
            headers: ["Process", "Roughness Ra (μm)", "Roughness Ra (μin)", "Cost Impact / Notes"],
            rows: [
              ["Flame Cutting", "6.3 - 25.0", "250 - 1000", "Very rough edge, requires secondary machining for fits."],
              ["Sand Casting", "3.2 - 12.5", "125 - 500", "Standard cast surface, rough texture."],
              ["CNC Milling (Rough)", "1.6 - 6.3", "63 - 250", "Economical machining, visible tool marks."],
              ["CNC Milling (Finish)", "0.8 - 1.6", "32 - 63", "Good standard machining, smooth to touch."],
              ["Precision Grinding", "0.2 - 0.8", "8 - 32", "High cost, required for bearing journals and seals."],
              ["Superfinishing / Lapping", "< 0.05 - 0.2", "< 2 - 8", "Extremely high cost, mirror finish, used for optical surfaces."]
            ]
          }
        }
      ],
      keyPoints: [
        "Ra is the arithmetic average roughness; Rz is the average peak-to-valley height.",
        "Tighter surface finish requirements increase manufacturing costs exponentially.",
        "Surface finish symbols on drawings specify the maximum allowed roughness value and the process direction (lay)."
      ],
      tips: [
        "For static O-ring seals, a maximum surface finish of Ra 1.6 μm is typical. For dynamic seals (like piston rods), a much smoother Ra 0.4 μm is required to prevent seal wear."
      ],
      warnings: [
        "Specifying an overly tight surface finish (e.g. Ra 0.4 on a non-mating cosmetic bracket) can double the machining cycle time and cost for no functional benefit."
      ]
    }
  }
];
