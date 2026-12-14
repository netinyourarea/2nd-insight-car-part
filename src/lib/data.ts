export const BRAND_NAME = "Insights Car Part";
export const PHONE = "(888) 927-9986";
export const PHONE_HREF = "tel:+18889279986";
export const EMAIL = "parts@insightscarpart.com";

import eng1 from "@/assets/eng-1.jpg";
import eng2 from "@/assets/eng-2.jpg";
import eng3 from "@/assets/eng-3.jpg";
import eng4 from "@/assets/eng-4.jpg";
import eng5 from "@/assets/eng-5.jpg";
import trans1 from "@/assets/trans-1.jpg";
import trans2 from "@/assets/trans-2.jpg";
import trans3 from "@/assets/trans-3.jpg";
import trans4 from "@/assets/trans-4.jpg";
import trans5 from "@/assets/trans-5.jpg";
import misc1 from "@/assets/misc-1.jpg";
import misc2 from "@/assets/misc-2.jpg";
import misc3 from "@/assets/misc-3.jpg";
import misc4 from "@/assets/misc-4.jpg";
import misc5 from "@/assets/misc-5.jpg";

export type CategorySlug = "engines" | "transmissions" | "other-parts";

export const CATEGORIES: {
  slug: CategorySlug;
  name: string;
  short: string;
  blurb: string;
  image: string;
}[] = [
  {
    slug: "engines",
    name: "Engines & Motors",
    short: "Engines",
    blurb: "Compression-tested long blocks and complete drop-in assemblies.",
    image: eng1,
  },
  {
    slug: "transmissions",
    name: "Transmissions & Transfer Cases",
    short: "Transmissions",
    blurb: "Gear-engagement tested automatics, fluid analyzed and leak checked.",
    image: trans2,
  },
  {
    slug: "other-parts",
    name: "Other Mechanical & Body Parts",
    short: "Other Parts",
    blurb: "Alternators, radiators, lighting, suspension and wheels.",
    image: misc5,
  },
];

export const BRANDS = [
  "Ford", "Chevrolet", "Toyota", "Honda", "Jeep",
  "Dodge", "Nissan", "GMC", "BMW", "Ram",
];

export const VEHICLE_MAKES = BRANDS;
export const VEHICLE_YEARS = Array.from({ length: 25 }, (_, i) => String(2024 - i));

