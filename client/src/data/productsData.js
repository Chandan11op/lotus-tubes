/**
 * Lotus Tubes - Verified Master Product Catalogue Dataset
 * Extends the 20 Core Priority Launch Products to the full 55+ verified catalogue items
 * conforming to ASTM A270, BS 4825, ASME BPE, 3A, DIN 11851, and SMS standards.
 */

import { productVideosManifest } from './productVideosManifest.js';
import { PRODUCT_SLUG_TO_PDF } from './productCatalogueMap.js';

const RAW_PRODUCTS = [
  // 1. SS 316L EP Pipe (Priority 1)
  {
    id: "ss-316l-ep-pipe",
    name: "SS 316L Electro Polished (EP) Sanitary Pipe",
    slug: "ss-316l-ep-pipe",
    sku: "LT-PIP-316L-EP",
    category: "Sanitary Pipes & Tubes",
    categorySlug: "sanitary-pipes",
    priorityRank: 1,
    featured: true,
    launchReady: true,
    material: "SS 316L",
    finish: "Electro Polished (EP)",
    roughness: "Ra ≤ 0.38 µm (15 µin) Inside, Ra ≤ 0.8 µm Outside",
    manufacturingType: "Seamless or Welded",
    standard: "ASTM A270 / ASTM A269",
    connection: "Plain End / TC Ferrules on request",
    sizes: "1/2\" to 4\" OD (12.7 mm to 101.6 mm)",
    wallThickness: "1.2 mm, 1.5 mm, 1.65 mm (16G), 2.0 mm",
    length: "6.0 Meters Standard (Custom cut lengths available)",
    mtc: "EN 10204 3.1 Material Test Certificate supplied",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch from Mumbai warehouse for standard sizes",
    image: "/F.Assets/images/products/SS EP PIPE/TPM-10.jpg",
    images: [
      "/F.Assets/images/products/SS EP PIPE/TPM-10.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-11.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-12.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-13.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-10.jpg"
    ],
    overview: "SS 316L Electro Polished Sanitary Pipe is the gold standard for high-purity pharmaceutical, biotechnology, and sterile process applications. The electrochemical polishing process removes surface microscopic peaks and crevices, delivering ultra-smooth hygienic contact surfaces that eliminate bacterial harborage, minimize biofilm formation, and resist corrosive cleaning agents.",
    applications: [
      "Water For Injection (WFI) loops",
      "Bio-pharmaceutical bulk manufacturing",
      "High-purity sterile liquid transfer",
      "Critical cleanroom piping",
      "Biotech fermenter piping"
    ],
    seo: {
      title: "SS 316L Electro Polished Sanitary Pipe Supplier Mumbai | Lotus Tubes",
      metaDescription: "Buy ASTM A270 SS 316L Electro Polished (EP) sanitary pipes in Mumbai, India. Certified Ra ≤ 0.38 µm, EN 10204 3.1 MTC, ready stock 1/2\" to 4\" OD.",
      keywords: ["SS 316L EP pipe", "electro polished sanitary pipe", "ASTM A270 pipe Mumbai", "pharma stainless tube"]
    }
  },
  // 2. SS 304 EP Pipe (Priority 2)
  {
    id: "ss-304-ep-pipe",
    name: "SS 304 Electro Polished (EP) Sanitary Pipe",
    slug: "ss-304-ep-pipe",
    sku: "LT-PIP-304-EP",
    category: "Sanitary Pipes & Tubes",
    categorySlug: "sanitary-pipes",
    priorityRank: 2,
    featured: true,
    launchReady: true,
    material: "SS 304",
    finish: "Electro Polished (EP)",
    roughness: "Ra ≤ 0.4 µm (16 µin) Inside, Ra ≤ 0.8 µm Outside",
    manufacturingType: "Welded or Seamless",
    standard: "ASTM A270 / 3-A Sanitary",
    connection: "Plain End / Butt Weld / TC Ferrules on request",
    sizes: "1/2\" to 4\" OD (12.7 mm to 101.6 mm)",
    wallThickness: "1.2 mm, 1.5 mm, 1.65 mm (16G), 2.0 mm",
    length: "6.0 Meters standard (Custom cut lengths available)",
    mtc: "EN 10204 3.1 Material Test Certificate supplied upon dispatch",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch from Mumbai warehouse for standard sizes",
    image: "/F.Assets/images/products/SS EP PIPE/TPM-10.jpg",
    images: [
      "/F.Assets/images/products/SS EP PIPE/TPM-10.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-11.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-12.jpg"
    ],
    overview: "SS 304 Electro Polished (EP) Sanitary Pipes provide an ultra-smooth internal electropolished bore (Ra ≤ 0.4 µm) conforming to ASTM A270 and 3-A standards. Specifically engineered for food, dairy, brewery, and beverage fluid processing loops requiring superior cleanability, residue-free CIP drainage, and high corrosion resistance at cost-efficient operating economics.",
    applications: [
      "Dairy milk reception and pasteurization skids",
      "Brewery cellar fluid conveyance and fermentation lines",
      "Sanitary beverage, soft drink, and fruit juice blending",
      "Food ingredient transfer and liquid sugar handling",
      "Clean-In-Place (CIP) return and distribution loops"
    ],
    seo: {
      title: "SS 304 EP Sanitary Pipe | ASTM A270 Hygienic Tubing | Lotus Tubes Mumbai",
      metaDescription: "SS 304 Electro Polished (EP) sanitary pipes for dairy, brewery, and food processing. Ra ≤ 0.4 µm internal finish, ASTM A270 compliance, EN 10204 3.1 MTC.",
      keywords: ["SS 304 EP pipe", "sanitary milk pipe", "hygienic tube SS 304", "ASTM A270 dairy tubing"]
    }
  },
  // 3. SS 316L MP Pipe (Priority 3)
  {
    id: "ss-316l-mp-pipe",
    name: "SS 316L Mechanical Polished (MP) Sanitary Pipe",
    slug: "ss-316l-mp-pipe",
    sku: "LT-PIP-316L-MP",
    category: "Sanitary Pipes & Tubes",
    categorySlug: "sanitary-pipes",
    priorityRank: 3,
    featured: true,
    launchReady: true,
    material: "SS 316L",
    finish: "Mechanical Polished (MP)",
    roughness: "Ra ≤ 0.8 µm (320 Grit / 400 Grit)",
    manufacturingType: "Welded",
    standard: "ASTM A270",
    connection: "Butt Weld / Plain End",
    sizes: "3/4\" to 4\" OD",
    wallThickness: "1.5 mm, 1.65 mm, 2.0 mm",
    length: "6.0 Meters",
    mtc: "Available with chemical & mechanical analysis",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Standard stock available",
    image: "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg",
    images: [
      "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-14.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-15.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-17.jpg"
    ],
    overview: "Precision mechanically polished SS 316L tube designed for sanitary process piping where electro-polishing is not mandatorily specified, delivering superior molybdenum-assisted corrosion resistance.",
    applications: [
      "Personal care formulations",
      "Nutraceuticals transfer",
      "Purified water distribution",
      "Food sauce and condiment lines"
    ],
    seo: {
      title: "SS 316L Mechanical Polished Sanitary Pipe | Lotus Tubes",
      metaDescription: "SS 316L MP sanitary tubing 320/400 grit mechanical polish. High corrosion resistance for chemical, food and pharmaceutical process piping.",
      keywords: ["SS 316L MP pipe", "mechanically polished tube", "320 grit sanitary pipe"]
    }
  },
  // 4. SS 304 MP Pipe (Priority 4)
  {
    id: "ss-304-mp-pipe",
    name: "SS 304 Mechanical Polished (MP) Sanitary Pipe",
    slug: "ss-304-mp-pipe",
    sku: "LT-PIP-304-MP",
    category: "Sanitary Pipes & Tubes",
    categorySlug: "sanitary-pipes",
    priorityRank: 4,
    featured: true,
    launchReady: true,
    material: "SS 304",
    finish: "Mechanical Polished (MP)",
    roughness: "Ra ≤ 0.8 µm",
    manufacturingType: "Welded",
    standard: "ASTM A270",
    connection: "Butt Weld / Plain End",
    sizes: "1/2\" to 4\" OD",
    wallThickness: "1.2 mm to 2.0 mm",
    length: "6.0 Meters",
    mtc: "Available on dispatch",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Ex-stock Mumbai",
    image: "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg",
    images: [
      "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg"
    ],
    overview: "Economical and dependable mechanically polished SS 304 tube, offering robust hygienic flow surfaces for clean utility, brewery fermentation, and dairy fluid routing.",
    applications: [
      "Brewery cellar transfer",
      "Dairy reception and storage",
      "Syrup blending lines",
      "Cosmetic intermediate transfer"
    ]
  },
  // 5. SS 316L Sanitary Fittings
  {
    id: "ss-316l-fittings-range",
    name: "SS 316L Sanitary Pipe Fittings Range",
    slug: "ss-316l-fittings-range",
    sku: "LT-FIT-316L-SERIES",
    category: "Sanitary Pipe Fittings",
    categorySlug: "sanitary-fittings",
    priorityRank: 5,
    featured: true,
    launchReady: true,
    material: "SS 316L",
    finish: "Mirror EP / MP Finish",
    roughness: "Ra ≤ 0.4 µm",
    manufacturingType: "Cold Formed & Precision Machined",
    standard: "BS 4825 / ASTM A270 / 3A",
    connection: "Butt Weld / Tri-Clamp Ends",
    sizes: "1/2\" to 4\" OD",
    wallThickness: "1.2 mm to 2.0 mm",
    length: "Standard dimensions",
    mtc: "EN 10204 3.1 Supplied",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch from Mumbai",
    image: "/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg",
    images: [
      "/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg",
      "/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg",
      "/F.Assets/images/products/SS BUTWELDED ELBOW/TPM-136.jpg",
      "/F.Assets/images/products/SS EQUAL TEE/TPM-103.jpg"
    ],
    overview: "Comprehensive suite of SS 316L hygienic pipe fittings including bends, tees, reducers, and crosses engineered for pharmaceutical, biotechnology, and aseptic dairy process loops.",
    applications: ["Aseptic process manifolds", "Pharma WFI loops", "Sterile mixing skids"]
  },
  // 6. SS Sanitary 90° Bend (Priority 6)
  {
    id: "ss-sanitary-90-bend",
    name: "SS Sanitary 90° Bend (SS 304 & SS 316L)",
    slug: "ss-sanitary-90-bend",
    sku: "LT-FIT-90-BEND",
    category: "Sanitary Pipe Fittings",
    categorySlug: "sanitary-fittings",
    priorityRank: 6,
    featured: true,
    launchReady: true,
    material: "SS 304 / SS 316L",
    finish: "Mirror / Electro Polished",
    roughness: "Ra ≤ 0.4 µm Inside",
    manufacturingType: "Cold Formed / Mandrel Bent",
    standard: "BS 4825 / ASTM A270",
    connection: "Butt Weld / Tri-Clamp Ends",
    sizes: "1/2\" to 4\" (12.7 mm to 101.6 mm)",
    wallThickness: "1.2 mm, 1.5 mm, 1.65 mm, 2.0 mm",
    length: "Standard centerline radius 1.5D",
    mtc: "EN 10204 3.1 Certificate",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch from Mumbai",
    image: "/F.Assets/images/products/SS LONG BEND/TPM-100.jpg",
    images: [
      "/F.Assets/images/products/SS LONG BEND/TPM-100.jpg",
      "/F.Assets/images/products/SS LONG BEND/TPM-101.jpg",
      "/F.Assets/images/products/SS LONG BEND/TPM-102.jpg",
      "/F.Assets/images/products/SS BUTWELDED ELBOW/TPM-136.jpg",
      "/F.Assets/images/products/SS TC BEND/TPM-177.jpg"
    ],
    overview: "Precision mandrel-bent 90° hygienic elbow engineered to provide smooth laminar fluid redirection without turbulent dead-legs, material thinning, or surface micro-fissures in sanitary process piping.",
    applications: [
      "Pharmaceutical fluid redirection",
      "Dairy CIP loop turns",
      "Food slurry conveyance",
      "Brewery cellar manifolds"
    ],
    seo: {
      title: "SS Sanitary 90 Degree Bend Manufacturer Mumbai | Lotus Tubes",
      metaDescription: "Buy SS 304 & SS 316L sanitary 90° bends. Butt weld & Tri-Clamp ends, BS 4825 standard, Ra ≤ 0.4 µm. Ready stock at Lotus Tubes Mumbai.",
      keywords: ["sanitary 90 bend", "SS 316L hygienic bend", "TC 90 elbow", "BS 4825 bend"]
    }
  },
  // 7. SS Sanitary Equal Tee (Priority 7)
  {
    id: "ss-sanitary-equal-tee",
    name: "SS Sanitary Equal Tee (SS 304 & SS 316L)",
    slug: "ss-sanitary-equal-tee",
    sku: "LT-FIT-EQ-TEE",
    category: "Sanitary Pipe Fittings",
    categorySlug: "sanitary-fittings",
    priorityRank: 7,
    featured: true,
    launchReady: true,
    material: "SS 304 / SS 316L",
    finish: "Electro Polished / Mechanical Polished",
    roughness: "Ra ≤ 0.4 µm",
    manufacturingType: "Hydraulic Pulled / Cold Extruded",
    standard: "BS 4825 / 3A Standards",
    connection: "Welded Ends or Tri-Clamp Ends",
    sizes: "1/2\" to 4\" Equal Connections",
    wallThickness: "1.2 mm, 1.5 mm, 1.65 mm, 2.0 mm",
    length: "Equal branch & run dimensions",
    mtc: "EN 10204 3.1 Certificate",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Ex-stock Mumbai",
    image: "/F.Assets/images/products/SS EQUAL TEE/TPM-103.jpg",
    images: [
      "/F.Assets/images/products/SS EQUAL TEE/TPM-103.jpg",
      "/F.Assets/images/products/SS EQUAL TEE/TPM-104.jpg",
      "/F.Assets/images/products/SS EQUAL TEE/TPM-105.jpg",
      "/F.Assets/images/products/SS BUTWELDED TEE/TPM-132.jpg"
    ],
    overview: "Hygienic equal tee fitting manufactured via hydro-forming or pulled-neck extrusion to provide true uniform wall thickness and smooth branch radiuses for zero fluid stagnancy.",
    applications: [
      "Process fluid branch distribution",
      "CIP header manifolds",
      "Sampling point take-offs",
      "Steam barrier branches"
    ]
  },
  // 8. SS Sanitary Reducing Tee (Priority 8)
  {
    id: "ss-sanitary-reducing-tee",
    name: "SS Sanitary Reducing Tee",
    slug: "ss-sanitary-reducing-tee",
    sku: "LT-FIT-RED-TEE",
    category: "Sanitary Pipe Fittings",
    categorySlug: "sanitary-fittings",
    priorityRank: 8,
    featured: true,
    launchReady: true,
    material: "SS 304 / SS 316L",
    finish: "Mirror EP / MP Finish",
    roughness: "Ra ≤ 0.4 µm",
    manufacturingType: "Drawn Neck Seamless",
    standard: "BS 4825 / 3A Standards",
    connection: "Butt Weld / TC Clamp Ends",
    sizes: "1\" x 1/2\" up to 4\" x 2\"",
    wallThickness: "Standard hygienic gauge",
    length: "Reducing branch design",
    mtc: "EN 10204 3.1 Supplied",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch for standard reductions",
<<<<<<< HEAD
    image: "/assets/images/products-studio/ss-sanitary-reducing-tee.png",
    images: [
      "/assets/images/products-studio/ss-sanitary-reducing-tee.png",
      "/assets/images/products images/SS EQUAL TEE/TPM-106.jpg"
=======
    image: "/F.Assets/images/products/SS BUTWELDED TEE/TPM-132.jpg",
    images: [
      "/F.Assets/images/products/SS BUTWELDED TEE/TPM-132.jpg",
      "/F.Assets/images/products/SS BUTWELDED TEE/TPM-133.jpg",
      "/F.Assets/images/products/SS EQUAL TEE/TPM-106.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
    ],
    overview: "Sanitary reducing tee providing high-purity branch takeoff to a smaller pipe diameter while maintaining full hydraulic efficiency and sanitary washdown capabilities.",
    applications: [
      "Instrumentation branch lines",
      "Secondary CIP feeding",
      "Sampling valve takeoffs",
      "Dosing pump feed points"
    ]
  },
  // 9. SS Sanitary Concentric Reducer (Priority 9)
  {
    id: "ss-sanitary-concentric-reducer",
    name: "SS Sanitary Concentric Reducer",
    slug: "ss-sanitary-concentric-reducer",
    sku: "LT-FIT-CON-RED",
    category: "Sanitary Pipe Fittings",
    categorySlug: "sanitary-fittings",
    priorityRank: 9,
    featured: true,
    launchReady: true,
    material: "SS 304 / SS 316L",
    finish: "Smooth EP / MP Polish",
    roughness: "Ra ≤ 0.38 µm",
    manufacturingType: "Hydraulically Formed Seamless",
    standard: "BS 4825 / ASTM A270",
    connection: "Butt Weld / TC Clamp Ends",
    sizes: "3/4\" x 1/2\" to 4\" x 3\"",
    wallThickness: "1.5 mm, 1.65 mm, 2.0 mm",
    length: "Standard transition slope",
    mtc: "EN 10204 3.1 Certified",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Ready stock Mumbai",
    image: "/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-121.jpg",
    images: [
      "/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-121.jpg",
      "/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-122.jpg",
      "/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-123.jpg",
      "/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-124.jpg"
    ],
    overview: "Hygienic concentric reducer engineered for vertical pipeline sections, delivering smooth fluid acceleration/deceleration between differing pipe sizes with zero pooling pockets.",
    applications: [
      "Vertical fluid drop lines",
      "Pump inlet/discharge transitions",
      "Mixing vessel feed lines",
      "Header size steps"
    ]
  },
  // 10. SS Sanitary Eccentric Reducer (Priority 10)
  {
    id: "ss-sanitary-eccentric-reducer",
    name: "SS Sanitary Eccentric Reducer",
    slug: "ss-sanitary-eccentric-reducer",
    sku: "LT-FIT-ECC-RED",
    category: "Sanitary Pipe Fittings",
    categorySlug: "sanitary-fittings",
    priorityRank: 10,
    featured: true,
    launchReady: true,
    material: "SS 304 / SS 316L",
    finish: "Mirror EP / MP Finish",
    roughness: "Ra ≤ 0.38 µm",
    manufacturingType: "Formed Flat-Side Design",
    standard: "BS 4825 / 3A Standards",
    connection: "Butt Weld / Tri-Clamp Ends",
    sizes: "1\" x 3/4\" to 4\" x 2\"",
    wallThickness: "1.5 mm to 2.0 mm",
    length: "Standard flat-side slope",
    mtc: "EN 10204 3.1 Supplied",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Ready stock Mumbai",
<<<<<<< HEAD
    image: "/assets/images/products-studio/ss-sanitary-eccentric-reducer.png",
    images: [
      "/assets/images/products-studio/ss-sanitary-eccentric-reducer.png"
=======
    image: "/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-121.jpg",
    images: [
      "/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-121.jpg",
      "/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-121.jpg",
      "/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-121.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
    ],
    overview: "Flat-on-bottom eccentric reducer critical for horizontal sanitary pipe runs, preventing liquid accumulation and air pockets during draining and CIP cleaning.",
    applications: [
      "Horizontal sanitary drain lines",
      "Pump suction headers",
      "Self-draining CIP process loops",
      "Liquid transfer lines"
    ]
  },
  // 11. Tri-Clamp Ferrule (Priority 11)
  {
    id: "ss-tri-clamp-ferrule",
    name: "SS Tri-Clamp Ferrule (Long & Short)",
    slug: "ss-tri-clamp-ferrule",
    sku: "LT-TC-FERR",
    category: "Tri-Clamp Fittings & Components",
    categorySlug: "tri-clamp",
    priorityRank: 11,
    featured: true,
    launchReady: true,
    material: "SS 304 / SS 316L",
    finish: "CNC Machined, Mirror / EP Finish",
    roughness: "Ra ≤ 0.38 µm (15 µin) on gasket face",
    manufacturingType: "Forged Bar CNC Machined",
    standard: "BS 4825 Part 3 / 3A Standards",
    connection: "Butt Weld to Tri-Clamp Face",
    sizes: "1/2\" to 6\" (12.7 mm to 152.4 mm)",
    wallThickness: "1.2 mm, 1.5 mm, 1.65 mm, 2.0 mm",
    length: "Short (12.7 mm) / Long (21.5 mm / 28.6 mm)",
    mtc: "EN 10204 3.1 Material Certificate",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch from Mumbai",
    image: "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-394.jpg",
    images: [
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-394.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-395.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-389.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-392.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-390.jpg"
    ],
    overview: "High-precision CNC machined Tri-Clamp ferrules featuring mirror-polished gasket faces and precision weld necks designed for smooth orbital welding without distortion.",
    applications: [
      "Hygienic equipment connection",
      "Modular process pipe joints",
      "Filter housing connections",
      "CIP washdown points"
    ]
  },
  // 12. Tri-Clamp Clamp (Priority 12)
  {
    id: "ss-tri-clamp-clamp",
    name: "SS Tri-Clamp Heavy Duty Clamp (Single & Double Pin)",
    slug: "ss-tri-clamp-clamp",
    sku: "LT-TC-CLAMP",
    category: "Tri-Clamp Fittings & Components",
    categorySlug: "tri-clamp",
    priorityRank: 12,
    featured: true,
    launchReady: true,
    material: "SS 304 Forged / Investment Cast",
    finish: "Vibrated & Polished",
    roughness: "Clean Industrial Polish",
    manufacturingType: "Investment Cast / Precision Forged",
    standard: "3A Sanitary Standard Compatible",
    connection: "Quick Disassembly Wing Nut",
    sizes: "1/2\" to 8\" Clamp Diameters",
    wallThickness: "Heavy duty cross-section",
    length: "Single Pin & Double Pin Hinged",
    mtc: "Material Composition Certificate",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch",
    image: "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-396.jpg",
    video: "/assets/videos/products/ss-tri-clamp-clamp/showcase.mp4",
    images: [
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-396.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-388.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-391.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-393.jpg"
    ],
    overview: "Robust investment cast SS 304 sanitary Tri-Clamps engineered to exert balanced circumferential compression across gasket faces for leak-free, tool-free joint closure.",
    applications: [
      "Frequent pipeline disassembly points",
      "Tank manway connections",
      "Process filtration skids"
    ]
  },
  // 13. Silicone Tri-Clamp Gasket (Priority 13)
  {
    id: "silicone-tri-clamp-gasket",
    name: "Silicone Tri-Clamp Gasket (Platinum Cured)",
    slug: "silicone-tri-clamp-gasket",
    sku: "LT-GSK-SIL",
    category: "Sanitary Gaskets",
    categorySlug: "gaskets",
    priorityRank: 13,
    featured: true,
    launchReady: true,
    material: "Medical Grade Platinum-Cured Silicone",
    finish: "Translucent / White Molded",
    roughness: "Smooth non-stick surface",
    manufacturingType: "Compression Molded",
    standard: "FDA 21 CFR 177.2600 & USP Class VI",
    connection: "Standard Tri-Clamp Grooved Face",
    sizes: "1/2\" to 6\" (12.7 mm to 152.4 mm)",
    wallThickness: "Flanged or Unflanged Profile",
    length: "Temperature range: -50°C to +200°C",
    mtc: "FDA Compliance Certificate",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch from Mumbai",
<<<<<<< HEAD
    image: "/assets/images/products-studio/silicone-tri-clamp-gasket.png",
    images: [
      "/assets/images/products-studio/silicone-tri-clamp-gasket.png"
=======
    image: "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-391.jpg",
    images: [
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-391.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-390.jpg",
      "/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-377.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
    ],
    overview: "Platinum-cured medical grade silicone TC gaskets ensuring zero extractables, superior low-temperature flexibility, and tight hygienic joint sealing without intrusion into the pipe bore.",
    applications: [
      "WFI loops and clean steam lines",
      "Injectable pharmaceutical filling",
      "Bioreactor sterile sampling ports"
    ]
  },
  // 14. SS SMS Union (Priority 14)
  {
    id: "ss-sms-union",
    name: "SS SMS Union Complete (Nut, Liner, Male Part & Gasket)",
    slug: "ss-sms-union",
    sku: "LT-SMS-UNION",
    category: "Tri-Clamp Fittings & Components",
    categorySlug: "tri-clamp",
    priorityRank: 14,
    featured: true,
    launchReady: true,
    material: "SS 304 / SS 316L",
    finish: "Mirror Polish Ra ≤ 0.4 µm",
    roughness: "Ra ≤ 0.4 µm Contact Surface",
    manufacturingType: "Forged & CNC Machined",
    standard: "SMS 1145 (Swedish Milk Standard)",
    connection: "Round Slotted Nut with Butt Weld Ends",
    sizes: "1\" to 4\" (25 mm to 101.6 mm)",
    wallThickness: "Heavy duty threaded section",
    length: "Compact union length",
    mtc: "EN 10204 3.1 Supplied",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch from Mumbai",
    image: "/F.Assets/images/products/ss sms union/TPM-378.jpg",
    images: [
      "/F.Assets/images/products/ss sms union/TPM-378.jpg",
      "/F.Assets/images/products/ss sms union/TPM-379.jpg",
      "/F.Assets/images/products/ss sms union/TPM-380.jpg",
      "/F.Assets/images/products/ss sms union/TPM-26.jpg",
      "/F.Assets/images/products/ss sms union/TPM-26.jpg",
      "/F.Assets/images/products/ss sms union/SMS UNION/SMS nut_page-0001.jpg",
      "/F.Assets/images/products/ss sms union/SMS UNION/SMS liner_page-0001.jpg",
      "/F.Assets/images/products/ss sms union/SMS UNION/SMS male_page-0001.jpg"
    ],
    overview: "Complete SMS 1145 hygienic unions comprising slotted round nut, weld male part, weld liner, and food-grade gasket, offering durable threaded connections for food and beverage lines.",
    applications: [
      "Dairy pasteurizers and holding skids",
      "Juice beverage lines",
      "Brewery fermenter ports"
    ]
  },
  // 15. SS Sanitary Butterfly Valve (Priority 15)
  {
    id: "ss-sanitary-butterfly-valve",
    name: "SS Sanitary Butterfly Valve (Pull & Gripper Handle)",
    slug: "ss-sanitary-butterfly-valve",
    sku: "LT-VLV-BFV",
    category: "Manual Sanitary Valves",
    categorySlug: "manual-valves",
    priorityRank: 15,
    featured: true,
    launchReady: true,
    material: "SS 304 / SS 316L Body & Disc",
    finish: "Mirror EP Disc Ra ≤ 0.38 µm",
    roughness: "Ra ≤ 0.4 µm",
    manufacturingType: "Forged Body, CNC Machined",
    standard: "SMS / DIN / ISO / 3A Standards",
    connection: "Tri-Clamp / Butt Weld / SMS Ends",
    sizes: "1/2\" to 6\" (12.7 mm to 152.4 mm)",
    wallThickness: "Pressure rating up to 10 bar (145 psi)",
    length: "Multi-position handle (4 or 12 notch)",
    mtc: "EN 10204 3.1 & Hydrostatic Pressure Test Report",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch from Mumbai",
    image: "/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg",
    video: "/assets/videos/products/ss-sanitary-butterfly-valve/showcase.mp4",
    images: [
      "/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg",
      "/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-226.jpg",
      "/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-227.jpg",
      "/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-228.jpg",
      "/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg"
    ],
    overview: "Precision-forged sanitary butterfly valve featuring a polished streamlined disc and food-grade silicone/EPDM seal, delivering full bidirectional leak-tight shutoff with low operating torque.",
    applications: [
      "Dairy processing lines",
      "Beverage tank isolation",
      "Brewery fermentation manifolds",
      "CIP distribution skids"
    ]
  },
  // 16. SS 316L Diaphragm Valve (Priority 16)
  {
    id: "ss-316l-diaphragm-valve",
    name: "SS 316L Sanitary Diaphragm Valve (Manual Wheel)",
    slug: "ss-316l-diaphragm-valve",
    sku: "LT-VLV-DIA",
    category: "Manual Sanitary Valves",
    categorySlug: "manual-valves",
    priorityRank: 16,
    featured: true,
    launchReady: true,
    material: "SS 316L Forged Body (Low Ferrite)",
    finish: "Electro Polished Ra ≤ 0.38 µm (15 µin)",
    roughness: "Ra ≤ 0.38 µm Contact Face",
    manufacturingType: "Forged Block CNC Machined",
    standard: "ASME BPE / FDA USP Class VI",
    connection: "Tri-Clamp / Extended Butt Weld Ends",
    sizes: "1/2\" to 3\" (12.7 mm to 76.2 mm)",
    wallThickness: "Pressure rating up to 10 bar",
    length: "Weir type self-draining body design",
    mtc: "EN 10204 3.1 & FDA Diaphragm Certificate",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch for standard sizes",
    image: "/F.Assets/images/products/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg",
    images: [
      "/F.Assets/images/products/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg",
      "/F.Assets/images/products/SS DAIPHGRAM VALVE CASTING/TPM-206.jpg",
      "/F.Assets/images/products/SS DAIPHGRAM VALVE CASTING/TPM-207.jpg",
      "/F.Assets/images/products/SS DAIPHGRAM VALVE CASTING/TPM-208.jpg"
    ],
    overview: "Weir-style sanitary diaphragm valve providing complete isolation between the mechanical actuation mechanism and the high-purity process fluid, eliminating packing glands and entrapment dead-zones.",
    applications: [
      "Water For Injection (WFI) loop point-of-use",
      "Sterile pharmaceutical batching",
      "Biotech fermentation sampling",
      "Pure steam isolation"
    ]
  },
  // 17. SS 3-Piece Ball Valve (Priority 17)
  {
    id: "ss-3-piece-ball-valve-tc",
    name: "SS 3-Piece Sanitary Ball Valve with TC End",
    slug: "ss-3-piece-ball-valve-tc",
    sku: "LT-VLV-3PC-TC",
    category: "Manual Sanitary Valves",
    categorySlug: "manual-valves",
    priorityRank: 17,
    featured: true,
    launchReady: true,
    material: "SS 316L Body & Ball, Cavity Filled PTFE",
    finish: "Mirror EP Finish Ra ≤ 0.4 µm",
    roughness: "Ra ≤ 0.4 µm Full Bore",
    manufacturingType: "Investment Cast / Forged 3-Piece",
    standard: "3A & FDA Hygienic Criteria",
    connection: "Tri-Clamp Ends (Tool-Free Swing Out)",
    sizes: "1/2\" to 4\" Full Port",
    wallThickness: "High pressure rating up to 16 bar",
    length: "Lockable lever handle",
    mtc: "Hydrostatic & Material Certificate",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Ready stock Mumbai",
    image: "/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png",
    images: [
      "/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png",
      "/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png",
      "/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png",
      "/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png"
    ],
    overview: "Full-port 3-piece sanitary ball valve with cavity-filled PTFE seats preventing product stagnation around the ball sphere. Swing-out body permits in-line maintenance without disconnecting pipe ends.",
    applications: [
      "Viscous food paste handling",
      "CIP supply lines",
      "Pharmaceutical bulk liquid transfer"
    ]
  },
  // 18. Pneumatic Sanitary Ball Valve (Priority 18)
  {
    id: "pneumatic-sanitary-ball-valve",
    name: "Pneumatic Actuated Sanitary Ball Valve with TC End",
    slug: "pneumatic-sanitary-ball-valve",
    sku: "LT-VLV-PN-BV",
    category: "Pneumatic & Automated Valves",
    categorySlug: "pneumatic-valves",
    priorityRank: 18,
    featured: true,
    launchReady: true,
    material: "SS 316L Valve Body, Aluminum/SS Actuator",
    finish: "Mirror Polished Body Ra ≤ 0.4 µm",
    roughness: "Ra ≤ 0.4 µm",
    manufacturingType: "Automated Package Assembly",
    standard: "NAMUR Standard Accessory Mount",
    connection: "Tri-Clamp Ends",
    sizes: "1\" to 3\" (25 mm to 76.2 mm)",
    wallThickness: "Air supply: 4 - 8 bar pneumatic",
    length: "Spring Return / Double Acting",
    mtc: "Actuator torque & hydrostatic test report",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Assembled & tested within 48-72 hours",
    image: "/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png",
    images: [
      "/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png",
      "/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png",
      "/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png"
    ],
    overview: "High-speed automated sanitary valve package combining a hygienic full-bore ball valve with a pneumatic rack-and-pinion actuator and visual position feedback for PLC-controlled process plants.",
    applications: [
      "Automated batching skids",
      "PLC controlled CIP systems",
      "High-volume beverage bottling lines"
    ]
  },
  // 19. SS Sanitary Sampling Valve (Priority 19)
  {
    id: "ss-sanitary-sampling-valve",
    name: "SS Sanitary Aseptic Sampling Valve",
    slug: "ss-sanitary-sampling-valve",
    sku: "LT-VLV-SMPL",
    category: "Manual Sanitary Valves",
    categorySlug: "manual-valves",
    priorityRank: 19,
    featured: true,
    launchReady: true,
    material: "SS 316L Body & Stem",
    finish: "Mirror EP Finish Ra ≤ 0.3 µm",
    roughness: "Ra ≤ 0.3 µm",
    manufacturingType: "Micro CNC Machined",
    standard: "Aseptic Sampling Standards",
    connection: "1/2\" or 1.5\" Tri-Clamp Tank Connection",
    sizes: "Mini-clamp with barbed outlet",
    wallThickness: "High pressure rating",
    length: "Compact aseptic body",
    mtc: "EN 10204 3.1 Supplied",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch",
<<<<<<< HEAD
    image: "/assets/images/products-studio/ss-sanitary-sampling-valve.png",
    images: [
      "/assets/images/products-studio/ss-sanitary-sampling-valve.png"
=======
    image: "/F.Assets/images/products/mini hex ball valve/TPM-318.jpg",
    images: [
      "/F.Assets/images/products/mini hex ball valve/TPM-318.jpg",
      "/F.Assets/images/products/mini hex ball valve/TPM-319.jpg",
      "/F.Assets/images/products/SS BALL VALVE BAR STOCK/TPM-412.jpg",
      "/F.Assets/images/products/mini hex ball valve/TPM-320.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
    ],
    overview: "Specially engineered for aseptic extraction of representative liquid samples from sterile bioreactors, fermenters, or piping lines without exposing the interior system to external contamination.",
    applications: [
      "Microbiological quality sampling",
      "Fermenter cell count sampling",
      "Dairy product QA lab verification"
    ]
  },
  // 20. SS Sanitary Spray Ball (Priority 20)
  {
    id: "ss-sanitary-spray-ball",
    name: "SS Sanitary Rotary & Static Spray Ball",
    slug: "ss-sanitary-spray-ball",
    sku: "LT-TANK-SPRAY",
    category: "Tank Cleaning Accessories",
    categorySlug: "tank-cleaning",
    priorityRank: 20,
    featured: true,
    launchReady: true,
    material: "SS 316L (Cleaning Head & Bearings)",
    finish: "Mirror Polished Ra ≤ 0.4 µm",
    roughness: "Ra ≤ 0.4 µm",
    manufacturingType: "Precision Machined & Laser Perforated",
    standard: "CIP Clean-In-Place 360° Coverage",
    connection: "Tri-Clamp / Pin Clip / Female Thread",
    sizes: "28 mm, 45 mm, 63 mm, 75 mm ball diameter",
    wallThickness: "Flow rate: 2 to 25 m³/h at 2-3 bar",
    length: "Compact vessel entry",
    mtc: "EN 10204 3.1 Material Certificate",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch from Mumbai",
    image: "/F.Assets/images/products/SS SPRAY BALL VALVE/TPM-310.jpg",
    images: [
      "/F.Assets/images/products/SS SPRAY BALL VALVE/TPM-310.jpg",
      "/F.Assets/images/products/SS SPRAY BALL VALVE/TPM-311.jpg",
      "/F.Assets/images/products/SS SPRAY BALL VALVE/TPM-312.jpg",
      "/F.Assets/images/products/SS SPRAY BALL VALVE/TPM-313.jpg"
    ],
    overview: "Self-lubricating, fluid-driven 360-degree rotating and static spray balls delivering high-impact cleaning jet coverage across tank interior walls for automated Clean-In-Place (CIP) cycles.",
    applications: [
      "Milk storage silos",
      "Pharmaceutical compounding vessels",
      "Yeast tanks and brewery fermenters"
    ]
  },

  // ==========================================
  // EXTENDED VERIFIED CATALOGUE ITEMS (21+)
  // ==========================================
  {
    id: "ss-304-sanitary-pipe",
    name: "SS 304 Sanitary Pipe",
    slug: "ss-304-sanitary-pipe",
    sku: "LT-PIP-304-STD",
    category: "Sanitary Pipes & Tubes",
    categorySlug: "sanitary-pipes",
    priorityRank: 21,
    featured: false,
    launchReady: true,
    material: "SS 304",
    finish: "Hygienic Finish",
    roughness: "Ra ≤ 0.8 µm",
    manufacturingType: "Welded",
    standard: "ASTM A270 / ASTM A269",
    connection: "Plain End / Butt Weld",
    sizes: "1/2\" to 6\" OD",
    wallThickness: "1.0 mm to 3.0 mm",
    length: "Standard 6.0 Meters",
    mtc: "Supplied against order",
    availability: "Available on Order / Inquiry Confirmed",
    leadTime: "Ready stock / 2-4 days dispatch",
    image: "/F.Assets/images/products/SS MP PIPE/TPM-14.jpg",
    images: [
      "/F.Assets/images/products/SS MP PIPE/TPM-14.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-15.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-17.jpg"
    ],
    overview: "Standard hygienic finish SS 304 stainless steel pipe providing dependable corrosion resistance and easy CIP washdown in commercial food and beverage plants.",
    applications: ["Food plant piping", "Dairy process transfer", "Water purification lines"]
  },
  {
    id: "ss-316l-sanitary-pipe",
    name: "SS 316L Sanitary Pipe",
    slug: "ss-316l-sanitary-pipe",
    sku: "LT-PIP-316L-STD",
    category: "Sanitary Pipes & Tubes",
    categorySlug: "sanitary-pipes",
    priorityRank: 22,
    featured: false,
    launchReady: true,
    material: "SS 316L",
    finish: "Hygienic Polished",
    roughness: "Ra ≤ 0.6 µm",
    manufacturingType: "Welded or Seamless",
    standard: "ASTM A270",
    connection: "Plain End / Butt Weld",
    sizes: "1/2\" to 6\" OD",
    wallThickness: "1.2 mm to 3.0 mm",
    length: "6.0 Meters Standard",
    mtc: "EN 10204 3.1 Supplied",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch for standard runs",
    image: "/F.Assets/images/products/SS EP PIPE/TPM-11.jpg",
    images: [
      "/F.Assets/images/products/SS EP PIPE/TPM-11.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-12.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-13.jpg"
    ],
    overview: "Corrosion-resistant SS 316L sanitary pipe offering enhanced molybdenum protection against pitting and aggressive CIP sterilizing wash routines.",
    applications: ["Active pharmaceutical ingredients", "Injectables processing", "Acidic food transfer"]
  },
  {
    id: "ss-304-seamless-sanitary-tube",
    name: "SS 304 Seamless Sanitary Tube",
    slug: "ss-304-seamless-sanitary-tube",
    sku: "LT-TUB-304-SMLS",
    category: "Sanitary Pipes & Tubes",
    categorySlug: "sanitary-pipes",
    priorityRank: 23,
    featured: false,
    launchReady: true,
    material: "SS 304",
    finish: "Annealed & Pickled / Polished",
    roughness: "Ra ≤ 0.8 µm",
    manufacturingType: "Seamless Construction",
    standard: "ASTM A269 / ASTM A270",
    connection: "Plain End",
    sizes: "1/4\" to 3\" OD",
    wallThickness: "1.0 mm to 2.5 mm",
    length: "6.0 Meters",
    mtc: "Supplied with mill test report",
    availability: "Available on Order / Inquiry Confirmed",
    leadTime: "3 to 5 business days",
    image: "/F.Assets/images/products/SS ROUND POLISH PIPE/TPM-57.jpg",
    images: [
      "/F.Assets/images/products/SS ROUND POLISH PIPE/TPM-57.jpg",
      "/F.Assets/images/products/SS ROUND POLISH PIPE/TPM-58.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg"
    ],
    overview: "Seamless stainless steel 304 tube without longitudinal weld seams, offering uniform burst strength for elevated hygienic process pressure requirements.",
    applications: ["High-pressure hygienic pumping", "Sterile gas distribution", "Hydraulic dairy skids"]
  },
  {
    id: "ss-316l-seamless-sanitary-tube",
    name: "SS 316L Seamless Sanitary Tube",
    slug: "ss-316l-seamless-sanitary-tube",
    sku: "LT-TUB-316L-SMLS",
    category: "Sanitary Pipes & Tubes",
    categorySlug: "sanitary-pipes",
    priorityRank: 24,
    featured: false,
    launchReady: true,
    material: "SS 316L",
    finish: "Seamless Bright Annealed / Polished",
    roughness: "Ra ≤ 0.5 µm",
    manufacturingType: "Seamless Construction",
    standard: "ASTM A269 / ASTM A213",
    connection: "Plain End / Swagelok Compatible",
    sizes: "1/4\" to 4\" OD",
    wallThickness: "1.2 mm to 3.0 mm",
    length: "6.0 Meters",
    mtc: "EN 10204 3.1 Certified",
    availability: "Available on Order / Inquiry Confirmed",
    leadTime: "Ready stock for standard ODs; 7 days for heavy walls",
    image: "/F.Assets/images/products/SS EP PIPE/TPM-10.jpg",
    images: [
      "/F.Assets/images/products/SS EP PIPE/TPM-10.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-10.jpg",
      "/F.Assets/images/products/SS EP PIPE/TPM-10.jpg"
    ],
    overview: "Corrosion-resistant seamless SS 316L tube designed for severe duty pharmaceutical, chromatography, and sterile gas sampling lines with zero weld seam risks.",
    applications: ["Chromatography skids", "High-pressure sterile gas lines", "Clean steam manifolds"]
  },
  {
    id: "ss-304-dairy-tube",
    name: "SS 304 Dairy Tube",
    slug: "ss-304-dairy-tube",
    sku: "LT-TUB-304-DAIRY",
    category: "Sanitary Pipes & Tubes",
    categorySlug: "sanitary-pipes",
    priorityRank: 29,
    featured: false,
    launchReady: true,
    material: "SS 304",
    finish: "Dairy Sanitary Polish",
    roughness: "Ra ≤ 0.8 µm Inside",
    manufacturingType: "Welded",
    standard: "ASTM A270 / SMS Standard",
    connection: "Plain End / SMS Union Compatible",
    sizes: "25 mm to 101.6 mm OD (1\" to 4\")",
    wallThickness: "1.2 mm, 1.5 mm, 1.6 mm",
    length: "6.0 Meters",
    mtc: "Supplied against order",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch",
    image: "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg",
    images: [
      "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg",
      "/F.Assets/images/products/SS MP PIPE/TPM-1.jpg"
    ],
    overview: "Cost-effective, reliable SS 304 dairy tubing built specifically for raw and pasteurized milk transfer, ice cream mix lines, and dairy packaging plants.",
    applications: ["Milk collection stations", "Pasteurizer skids", "Yogurt and cheese processing"]
  },
  {
    id: "epdm-tri-clamp-gasket",
    name: "EPDM Tri-Clamp Gasket (Black / White)",
    slug: "epdm-tri-clamp-gasket",
    sku: "LT-GSK-EPDM",
    category: "Sanitary Gaskets",
    categorySlug: "gaskets",
    priorityRank: 45,
    featured: false,
    launchReady: true,
    material: "Food Grade EPDM Elastomer",
    finish: "Molded Hygienic Profile",
    roughness: "Smooth non-stick",
    manufacturingType: "Vulcanized Compression Molded",
    standard: "FDA 21 CFR 177.2600 Compliant",
    connection: "Tri-Clamp Ferrule Groove",
    sizes: "1/2\" to 6\" OD",
    wallThickness: "Flanged / Unflanged",
    length: "Temp range: -40°C to +140°C",
    mtc: "Food grade certificate",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Ex-stock",
<<<<<<< HEAD
    image: "/assets/images/products-studio/epdm-tri-clamp-gasket.png",
    images: [
      "/assets/images/products-studio/epdm-tri-clamp-gasket.png"
=======
    image: "/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-377.jpg",
    images: [
      "/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-377.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-391.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
    ],
    overview: "Food-grade EPDM sanitary gaskets offering outstanding resistance to hot alkaline CIP washings, steam sterilization, and animal fats in dairy and brewery facilities.",
    applications: ["Dairy pasteurization skids", "Hot caustic CIP wash systems", "Brewery wort boiling circuits"]
  },
  {
    id: "ptfe-tri-clamp-gasket",
    name: "PTFE (Teflon) Tri-Clamp Gasket",
    slug: "ptfe-tri-clamp-gasket",
    sku: "LT-GSK-PTFE",
    category: "Sanitary Gaskets",
    categorySlug: "gaskets",
    priorityRank: 46,
    featured: false,
    launchReady: true,
    material: "100% Virgin PTFE (Teflon)",
    finish: "Machined Solid White",
    roughness: "Ultra-low surface energy",
    manufacturingType: "Precision CNC Machined from Virgin Billets",
    standard: "FDA 21 CFR 177.1550 & USP Class VI",
    connection: "Standard Tri-Clamp Profile",
    sizes: "1/2\" to 6\" OD",
    wallThickness: "Rigid sealing cross-section",
    length: "Temp range: -70°C to +260°C",
    mtc: "Supplied with compliance statement",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Immediate dispatch",
<<<<<<< HEAD
    image: "/assets/images/products-studio/ptfe-tri-clamp-gasket.png",
    images: [
      "/assets/images/products-studio/ptfe-tri-clamp-gasket.png"
=======
    image: "/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-376.jpg",
    images: [
      "/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-376.jpg",
      "/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-390.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
    ],
    overview: "Chemically inert virgin PTFE Tri-Clamp gaskets providing universal resistance against aggressive solvents, acids, and ultra-high temperature continuous sterilization.",
    applications: ["Solvent distillation headers", "Aggressive API chemical loops", "Pure steam distribution"]
  },
  {
    id: "viton-tri-clamp-gasket",
    name: "Viton (FKM) Tri-Clamp Gasket",
    slug: "viton-tri-clamp-gasket",
    sku: "LT-GSK-FKM",
    category: "Sanitary Gaskets",
    categorySlug: "gaskets",
    priorityRank: 47,
    featured: false,
    launchReady: true,
    material: "Fluoroelastomer (FKM / Viton)",
    finish: "Black Molded",
    roughness: "Smooth",
    manufacturingType: "Molded Elastomer",
    standard: "FDA 21 CFR 177.2600",
    connection: "Tri-Clamp Ferrule Compatible",
    sizes: "1/2\" to 4\" OD",
    wallThickness: "High durometer seal",
    length: "Temp range: -20°C to +220°C",
    mtc: "Available",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "1-2 days dispatch",
<<<<<<< HEAD
    image: "/assets/images/products-studio/viton-tri-clamp-gasket.png",
    images: [
      "/assets/images/products-studio/viton-tri-clamp-gasket.png"
=======
    image: "/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-377.jpg",
    images: [
      "/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-377.jpg",
      "/F.Assets/images/products/ss sms union/TPM-379.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
    ],
    overview: "High-performance Viton (FKM) gaskets resistant to oils, organic acids, aromatic hydrocarbons, and elevated operating temperatures in edible oil and fragrance plants.",
    applications: ["Edible oil extraction", "Flavor and fragrance lines", "Hot vegetable oil frying loops"]
  },
  {
    id: "ss-sanitary-non-return-valve",
    name: "SS Sanitary Non-Return / Check Valve",
    slug: "ss-sanitary-non-return-valve",
    sku: "LT-VLV-NRV",
    category: "Manual Sanitary Valves",
    categorySlug: "manual-valves",
    priorityRank: 50,
    featured: false,
    launchReady: true,
    material: "SS 304 / SS 316L with EPDM/FKM Seal",
    finish: "Mirror Polished Ra ≤ 0.4 µm",
    roughness: "Ra ≤ 0.4 µm",
    manufacturingType: "Precision Machined Spring Loaded",
    standard: "3A Sanitary Check Valve Standard",
    connection: "Tri-Clamp / Butt Weld",
    sizes: "1\" to 4\" OD",
    wallThickness: "Cracking pressure: 0.1 to 0.3 bar",
    length: "Inline flow profile",
    mtc: "Pressure test report & MTC",
    availability: "Ready Stock (Dispatch in 24-48h)",
    leadTime: "Ex-stock Mumbai",
    image: "/F.Assets/images/products/ss nrv tc end/TPM-238 - Copy.jpg",
    images: [
      "/F.Assets/images/products/ss nrv tc end/TPM-238 - Copy.jpg",
      "/F.Assets/images/products/SS BUTTERFLY VALVE/ss nrv tc end - Copy/TPM-232.jpg",
      "/F.Assets/images/products/SS BUTTERFLY VALVE/ss nrv tc end - Copy/TPM-233.jpg",
      "/F.Assets/images/products/SS BUTTERFLY VALVE/ss nrv tc end - Copy/TPM-234.jpg"
    ],
    overview: "Spring-assisted sanitary non-return valve preventing reverse fluid flow, water hammer, and cross-contamination in pump discharges and dosing headers.",
    applications: ["Centrifugal pump discharge protection", "CIP return lines", "Dosing chemical check"]
  },
  {
    id: "ss-sanitary-pipe-spool",
    name: "SS Sanitary Pipe Spool (Fabricated & Polished)",
    slug: "ss-sanitary-pipe-spool",
    sku: "LT-CUST-SPOOL",
    category: "Custom Hygienic Assemblies",
    categorySlug: "custom-assemblies",
    priorityRank: 55,
    featured: false,
    launchReady: true,
    material: "SS 304 / SS 316L",
    finish: "EP or MP to Specification",
    roughness: "Ra ≤ 0.38 µm",
    manufacturingType: "Orbital TIG Purge Welded",
    standard: "ASME BPE / Custom Isometrics",
    connection: "Tri-Clamp / SMS / DIN Ends Factory Fitted",
    sizes: "1/2\" to 6\" OD, custom spool lengths up to 6m",
    wallThickness: "1.2 mm to 2.0 mm",
    length: "Custom Cut & Welded to Exact Millimeters",
    mtc: "Hydrostatic test report and 3.1 MTC",
    availability: "Custom Sizing Available",
    leadTime: "Fabricated in 5-7 days against verified drawing",
<<<<<<< HEAD
    image: "/assets/images/products-studio/ss-sanitary-pipe-spool.png",
    images: [
      "/assets/images/products-studio/ss-sanitary-pipe-spool.png",
      "/assets/images/products images/SS LONG BEND/TPM-101.jpg"
=======
    image: "/F.Assets/images/products/SS HOSE NIPPLE/TPM-403.jpg",
    images: [
      "/F.Assets/images/products/SS HOSE NIPPLE/TPM-403.jpg",
      "/F.Assets/images/products/SS HOSE NIPPLE/TPM-404.jpg",
      "/F.Assets/images/products/SS LONG BEND/TPM-101.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
    ],
    overview: "Pre-fabricated, tested, and passivated sanitary pipe spools equipped with precision end ferrules, enabling rapid bolt-on installation on process job sites.",
    applications: ["Process skid pre-fabrication", "Modular cleanroom pipe installation", "Rigid transfer line segments"]
  }
];

export const MASTER_PRODUCTS = RAW_PRODUCTS.map((prod) => {
  const vid = productVideosManifest?.products?.[prod.id];
  const pdfFile = PRODUCT_SLUG_TO_PDF[prod.slug] || PRODUCT_SLUG_TO_PDF[prod.id] || null;
  return {
    ...prod,
    cataloguePdf: pdfFile || '',
    hasIndividualPdf: !!pdfFile,
    has360: !!(vid?.has360 || vid?.video360),
    video360: vid?.video360 || null,
    video360Webm: vid?.video360Webm || null,
    videoShowcase: vid?.videoShowcase || null,
    videoPoster: vid?.poster || null,
    video: vid?.video360 || prod.video || null
  };
});

export default MASTER_PRODUCTS;
