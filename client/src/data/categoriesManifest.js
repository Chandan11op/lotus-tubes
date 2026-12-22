/**
 * Lotus Tubes - 11 Core Product Categories & Mega-Menu Manifest
 * 
 * Maps the 11 verified B2B sanitary product categories to real product photographs
 * stored in /F.Assets/images/products/.
 */

export const CATEGORIES_MANIFEST = [
  {
    id: 'sanitary-valves',
    title: 'Sanitary Valves',
    countBadge: '10 Products',
    description: 'High-purity hygienic valves for flow regulation, aseptic shutoff, and CIP/SIP sterilization.',
    viewAllLink: '/category/sanitary-valves',
    primaryProductLink: '/product/ss-sanitary-butterfly-valve',
    heroImage: '/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg',
    products: [
      {
        name: 'Sanitary Butterfly Valve',
        spec: 'SS 304 / 316L • Manual / Multi-position Handle',
        image: '/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg',
        link: '/product/ss-sanitary-butterfly-valve'
      },
      {
        name: 'Sanitary Ball Valve',
        spec: '2-Piece / 3-Piece Encapsulated PTFE Seats',
        image: '/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg',
        link: '/product/ss-3-piece-ball-valve-tc'
      },
      {
        name: 'Sanitary Check Valve or NRV (Non Returnable Valve)',
        spec: 'Spring Check • Tri-Clamp / Welded Ends',
        image: '/F.Assets/images/products/ss nrv tc end/TPM-238 - Copy.jpg',
        link: '/product/ss-sanitary-non-return-valve'
      },
      {
        name: 'Sanitary Diaphragm Valve',
        spec: 'Bio-Pharma Aseptic Casting / Forged Body',
        image: '/F.Assets/images/products/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg',
        link: '/product/ss-316l-diaphragm-valve'
      },
      {
        name: 'Sanitary Pneumatic Valve',
        spec: 'Air-Actuated Butterfly Valve with C-Top Controller',
        image: '/F.Assets/images/products/SS PNUEMATIC BUTTERFLY VALVE/c1b0348e-e78c-4fff-92c9-c1f2f5c37db0.png',
        link: '/product/pneumatic-sanitary-ball-valve'
      },
      {
        name: 'Sanitary Pneumatic Actuated Valve',
        spec: 'Stainless Steel Actuated Diaphragm Valve',
        image: '/F.Assets/images/products/SS PNUEMATIC DIAPHGRAM VALVE/3fuben-1--!j.webp',
        link: '/product/pneumatic-sanitary-ball-valve'
      },
      {
        name: 'Angle Seat Valve',
        spec: 'Y-Type High-Flow Steam & Liquid Control Valve',
        image: '/F.Assets/images/products/SS BLOCK VALVE TC END/8f157836-ef03-4cb4-b9df-ea380d0784ab.png',
        link: '/product/ss-316l-diaphragm-valve'
      },
      {
        name: 'Tank Bottom Valve',
        spec: 'Zero Dead-Leg Flush Bottom Discharge Valve',
        image: '/F.Assets/images/products/SS FLUSH BOTTOM DIAPHGRAM VALVE/8ca6a9d0-e403-48e9-8cf2-51dc11799e9b.png',
        link: '/product/ss-316l-diaphragm-valve'
      },
      {
        name: 'Flow Diverter Valve',
        spec: 'Multi-Port Diverting Block Valve for Hygienic Manifolds',
        image: '/F.Assets/images/products/SS SML CROSS TEE/TPM-153.jpg',
        link: '/product/ss-sanitary-equal-tee'
      },
      {
        name: 'Pressure Relief Standard',
        spec: 'Calibrated Sanitary Safety & Pressure Relief Valve',
        image: '/F.Assets/images/products/mini hex ball valve/TPM-318.jpg',
        link: '/product/ss-3-piece-ball-valve-tc'
      }
    ]
  },
  {
    id: 'sanitary-fittings',
    title: 'Sanitary Fittings',
    countBadge: '7 Products',
    description: 'Precision dimensioned hygienic fittings complying with 3A, DIN, SMS, and ASME BPE standards.',
    viewAllLink: '/category/sanitary-fittings',
    primaryProductLink: '/product/ss-sanitary-90-bend',
    heroImage: '/F.Assets/images/products/SS SHORT ELBOW/TPM-118.jpg',
    products: [
      {
        name: 'European Standard Fittings',
        spec: 'DIN 11850 / 11852 Polish Sanitary Bends & Tees',
        image: '/F.Assets/images/products/SS SHORT ELBOW/TPM-118.jpg',
        link: '/product/ss-sanitary-90-bend'
      },
      {
        name: 'Sanitary Clamped Fittings',
        spec: 'Tri-Clamp 90° & 45° Elbows, Crosses, Concentric Reducers',
        image: '/F.Assets/images/products/SS TC BEND/TPM-177.jpg',
        link: '/product/ss-sanitary-90-bend'
      },
      {
        name: 'Sanitary Welded Fittings',
        spec: 'Orbital Butt-Weld Bends, Equal Tees & Long Tangents',
        image: '/F.Assets/images/products/SS BUTWELDED ELBOW/TPM-136.jpg',
        link: '/product/ss-sanitary-equal-tee'
      },
      {
        name: 'Bio Pharma (BPE) Fittings',
        spec: 'ASME BPE Certified SF1 (MP) & SF4 (EP Ra < 0.375 µm)',
        image: '/F.Assets/images/products/SS BUTWELDED TEE/TPM-132.jpg',
        link: '/product/ss-tri-clamp-ferrule'
      },
      {
        name: 'Tri Clovers Clamps (Clamps Clover Tubes holder)',
        spec: 'Single Pin, 2-Segment & Heavy Duty 3-Segment Clamps',
        image: '/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-396.jpg',
        link: '/product/ss-tri-clamp-clamp'
      },
      {
        name: 'Vacuum Components',
        spec: 'KF/ISO Sanitary Reducers, Flanges & High Vacuum Clamps',
        image: '/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-121.jpg',
        link: '/product/ss-sanitary-concentric-reducer'
      },
      {
        name: 'Pipe Adapter',
        spec: 'SMS, DIN & Male/Female Threaded Process Adapters',
        image: '/F.Assets/images/products/ss sms union/TPM-378.jpg',
        link: '/product/ss-sms-union'
      }
    ]
  },
  {
    id: 'sanitary-hose-fittings',
    title: 'Sanitary Hose Fittings',
    countBadge: '5 Products',
    description: 'Hygienic hose barb adaptors, crimp collars, and flexible transfer assemblies.',
    viewAllLink: '/category/sanitary-hose-fittings',
    primaryProductLink: '/product/ss-tri-clamp-ferrule',
    heroImage: '/F.Assets/images/products/SS HOSE NIPPLE/TPM-403.jpg',
    products: [
      {
        name: 'TRI Clover Hose - 3A',
        spec: '3A Certified Tri-Clamp Sanitary Hose Barb Adapter',
        image: '/F.Assets/images/products/SS HOSE NIPPLE/TPM-403.jpg',
        link: '/product/ss-sanitary-pipe-spool'
      },
      {
        name: 'Sanitary Stainless Steel Long Hose',
        spec: 'Flexible SS 316 Braided & Corrugated Transfer Hoses',
        image: '/F.Assets/images/products/SS LONG BEND/TPM-100.jpg',
        link: '/product/ss-sanitary-pipe-spool'
      },
      {
        name: 'Sanitary Hose Adapter',
        spec: 'Machined Hose Menders & Quick-Connect Couplers',
        image: '/F.Assets/images/products/SS HOSE NIPPLE/TPM-404.jpg',
        link: '/product/ss-sanitary-pipe-spool'
      },
      {
        name: 'SMS Sanitary Hose Nipple',
        spec: 'SMS 1145 Standard Hygienic Threaded Hose Tailpiece',
        image: '/F.Assets/images/products/SS HOSE NIPPLE/TPM-405.jpg',
        link: '/product/ss-sanitary-pipe-spool'
      },
      {
        name: 'Flexible Hose Pipe (TC / Flange / SMS / Food Grade)',
        spec: 'TC Hose Pipe, Flange Hose Pipe, SMS Union, Food Hose & Crimp Collars',
        image: '/F.Assets/images/products/SS HOSE NIPPLE/TPM-403.jpg',
        link: '/product/ss-sanitary-pipe-spool'
      }
    ]
  },
  {
    id: 'sanitary-tank-accessories',
    title: 'Sanitary Tank Accessories',
    countBadge: '5 Products',
    description: 'Aseptic vessel hardware including sight glasses, spray balls, strainers, and pressure manways.',
    viewAllLink: '/category/sanitary-tank-accessories',
    primaryProductLink: '/product/ss-sanitary-spray-ball',
    heroImage: '/F.Assets/images/products/SS SLIGHT GLASS TC END/TPM-322.jpg',
    products: [
      {
        name: 'Sanitary Sight Glass',
        spec: 'Borosilicate Glass 360° In-Line & Union Sight Glasses',
        image: '/F.Assets/images/products/SS SLIGHT GLASS TC END/TPM-322.jpg',
        link: '/product/ss-sanitary-pipe-spool'
      },
      {
        name: 'Sanitary Spray Ball',
        spec: 'Rotary 360° CIP Tank Cleaning Spray Balls (SS 316L)',
        image: '/F.Assets/images/products/SS SPRAY BALL VALVE/TPM-310.jpg',
        link: '/product/ss-sanitary-spray-ball'
      },
      {
        name: 'Sanitary Filters & Strainers',
        spec: 'In-Line Y-Filter & Angle Strainers (20–200 Mesh)',
        image: '/F.Assets/images/products/SS SLIGHT GLASS TC END/TPM-323.jpg',
        link: '/product/ss-sanitary-spray-ball'
      },
      {
        name: 'Stainless Steel Manway / Manholes',
        spec: 'Round Pressure, Oval Inward & Non-Pressure Atmospheric Manways',
        image: '/F.Assets/images/products/SS MANHOLE/TPM-416.jpg',
        link: '/product/ss-sanitary-pipe-spool'
      },
      {
        name: 'Tank Bottom Flush Valves',
        spec: 'Diaphragm & Piston Bottom Drainage Valves for Bio-Reactors',
        image: '/F.Assets/images/products/SS FLUSH BOTTOM VALVE/TPM-247.jpg',
        link: '/product/ss-316l-diaphragm-valve'
      }
    ]
  },
  {
    id: 'sanitary-tubes',
    title: 'Sanitary Tubes',
    countBadge: '7 Products',
    description: 'Precision sanitary tubing manufactured to ASTM A270, DIN 11866, ASME BPE, and ISO standards.',
    viewAllLink: '/category/sanitary-tubes',
    primaryProductLink: '/product/ss-316l-ep-pipe',
    heroImage: '/F.Assets/images/products/SS EP PIPE/TPM-10.jpg',
    products: [
      {
        name: '3A Stainless Steel Sanitary Tubes',
        spec: 'ASTM A270 / 3A Certified SS 304 & SS 316L (Ra < 0.8 µm)',
        image: '/F.Assets/images/products/SS EP PIPE/TPM-10.jpg',
        link: '/product/ss-316l-ep-pipe'
      },
      {
        name: 'ASME BPE Stainless Steel Sanitary Tubes',
        spec: 'High-Purity Bio-Pharma Welded & Seamless Tubes (SF1 / SF4)',
        image: '/F.Assets/images/products/SS EP PIPE/TPM-11.jpg',
        link: '/product/ss-304-ep-pipe'
      },
      {
        name: 'ISO/SMS Stainless Steel Sanitary Tubes',
        spec: 'Metric ISO 2037 & SMS 3008 Food & Dairy Grade Tubing',
        image: '/F.Assets/images/products/SS MP PIPE/TPM-1.jpg',
        link: '/product/ss-316l-mp-pipe'
      },
      {
        name: 'BS4825 Stainless Steel Sanitary Tubes',
        spec: 'British Standard Hygienic Dairy & Brewing Processing Tubes',
        image: '/F.Assets/images/products/SS ROUND POLISH PIPE/TPM-57.jpg',
        link: '/product/ss-304-mp-pipe'
      },
      {
        name: 'DIN EN 10357 Stainless Steel Tubes',
        spec: 'European Metric Series A, B, C & D Welded Stainless Tubes',
        image: '/F.Assets/images/products/SS MP PIPE/TPM-14.jpg',
        link: '/product/ss-316l-ep-pipe'
      },
      {
        name: 'High Quality Sanitary Welded Tubes',
        spec: '100% Eddy Current Tested Longitudinal TIG/Laser Welded',
        image: '/F.Assets/images/products/SS ROUND POLISH PIPE/TPM-58.jpg',
        link: '/product/ss-304-ep-pipe'
      },
      {
        name: 'Stainless Steel - Square | Rectangle | Round Pipes',
        spec: 'Ornamental & Process Sanitary Hollow Sections (Mirror / Satin)',
        image: '/F.Assets/images/products/SS EP PIPE/TPM-12.jpg',
        link: '/product/ss-316l-mp-pipe'
      }
    ]
  },
  {
    id: 'sanitary-pumps',
    title: 'Sanitary Pumps',
    countBadge: '4 Products',
    description: 'Hygienic centrifugal and positive displacement fluid transfer pumps for food, beverage, and dairy.',
    viewAllLink: '/category/sanitary-pumps',
    primaryProductLink: '/product/pneumatic-sanitary-ball-valve',
    heroImage: '/F.Assets/images/products/SS PNUEMATIC BUTTERFLY VALVE/c1b0348e-e78c-4fff-92c9-c1f2f5c37db0.png',
    products: [
      {
        name: 'Food Grade Centrifugal Pumps',
        spec: 'Open Impeller CIP Cleanable Design (SS 316L Contact Parts)',
        image: '/F.Assets/images/products/SS PNUEMATIC BUTTERFLY VALVE/c1b0348e-e78c-4fff-92c9-c1f2f5c37db0.png',
        link: '/product/pneumatic-sanitary-ball-valve'
      },
      {
        name: 'Dairy Grade Centrifugal Pumps',
        spec: 'Gentle Product Handling with Mechanical Silicon Carbide Seals',
        image: '/F.Assets/images/products/SS PNUEMATIC BUTTERFLY VALVE/c1b0348e-e78c-4fff-92c9-c1f2f5c37db0.png',
        link: '/product/pneumatic-sanitary-ball-valve'
      },
      {
        name: 'Water/ Fluid Grade Centrifugal Pumps',
        spec: 'WFI & Purified Water Circulation Sanitary Booster Pumps',
        image: '/F.Assets/images/products/SS PNUEMATIC BUTTERFLY VALVE/c1b0348e-e78c-4fff-92c9-c1f2f5c37db0.png',
        link: '/product/pneumatic-sanitary-ball-valve'
      },
      {
        name: 'Food & Beverage, Wine Vertical Centrifugal Pumps',
        spec: 'Multi-Stage Vertical High Pressure Sanitary Delivery Pumps',
        image: '/F.Assets/images/products/SS PNUEMATIC BUTTERFLY VALVE/c1b0348e-e78c-4fff-92c9-c1f2f5c37db0.png',
        link: '/product/pneumatic-sanitary-ball-valve'
      }
    ]
  },
  {
    id: 'sanitary-gasket',
    title: 'Sanitary Gasket',
    countBadge: '2 Products',
    description: 'FDA 21 CFR 177.2600 and USP Class VI certified high-temperature elastomer seals.',
    viewAllLink: '/category/sanitary-gasket',
    primaryProductLink: '/product/silicone-tri-clamp-gasket',
<<<<<<< HEAD
    heroImage: '/assets/images/products-studio/epdm-tri-clamp-gasket.png',
=======
    heroImage: '/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-377.jpg',
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
    products: [
      {
        name: 'TC Clamp Gasket - EPDM / SILICON / PTFE / TEFLON',
        spec: 'Color Coded Flanged & Unflanged Tri-Clamp Gaskets (1/2" to 12")',
<<<<<<< HEAD
        image: '/assets/images/products-studio/epdm-tri-clamp-gasket.png',
=======
        image: '/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-377.jpg',
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
        link: '/product/epdm-tri-clamp-gasket'
      },
      {
        name: 'Flange Gasket & Envelope Seals',
        spec: 'PTFE Envelope Gaskets for SMS, DIN & ANSI Flanged Pipe Lines',
<<<<<<< HEAD
        image: '/assets/images/products-studio/ptfe-tri-clamp-gasket.png',
=======
        image: '/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-376.jpg',
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
        link: '/product/ptfe-tri-clamp-gasket'
      }
    ]
  },
  {
    id: 'customized-product',
    title: 'Customized Product',
    countBadge: '1 Product',
    description: 'Tailored sanitary fabrications engineered to client drawings and bespoke vessel requirements.',
<<<<<<< HEAD
    viewAllLink: '/category/customized-product',
    primaryProductLink: '/product/ss-sanitary-pipe-spool',
    heroImage: '/assets/images/products-studio/ss-sanitary-pipe-spool.png',
    products: [
      {
        name: 'SS Sanitary Pipe Spools & Custom Fabrications',
        spec: 'Drawing-Based Orbital TIG Welded Assemblies & Custom Sight Ports',
        image: '/assets/images/products-studio/ss-sanitary-pipe-spool.png',
        link: '/product/ss-sanitary-pipe-spool'
=======
    viewAllLink: '/product/customize-products',
    primaryProductLink: '/product/customize-products',
    heroImage: '/F.Assets/images/products/CUSTOMIZE PRODUCTS/TPM-195.jpg',
    products: [
      {
        name: 'Customized Sanitary Valves & Spools',
        spec: 'Custom SS 316L / 304 Fabrications, Multi-Port Manifolds & Sight Ports',
        image: '/F.Assets/images/products/CUSTOMIZE PRODUCTS/TPM-195.jpg',
        link: '/product/customize-products'
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
      }
    ]
  },
  {
    id: 'data-cooling-centre',
    title: 'Data Cooling Centre',
    countBadge: '7 Products',
    description: 'Ultra-reliable stainless sanitary components engineered for server immersion & liquid cooling loops.',
    viewAllLink: '/category/data-cooling-centre',
    primaryProductLink: '/product/ss-sanitary-equal-tee',
    heroImage: '/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png',
    products: [
      {
        name: 'TC Wing Clamp',
        spec: 'High-Torque Stainless Steel Quick-Release Clamps for Data Racks',
        image: '/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-396.jpg',
        link: '/product/ss-tri-clamp-clamp'
      },
      {
        name: 'Equal Tee',
        spec: 'Equal Flow Distribution Manifold Tees for Coolant Distribution',
        image: '/F.Assets/images/products/SS EQUAL TEE/TPM-103.jpg',
        link: '/product/ss-sanitary-equal-tee'
      },
      {
        name: 'Elbow (ELBW)',
        spec: 'Short & Long Radius Low-Loss 90° Coolant Transfer Bends',
        image: '/F.Assets/images/products/SS SHORT ELBOW/TPM-119.jpg',
        link: '/product/ss-sanitary-90-bend'
      },
      {
        name: 'Butterfly Valve TC',
        spec: 'Quarter-Turn Tight Shutoff Valves for Data Loop Isolation',
        image: '/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-226.jpg',
        link: '/product/ss-sanitary-butterfly-valve'
      },
      {
        name: 'TC Reducers',
        spec: 'Concentric & Eccentric Diameter Step-Down Coolant Reducers',
        image: '/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-122.jpg',
        link: '/product/ss-sanitary-concentric-reducer'
      },
      {
        name: 'Check Valve TC',
        spec: 'Zero Reverse Flow Non-Return Check Valves for Pump Loops',
        image: '/F.Assets/images/products/ss nrv tc end/TPM-238 - Copy.jpg',
        link: '/product/ss-sanitary-non-return-valve'
      },
      {
        name: '3 PCS Ball Valve TC',
        spec: 'In-Line Maintainable Full-Port Ball Valves for Server Immersion',
        image: '/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png',
        link: '/product/ss-3-piece-ball-valve-tc'
      }
    ]
  },
  {
    id: 'semiconductor',
    title: 'Semi Conductor',
    countBadge: '1 Product',
    description: 'Ultra-high purity (UHP) fluid handling components for cleanroom and microelectronics fabrication.',
    viewAllLink: '/category/semiconductor',
    primaryProductLink: '/product/ss-316l-seamless-sanitary-tube',
    heroImage: '/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-123.jpg',
    products: [
      {
        name: 'Semi Conductor - Product Adapt',
        spec: 'High-Purity Electropolished Micro-Fitting Adapters (Ra < 0.25 µm)',
        image: '/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-123.jpg',
        link: '/product/ss-316l-seamless-sanitary-tube'
      }
    ]
  },
  {
    id: 'ba-ep-tubes-fittings',
    title: 'BA/EP Tubes & Fittings',
    countBadge: '4 Products',
    description: 'Bright Annealed (BA) & Electro Polished (EP) ultra-clean sanitary tubing and fittings.',
    viewAllLink: '/category/ba-ep-tubes-fittings',
    primaryProductLink: '/product/ss-316l-ep-pipe',
    heroImage: '/F.Assets/images/products/SS EP PIPE/TPM-10.jpg',
    products: [
      {
        name: 'Bright Annealed (BA) Sanitary Tubes',
        spec: 'Hydrogen Atmosphere Annealed Mirror-Smooth Inner Bore',
        image: '/F.Assets/images/products/SS MP PIPE/TPM-15.jpg',
        link: '/product/ss-316l-mp-pipe'
      },
      {
        name: 'Electro Polished (EP) Sanitary Tubes',
        spec: 'ASTM A270-S2 Ultra-Clean EP Tubes (Ra ≤ 0.38 µm / 15 µin)',
        image: '/F.Assets/images/products/SS EP PIPE/TPM-10.jpg',
        link: '/product/ss-316l-ep-pipe'
      },
      {
        name: 'High Purity EP Sanitary Fittings',
        spec: 'Electropolished Bends, Tees and Ferrules with Sealed End Caps',
        image: '/F.Assets/images/products/SS TC BEND/TPM-178.jpg',
        link: '/product/ss-sanitary-90-bend'
      },
      {
        name: 'Ultra-Clean Tri-Clamp Valve Assemblies',
        spec: 'Electropolished 3-Piece Ball & Diaphragm Control Assemblies',
        image: '/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png',
        link: '/product/ss-3-piece-ball-valve-tc'
      }
    ]
  }
];