export interface Product {
  id: string;
  title: string;
  image: string;
  category: CategorySlug;
  compatibility: string;
  makes: string[];
  vehicles: { years: string; make: string; model: string }[];
  condition: "OEM Used" | "OEM Remanufactured";
  mileage: string;
  stock: "In Stock" | "Limited" | "Special Order";
  price: number;
  sku: string;
  warranty: string;
  description: string;
  specs: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "p-001", title: "5.7L HEMI V8 Engine Assembly", image: eng1, category: "engines",
    compatibility: "Dodge Ram 1500, Charger, Challenger 2009-2018",
    makes: ["Dodge", "Ram"],
    vehicles: [
      { years: "2009-2018", make: "Ram", model: "1500" },
      { years: "2009-2018", make: "Dodge", model: "Charger" },
      { years: "2009-2018", make: "Dodge", model: "Challenger" },
    ],
    condition: "OEM Used", mileage: "58,000 mi", stock: "In Stock", price: 3450,
    sku: "ENG-HEMI57-001", warranty: "1-Year Limited Warranty",
    specs: "5.7L (345 ci) V8, VVT, MDS-equipped, complete with intake and accessories",
    description: "Low-mileage OEM 5.7L HEMI V8 pulled from a verified-mileage donor. Compression and leak-down tested on the bench, oil pressure confirmed, and VIN matched before shipment.",
  },
  {
    id: "p-002", title: "6.2L LS V8 Engine Assembly", image: eng2, category: "engines",
    compatibility: "Chevrolet Silverado, Tahoe, Suburban / GMC Sierra, Yukon 2014-2019",
    makes: ["Chevrolet", "GMC"],
    vehicles: [
      { years: "2014-2019", make: "Chevrolet", model: "Silverado 1500" },
      { years: "2015-2019", make: "Chevrolet", model: "Tahoe" },
      { years: "2014-2019", make: "GMC", model: "Sierra 1500" },
      { years: "2015-2019", make: "GMC", model: "Yukon" },
    ],
    condition: "OEM Used", mileage: "46,000 mi", stock: "In Stock", price: 4150,
    sku: "ENG-L86-62-002", warranty: "1-Year Limited Warranty",
    specs: "6.2L (376 ci) L86 V8, direct injection, aluminum block",
    description: "OEM 6.2L EcoTec3 V8 with direct injection. Each engine is compression tested, borescoped, and checked for oil leaks before it is crated for freight.",
  },
  {
    id: "p-003", title: "5.0L Coyote V8 Engine", image: eng3, category: "engines",
    compatibility: "Ford F-150, Mustang GT 2015-2020",
    makes: ["Ford"],
    vehicles: [
      { years: "2015-2020", make: "Ford", model: "F-150" },
      { years: "2015-2020", make: "Ford", model: "Mustang GT" },
    ],
    condition: "OEM Used", mileage: "39,000 mi", stock: "Limited", price: 4890,
    sku: "ENG-COYOTE50-003", warranty: "1-Year Limited Warranty",
    specs: "5.0L (302 ci) Gen 2 Coyote V8, Ti-VCT, aluminum block",
    description: "Gen 2 Coyote V8 from a low-mileage donor. Cylinder compression within 5% of each other, no bearing noise, and timing components inspected.",
  },
  {
    id: "p-004", title: "5.3L Vortec V8 Engine", image: eng4, category: "engines",
    compatibility: "Chevrolet Silverado, Tahoe / GMC Sierra, Yukon 2007-2013",
    makes: ["Chevrolet", "GMC"],
    vehicles: [
      { years: "2007-2013", make: "Chevrolet", model: "Silverado 1500" },
      { years: "2007-2013", make: "Chevrolet", model: "Tahoe" },
      { years: "2007-2013", make: "GMC", model: "Sierra 1500" },
    ],
    condition: "OEM Used", mileage: "88,000 mi", stock: "In Stock", price: 2250,
    sku: "ENG-LC9-53-004", warranty: "90-Day Limited Warranty",
    specs: "5.3L (325 ci) V8, AFM-equipped, iron block",
    description: "Dependable OEM 5.3L V8 at a budget-friendly price. Verified mileage, compression tested, and delivered with intake and exhaust manifolds attached.",
  },
  {
    id: "p-005", title: "2.4L i-VTEC 4-Cylinder Engine", image: eng5, category: "engines",
    compatibility: "Honda Accord, CR-V 2008-2015 / Acura TSX 2009-2014",
    makes: ["Honda"],
    vehicles: [
      { years: "2008-2015", make: "Honda", model: "Accord" },
      { years: "2008-2015", make: "Honda", model: "CR-V" },
      { years: "2009-2014", make: "Acura", model: "TSX" },
    ],
    condition: "OEM Used", mileage: "72,000 mi", stock: "In Stock", price: 1690,
    sku: "ENG-K24-24-005", warranty: "1-Year Limited Warranty",
    specs: "2.4L (K24) DOHC 16-valve I4, i-VTEC, aluminum block",
    description: "Free-revving OEM K24 i-VTEC engine, fully tested and cleaned. Compression verified on all four cylinders with no leaks at the head or pan.",
  },
  {
    id: "p-006", title: "6L80E 6-Speed Automatic Transmission", image: trans1, category: "transmissions",
    compatibility: "Chevrolet Silverado, Tahoe / GMC Sierra, Yukon 2007-2014",
    makes: ["Chevrolet", "GMC"],
    vehicles: [
      { years: "2007-2014", make: "Chevrolet", model: "Silverado 1500" },
      { years: "2007-2014", make: "Chevrolet", model: "Tahoe" },
      { years: "2007-2014", make: "GMC", model: "Sierra 1500" },
    ],
    condition: "OEM Used", mileage: "64,000 mi", stock: "In Stock", price: 1490,
    sku: "TRN-6L80E-006", warranty: "1-Year Limited Warranty",
    specs: "6-speed electronically controlled automatic, 2WD/4WD, with torque converter",
    description: "OEM 6L80E tested for clean shifts through every gear, fluid analyzed for debris, and checked for pan, cooler line and bellhousing leaks.",
  },
  {
    id: "p-007", title: "6R80 6-Speed Automatic Transmission", image: trans2, category: "transmissions",
    compatibility: "Ford F-150 2009-2014, Expedition 2009-2017",
    makes: ["Ford"],
    vehicles: [
      { years: "2009-2014", make: "Ford", model: "F-150" },
      { years: "2009-2017", make: "Ford", model: "Expedition" },
    ],
    condition: "OEM Used", mileage: "71,000 mi", stock: "In Stock", price: 1590,
    sku: "TRN-6R80-007", warranty: "1-Year Limited Warranty",
    specs: "6-speed SelectShift automatic, 4WD, torque converter included",
    description: "OEM Ford 6R80 with verified mileage. Gear engagement and line pressure tested; fluid shows no clutch material or metal debris.",
  },
  {
    id: "p-008", title: "8HP45 8-Speed Automatic Transmission", image: trans3, category: "transmissions",
    compatibility: "Ram 1500, Jeep Grand Cherokee 2014-2019 / Dodge Charger 2015-2019",
    makes: ["Ram", "Jeep", "Dodge"],
    vehicles: [
      { years: "2014-2019", make: "Ram", model: "1500" },
      { years: "2014-2019", make: "Jeep", model: "Grand Cherokee" },
      { years: "2015-2019", make: "Dodge", model: "Charger" },
    ],
    condition: "OEM Used", mileage: "42,000 mi", stock: "Limited", price: 1890,
    sku: "TRN-8HP45-008", warranty: "1-Year Limited Warranty",
    specs: "8-speed automatic, 4WD/AWD, includes valve body and torque converter",
    description: "Smooth-shifting 8HP45 from a low-mileage donor. Valve body inspected, solenoids tested, and the transmission checked for leaks before shipping.",
  },
  {
    id: "p-009", title: "A750E 5-Speed Automatic Transmission", image: trans4, category: "transmissions",
    compatibility: "Toyota Tacoma, 4Runner, Tundra 2005-2015",
    makes: ["Toyota"],
    vehicles: [
      { years: "2005-2015", make: "Toyota", model: "Tacoma" },
      { years: "2005-2015", make: "Toyota", model: "4Runner" },
      { years: "2005-2013", make: "Toyota", model: "Tundra" },
    ],
    condition: "OEM Used", mileage: "93,000 mi", stock: "In Stock", price: 1290,
    sku: "TRN-A750E-009", warranty: "90-Day Limited Warranty",
    specs: "5-speed automatic, 4WD, with torque converter",
    description: "Long-lived Toyota A750E, tested for engagement and smooth shift quality. Includes bellhousing and torque converter at no extra charge.",
  },
  {
    id: "p-010", title: "4L60E 4-Speed Automatic Transmission", image: trans5, category: "transmissions",
    compatibility: "Chevrolet Silverado, Tahoe / GMC Sierra 1999-2006",
    makes: ["Chevrolet", "GMC"],
    vehicles: [
      { years: "1999-2006", make: "Chevrolet", model: "Silverado 1500" },
      { years: "1999-2006", make: "Chevrolet", model: "Tahoe" },
      { years: "1999-2006", make: "GMC", model: "Sierra 1500" },
    ],
    condition: "OEM Remanufactured", mileage: "Rebuilt", stock: "In Stock", price: 1150,
    sku: "TRN-4L60E-010", warranty: "18-Month Powertrain Warranty",
    specs: "4-speed automatic, 2WD, updated pump and 4th-gear clutch pack",
    description: "Remanufactured 4L60E with updated clutches, steels and seals. Dyno-simulated before packing; ideal for fleet and daily-driver use.",
  },
  {
    id: "p-011", title: "LED Projector Headlight Pair", image: misc1, category: "other-parts",
    compatibility: "Honda Accord 2018-2022",
    makes: ["Honda"],
    vehicles: [{ years: "2018-2022", make: "Honda", model: "Accord" }],
    condition: "OEM Used", mileage: "Clean lenses", stock: "In Stock", price: 540,
    sku: "OTH-HLED-ACC-011", warranty: "90-Day Limited Warranty",
    specs: "Left and right LED projector assemblies with DRL light bar",
    description: "OEM left and right LED headlight assemblies with crystal-clear lenses, intact mounting tabs, and verified working DRL and low/high beams.",
  },
  {
    id: "p-012", title: "Adjustable Coilover Suspension Set", image: misc2, category: "other-parts",
    compatibility: "Subaru WRX 2015-2021 / Toyota GR86 2022-2024",
    makes: ["Toyota"],
    vehicles: [
      { years: "2022-2024", make: "Toyota", model: "GR86" },
      { years: "2015-2021", make: "Subaru", model: "WRX" },
    ],
    condition: "OEM Used", mileage: "Low wear", stock: "Limited", price: 780,
    sku: "OTH-COIL-GR86-012", warranty: "90-Day Limited Warranty",
    specs: "Pair of adjustable coilover struts with springs and top mounts",
    description: "Matched pair of adjustable coilover assemblies with free-moving dampers and no oil seepage. Ready to bolt on for street or spirited driving.",
  },
  {
    id: "p-013", title: "OEM Alloy Wheel Set (4)", image: misc3, category: "other-parts",
    compatibility: "BMW 3 Series, 4 Series 2012-2019 (5x120)",
    makes: ["BMW"],
    vehicles: [
      { years: "2012-2019", make: "BMW", model: "3 Series" },
      { years: "2014-2019", make: "BMW", model: "4 Series" },
    ],
    condition: "OEM Used", mileage: "Straight, no cracks", stock: "In Stock", price: 620,
    sku: "OTH-WHL-BMW-013", warranty: "30-Day Return Window",
    specs: "Set of four 18\" gloss-black alloys, 5x120 bolt pattern, TPMS-ready",
    description: "Four OEM alloy wheels checked on a balancer for runout and inspected for cracks and bends. Light cosmetic wear only.",
  },
  {
    id: "p-014", title: "Aluminum Core Radiator", image: misc4, category: "other-parts",
    compatibility: "Nissan 350Z 2003-2008, 370Z 2009-2020",
    makes: ["Nissan"],
    vehicles: [
      { years: "2003-2008", make: "Nissan", model: "350Z" },
      { years: "2009-2020", make: "Nissan", model: "370Z" },
    ],
    condition: "OEM Used", mileage: "Pressure tested", stock: "In Stock", price: 285,
    sku: "OTH-RAD-Z-014", warranty: "90-Day Limited Warranty",
    specs: "Aluminum core with plastic tanks, pressure tested to 20 psi",
    description: "OEM radiator pressure tested for leaks, with straight fins and clean tanks. Includes mounting brackets where applicable.",
  },
  {
    id: "p-015", title: "High-Output Alternator 180A", image: misc5, category: "other-parts",
    compatibility: "Jeep Wrangler JK 2012-2018 / Dodge Ram 1500 2009-2018",
    makes: ["Jeep", "Ram"],
    vehicles: [
      { years: "2012-2018", make: "Jeep", model: "Wrangler JK" },
      { years: "2009-2018", make: "Ram", model: "1500" },
    ],
    condition: "OEM Remanufactured", mileage: "Bench tested", stock: "In Stock", price: 215,
    sku: "OTH-ALT-JK-015", warranty: "1-Year Limited Warranty",
    specs: "180A output, 6-groove pulley, 12V",
    description: "Remanufactured alternator, load tested on the bench to full output. Ready to bolt on with a new pulley and regulator.",
  },
];

