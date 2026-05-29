import { EngineeringTopic } from "@/types";

export const materialsData: EngineeringTopic[] = [
  {
    id: "steel-grades",
    slug: "steel-grades",
    title: "Steel Grades & Selection",
    description: "Understanding carbon steels, alloy steels, tool steels, and stainless steels, including their chemical composition and typical mechanical properties.",
    category: "materials",
    module: "tools",
    order: 1,
    content: {
      overview: "Steel is an alloy of iron and carbon, often alloyed with other elements to enhance strength, wear resistance, toughness, and corrosion resistance. Selecting the correct steel grade is one of the most critical decisions in design engineering, affecting machining ease, heat treatability, load capacity, and weight.",
      sections: [
        {
          title: "Classification of Steels",
          content: "Steels are generally grouped into four main categories:\n\n• **Carbon Steels**: Contain only iron, carbon, and minor manganese/silicon. Grouped into low-carbon (mild steel, <0.3% C), medium-carbon (0.3% - 0.6% C, responsive to heat treatment), and high-carbon (>0.6% C, high wear resistance but brittle).\n• **Alloy Steels**: Contain alloying elements like chromium, nickel, molybdenum, and vanadium to increase hardenability and toughness (e.g., 4140, 4340).\n• **Stainless Steels**: Contain a minimum of 10.5% chromium to provide excellent corrosion resistance. Divided into Austenitic (300 series, non-magnetic), Martensitic (400 series, hardenable), and Duplex.\n• **Tool Steels**: Formulated for extreme hardness, wear resistance, and red-hardness. Grouped into water-hardening (W), oil-hardening (O), air-hardening (A), and high-speed (M/T) tool steels.",
          type: "text"
        },
        {
          title: "Common Engineering Steel Grades",
          content: "A comparison of widely used steel grades in machine design:",
          type: "table",
          tableData: {
            headers: ["AISI/SAE Grade", "Category", "Yield Strength (MPa)", "Typical Applications"],
            rows: [
              ["1018", "Low-Carbon Steel", "370", "General brackets, spacers, shafts. Easily welded and machined, but cannot be direct-hardened (case-hardening only)."],
              ["1045", "Medium-Carbon Steel", "530", "Gears, axles, crank shafts, studs. Can be induction hardened for localized wear resistance."],
              ["4140", "Chromoly Alloy Steel", "655 (annealed) / 950+", "High-strength bolts, drive shafts, structural components. Responsive to heat treatment (quench and temper)."],
              ["304", "Austenitic Stainless", "215", "Food machinery, chemical tanks, fasteners. Excellent corrosion resistance, but gummy to machine; cannot be heat-hardened."],
              ["416", "Martensitic Stainless", "275", "Screws, valves, pump shafts. Free-machining stainless steel that can be heat-treated to high hardness (HRC 40+)."],
              ["D2", "Air-Hardening Tool Steel", "N/A (harden to HRC 58-62)", "Stamping dies, shear blades, industrial knives. Extreme wear resistance and stability during heat treatment."]
            ]
          }
        }
      ],
      keyPoints: [
        "Carbon content dictates the maximum hardness a steel can achieve via heat treatment.",
        "Alloy steels add nickel, chrome, and moly to allow deep, through-hardening of thick parts.",
        "Austenitic stainless steels (304/316) cannot be hardened by heat treatment, only by work hardening."
      ],
      tips: [
        "If a part requires both high surface hardness (for wear resistance) and a tough core (to resist shock), use 1018 case-hardened (carburized) steel or 4140 induction-hardened steel."
      ],
      warnings: [
        "Do not weld medium-carbon or alloy steels (like 1045 or 4140) without pre-heating and post-weld stress relief, as this causes hydrogen embrittlement and cracking in the weld zone."
      ]
    }
  },
  {
    id: "aluminium-grades",
    slug: "aluminium-grades",
    title: "Aluminium Grades & Tempers",
    description: "Selection guide for structural aluminium alloys, understanding the temper designation system (T4, T6, H32), and mechanical comparisons.",
    category: "materials",
    module: "tools",
    order: 2,
    content: {
      overview: "Aluminium alloys are widely used in engineering due to their high strength-to-weight ratio (roughly 1/3 the density of steel), excellent corrosion resistance, high thermal/electrical conductivity, and ease of machining. Alloys are classified into series based on their primary alloying elements, and their strength is modified using temper designations.",
      sections: [
        {
          title: "The 4-Digit Alloy Classification",
          content: "Aluminium alloys are grouped into series from 1xxx to 8xxx:\n\n• **1xxx Series**: Pure aluminium (>99%). Low strength, excellent electrical conductivity.\n• **2xxx Series**: Copper alloyed. High strength, used in aerospace (e.g. 2024), but susceptible to stress-corrosion cracking and generally non-weldable.\n• **5xxx Series**: Magnesium alloyed. Excellent corrosion resistance in marine environments, highly weldable (e.g. 5052).\n• **6xxx Series**: Silicon and Magnesium alloyed. The most versatile engineering alloys. Easily extruded, machined, and heat-treated (e.g. 6061).\n• **7xxx Series**: Zinc alloyed. Ultra-high strength, used in aircraft frames and high-stress structural parts (e.g. 7075).",
          type: "text"
        },
        {
          title: "Understanding Tempers (O, H, T)",
          content: "Tempers designate how the material was processed to achieve its mechanical properties:\n\n• **F**: As fabricated. No special controls.\n• **O**: Annealed (softest, highly ductile state).\n• **H**: Strain hardened (for non-heat-treatable alloys like 5xxx). e.g., H32 represents strain hardened and stabilized.\n• **T**: Thermally treated (heat-treated) to produce stable tempers. e.g., **T4** is solution heat-treated and naturally aged; **T6** is solution heat-treated and artificially aged to achieve peak strength.",
          type: "text"
        },
        {
          title: "Common Engineering Aluminium Alloys",
          content: "A comparison of standard aluminium alloys and their mechanical properties:",
          type: "table",
          tableData: {
            headers: ["Alloy & Temper", "Series Category", "Yield Strength (MPa)", "Tensile Strength (MPa)", "Key Applications / Notes"],
            rows: [
              ["6061-T6", "6xxx (Si/Mg)", "276", "310", "The standard utility alloy. Structurally strong, easily machined, weldable, and anodizes beautifully."],
              ["7075-T6", "7xxx (Zinc)", "503", "572", "Aircraft structural parts, high-stress blocks, gears. Yield strength matches low-carbon steel, but has poor weldability and lower corrosion resistance."],
              ["5052-H32", "5xxx (Mg)", "193", "228", "Sheet metal enclosures, marine brackets, pressure vessels. Excellent bend ductility, highly weldable, and resistant to salt-water corrosion."],
              ["2024-T3", "2xxx (Copper)", "345", "483", "Aerospace structural skins, tension components. High fatigue resistance, but highly prone to corrosion and very difficult to weld."]
            ]
          }
        }
      ],
      keyPoints: [
        "6061-T6 is the default structural aluminium alloy for general machining and structural brackets.",
        "7075-T6 offers near-steel strength but is expensive and cannot be welded easily.",
        "Weldable aluminium alloys (like 6061) lose up to 40% of their yield strength in the heat-affected zone (HAZ) unless re-heat-treated post welding."
      ],
      tips: [
        "When bending sheet metal, use 5052-H32 instead of 6061-T6. 6061-T6 is prone to cracking along the bend radius unless annealed or bent over a large radius."
      ],
      warnings: [
        "Do not use 7075-T6 in high-temperature environments (above 100°C), as it degrades its temper and causes dramatic loss of yield strength."
      ]
    }
  },
  {
    id: "hardness-conversion",
    slug: "hardness-conversion",
    title: "Hardness Scales & Conversion",
    description: "Reference guide for converting between Rockwell C (HRC), Rockwell B (HRB), Brinell (HB), Vickers (HV) scales and approximate tensile strength.",
    category: "materials",
    module: "tools",
    order: 3,
    content: {
      overview: "Hardness is the measure of a material's resistance to localized plastic deformation (such as indentation or scratching). Hardness values are obtained by pressing a diamond or steel ball indenter into the material surface under a specific load and measuring the indentation size. Different scales are used depending on material hardness: Rockwell C for hardened steels, Rockwell B for softer alloys, Brinell for castings and forgings, and Vickers for micro-indentation analysis.",
      sections: [
        {
          title: "Hardness Scales Overview",
          content: "• **Rockwell C (HRC)**: Uses a 120° diamond cone and 150 kg load. Used for hardened steels, tool steels, and hard alloy coatings.\n• **Rockwell B (HRB)**: Uses a 1/16\" steel ball and 100 kg load. Used for soft copper, brass, aluminium, and mild steels.\n• **Brinell (HB)**: Uses a 10 mm tungsten carbide ball and up to 3000 kg load. Measures macro-hardness, useful for cast iron and castings with uneven microstructure.\n• **Vickers (HV)**: Uses a pyramid diamond indenter. The micro-indentation scale used for testing single grains, thin sheets, or carburized case layers.",
          type: "text"
        },
        {
          title: "Approximate Hardness Conversion Table (Steels)",
          content: "Equivalent values across major scales and approximate tensile strength for carbon/alloy steels:",
          type: "table",
          tableData: {
            headers: ["Rockwell C (HRC)", "Rockwell B (HRB)", "Vickers (HV)", "Brinell (HB)", "Approx. Tensile Strength (MPa)"],
            rows: [
              ["60", "—", "697", "590", "2200 (File hard, extreme wear, brittle)"],
              ["50", "—", "513", "481", "1720 (High wear, shaft gears, springs)"],
              ["40", "—", "392", "371", "1250 (High-strength structural studs, tough shaft)"],
              ["30", "—", "302", "286", "950 (Quenched and tempered alloy steel, machineable)"],
              ["20", "98", "230", "218", "720 (Annealed alloy steel, structural beams)"],
              ["—", "90", "185", "176", "580 (Standard hot-rolled mild steel, easy to cut)"],
              ["—", "70", "125", "121", "400 (Soft, fully annealed low carbon steel)"]
            ]
          }
        }
      ],
      keyPoints: [
        "Hardness is directly proportional to tensile strength in structural steels.",
        "HRC is the standard for hardened steels; HRB is used for soft metals; HB is standard for cast structures.",
        "File hardness starts at approximately 60 HRC; standard machinist drills and end mills are typically 60-65 HRC (or carbide at 80+ HRC)."
      ],
      tips: [
        "For parts that must be machined after heat treatment, specify a maximum hardness of 35 HRC. Above 40 HRC, machining requires specialized carbide tooling or grinding operations."
      ],
      warnings: [
        "Hardness conversions are empirical approximations. A conversion table for steel cannot be used for brass, copper, or aluminium, as their elastic modulus and work-hardening rates are different."
      ]
    }
  }
];