export const TESTIMONIALS = [
  { name: "Marcus R.", vehicle: "Ram 1500 owner, Texas", text: "They matched the HEMI to my VIN on the phone and caught that I needed the MDS version. Arrived on a pallet, bolted right in." },
  { name: "Sarah K.", vehicle: "Honda Accord owner, Ohio", text: "The tech actually asked for my VIN and my build date before quoting. Saved me from ordering the wrong K24. Fair price, real warranty." },
  { name: "James T.", vehicle: "Silverado owner, Georgia", text: "Beat every dealership quote I got on a 6L80E. Freight was coordinated for me and the trans shifted perfectly." },
  { name: "Amanda D.", vehicle: "Toyota Tacoma owner, Arizona", text: "The A750E showed up crated with the test sheet taped to it. Shifts like new and the price was far under the dealer's." },
  { name: "Robert J.", vehicle: "Independent shop owner, Florida", text: "I order a few engines a month. They always match to the VIN and tell me the donor mileage straight. No surprises." },
  { name: "Priya N.", vehicle: "Ford F-150 owner, Illinois", text: "Called at lunch, had a Coyote quote and freight booked before I went back to work. Easy, honest people." },
  { name: "Chris M.", vehicle: "Jeep Wrangler owner, Colorado", text: "Alternator arrived in two days and works great. They even checked my build date before shipping." },
  { name: "Dana W.", vehicle: "Fleet manager, Georgia", text: "We buy transmissions for the fleet here. Consistent quality, solid warranty, and someone always picks up." },
];

export const FAQS = [
  { q: "How do I find the right part for my vehicle?", a: "Use the Vehicle Part Finder or browse the catalog, then call us with your VIN. A technician matches the part to your exact engine code, trim and build date." },
  { q: "How do I place an order?", a: "Orders are placed by phone only at (888) 927-9986. Add parts to your call list, call with your VIN, and we confirm price, fitment and freight on the same call." },
  { q: "How long does delivery take?", a: "Most parts ship by freight within 1-2 business days and arrive in 3-7 business days. Liftgate and residential delivery are available." },
  { q: "Can I return or exchange a part?", a: "Yes. If a part does not match the confirmed VIN or arrives damaged, call within 7 days for a return or exchange. See our Terms of Service for core and warranty details." },
  { q: "What if I need help choosing a part?", a: "That is what the phone is for. Our technicians can compare mileage, condition and warranty options and recommend the best fit for your budget." },
];

export const TIPS = [
  { title: "How to read a compression test result", tag: "Engines", read: "4 min read" },
  { title: "Signs your transmission is failing", tag: "Transmissions", read: "5 min read" },
  { title: "Why your VIN matters when buying a used engine", tag: "Buying guide", read: "3 min read" },
];

export const INSPECTION_STEPS = [
  { title: "Compression testing", text: "Every cylinder is tested and must be within spec of its neighbors." },
  { title: "Gear engagement check", text: "Transmissions are run through each gear and checked for clean engagement." },
  { title: "Fluid analysis", text: "Oil and ATF are sampled for metal, coolant, and clutch debris." },
  { title: "Leak inspection", text: "Seals, pans, and cooler lines are pressure checked and inspected." },
  { title: "VIN matching", text: "We match your VIN to the donor to guarantee 100% fitment." },
];
