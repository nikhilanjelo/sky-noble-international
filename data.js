// Sky Noble International — catalog data (DRAFT)
// Eligibility facts (chassis codes, SEVS entry, year range, km limit) come from the
// public SEVS register as listed on 4 Dec 2026. PRICES ARE INDICATIVE PLACEHOLDERS:
// confirm every figure with Sky Noble before launch.
// price = indicative landed price in AUD: car + Japan transport + shipping to Melbourne
// + import costs + compliance + roadworthy. Rego and stamp duty are separate.
// fuel = approx. L/100 km on the Japanese test cycle.

window.SN_MODELS = [
  {
    id: "aqua", make: "Toyota", name: "Aqua", body: "Hatch", seats: 5, fuel: 2.9,
    code: "MXPK10 / MXPK11 / MXPK15", sevs: "MRE-000948", years: "2021 – now", km: "Under 80,000 km",
    au: "Never sold new.",
    blurb: "Toyota's best-selling small hybrid in Japan. Smaller outside than a Corolla, roomier inside than it looks, and the lowest fuel bill in the catalog.",
    img: "aqua", colours: [
      { n: "Platinum White Pearl", h: "#EEEDEA", img: "aqua" },
      { n: "Blue Metallic", h: "#2A8BD8", img: "aqua-blue" },
      { n: "Black Mica", h: "#18191B", img: "aqua-black" },
      { n: "Silver Metallic", h: "#B9BCC0" }, { n: "Fresh Green", h: "#7E9C7A" }
    ],
    grades: [
      { n: "X", tier: "Base", price: 21900, adds: ["Toyota Safety Sense", "Keyless start", "Steel wheels with covers"] },
      { n: "G", tier: "Mid", price: 24500, adds: ["Alloy wheels", "Smart entry", "Climate control", "LED headlights"] },
      { n: "Z", tier: "Top", price: 27900, adds: ["10.5\" display", "Heated seats", "Power-supply outlet (1500W)", "Adaptive headlights"] }
    ]
  },
  {
    id: "prius", make: "Toyota", name: "Prius", body: "Hatch", seats: 5, fuel: 3.5,
    code: "MXWH60 / MXWH61 / ZVW60", sevs: "MRE-000328", years: "2012 – now", km: "Under 80,000 km",
    au: "Sold new here too. Importing a low-km Japanese one usually costs less.",
    blurb: "The new-shape Prius looks nothing like the old one. Low, wide and quick, and still around 3.5 L/100 km.",
    img: "prius", colours: [
      { n: "Mustard", h: "#D9A21B", img: "prius" }, { n: "Super White II", h: "#F2F2EF" },
      { n: "Attitude Black", h: "#141516" }, { n: "Ash", h: "#8E9091" }
    ],
    grades: [
      { n: "U", tier: "Base", price: 34900, adds: ["1.8L hybrid", "Safety Sense", "8\" display"] },
      { n: "G", tier: "Mid", price: 38900, adds: ["2.0L hybrid (144 kW)", "19\" alloys", "Smart entry"] },
      { n: "Z", tier: "Top", price: 44900, adds: ["12.3\" display", "Leather seats, heated + ventilated", "Panoramic view monitor"] }
    ]
  },
  {
    id: "yaris", make: "Toyota", name: "Yaris Hybrid", body: "Hatch", seats: 5, fuel: 2.8,
    code: "MXPH10 / MXPH15", sevs: "MRE-000952", years: "2020 – now", km: "Under 80,000 km",
    au: "Sold new here too, but rarely below dealer price.",
    blurb: "Tiny footprint, light steering, easy to park in Fitzroy. One of the most fuel-efficient petrol cars ever made.",
    img: "yaris", colours: [
      { n: "Coral Crystal Shine", h: "#C8262C", img: "yaris" }, { n: "White Pearl", h: "#F0EFEB" },
      { n: "Black", h: "#151617" }, { n: "Brass Gold", h: "#B49A62" }
    ],
    grades: [
      { n: "X", tier: "Base", price: 19900, adds: ["Safety Sense", "Keyless start"] },
      { n: "G", tier: "Mid", price: 21900, adds: ["Alloys", "Smart entry", "Display audio"] },
      { n: "Z", tier: "Top", price: 24900, adds: ["Head-up display", "LED headlights", "Adaptive cruise"] }
    ]
  },
  {
    id: "fielder", make: "Toyota", name: "Corolla Fielder Hybrid", body: "Wagon", seats: 5, fuel: 3.7,
    code: "NKE165", sevs: "MRE-000032", years: "2013 – now", km: "Under 80,000 km",
    au: "Never sold new.",
    blurb: "A practical small wagon that Uber and delivery drivers in Japan swear by. Big boot, low running costs, nothing to go wrong.",
    img: "fielder", colours: [
      { n: "Silver Metallic", h: "#BFC2C5", img: "fielder" }, { n: "White Pearl", h: "#EFEEEA" },
      { n: "Black Mica", h: "#18191B" }, { n: "Dark Blue Mica", h: "#1F2B4A" }
    ],
    grades: [
      { n: "Hybrid", tier: "Base", price: 17900, adds: ["Safety Sense C", "Keyless start"] },
      { n: "Hybrid G", tier: "Mid", price: 19900, adds: ["Smart entry", "Alloys", "Fog lights"] },
      { n: "Hybrid W×B", tier: "Top", price: 22500, adds: ["Sports seats", "LED headlights", "16\" alloys"] }
    ]
  },
  {
    id: "touring", make: "Toyota", name: "Corolla Touring Hybrid", body: "Wagon", seats: 5, fuel: 3.8,
    code: "ZWE211 / ZWE214", sevs: "MRE-000001", years: "2019 – now", km: "Under 80,000 km",
    au: "The wagon was never sold new here.",
    blurb: "The current Corolla as a long, low wagon. More boot than the hatch and the same smooth 1.8 hybrid.",
    img: "touring", colours: [
      { n: "Dark Blue Mica", h: "#1F2B4A", img: "touring" }, { n: "White Pearl", h: "#EFEEEA" },
      { n: "Attitude Black", h: "#141516" }, { n: "Silver", h: "#BEC1C4" }
    ],
    grades: [
      { n: "G-X", tier: "Base", price: 23900, adds: ["Safety Sense", "Display audio", "Keyless"] },
      { n: "S", tier: "Mid", price: 25900, adds: ["Alloys", "Smart entry", "Climate control"] },
      { n: "W×B", tier: "Top", price: 28900, adds: ["Sports seats", "17\" alloys", "LED fogs"] }
    ]
  },
  {
    id: "chr", make: "Toyota", name: "C-HR Hybrid", body: "SUV", seats: 5, fuel: 4.0,
    code: "ZYX10", sevs: "MRE-000070", years: "2016 – 2019", km: "Under 80,000 km",
    au: "Sold new here, hybrid only from 2020.",
    blurb: "The small SUV people buy for the shape. Hybrid models here are scarce, in Japan they are everywhere.",
    img: "chr", colours: [
      { n: "Radiant Green", h: "#8CC63E", img: "chr" }, { n: "White Pearl", h: "#EFEEEA" },
      { n: "Black Mica", h: "#18191B" }, { n: "Metal Stream", h: "#A6ABB0" }
    ],
    grades: [
      { n: "S", tier: "Base", price: 21500, adds: ["Safety Sense P", "Adaptive cruise"] },
      { n: "G", tier: "Mid", price: 24500, adds: ["Leather/fabric seats", "Heated seats", "LED headlights"] },
      { n: "G Mode-Nero", tier: "Top", price: 26500, adds: ["Black-out styling", "18\" black alloys"] }
    ]
  },
  {
    id: "sienta", make: "Toyota", name: "Sienta Hybrid", body: "People mover", seats: 7, fuel: 3.5,
    code: "MXPL10 / MXPL15", sevs: "MRE-000086", years: "2003 – 2025", km: "Under 80,000 km",
    au: "Never sold new.",
    blurb: "Seven seats and two sliding doors in a car shorter than a Corolla. The cheapest way to move a growing family on hybrid power.",
    img: "sienta", colours: [
      { n: "Ash", h: "#B5AD9D", img: "sienta" }, { n: "Platinum White", h: "#EEEDEA" },
      { n: "Black", h: "#151617" }, { n: "Moss Green", h: "#6F7A5E" }
    ],
    grades: [
      { n: "X", tier: "Base", price: 27900, adds: ["7 seats", "Power slide door (left)", "Safety Sense"] },
      { n: "G", tier: "Mid", price: 30900, adds: ["Both doors powered", "Smart entry", "Alloys"] },
      { n: "Z", tier: "Top", price: 33900, adds: ["10.5\" display", "LED headlights", "Heated seats"] }
    ]
  },
  {
    id: "noah", make: "Toyota", name: "Noah / Voxy Hybrid", body: "People mover", seats: 8, fuel: 4.3,
    code: "ZWR90 / ZWR95", sevs: "MRE-000214", years: "2022 – now", km: "Under 80,000 km",
    au: "Never sold new.",
    blurb: "Japan's favourite family van. Eight seats, a flat floor and sliding doors both sides, at small-car fuel use.",
    img: "noah", colours: [
      { n: "White Pearl", h: "#EFEEEA", img: "noah" }, { n: "Attitude Black", h: "#141516" },
      { n: "Metal Stream", h: "#A6ABB0" }, { n: "Dark Blue", h: "#25304A" }
    ],
    grades: [
      { n: "X", tier: "Base", price: 39900, adds: ["8 seats", "Safety Sense", "Power slide doors"] },
      { n: "G", tier: "Mid", price: 43900, adds: ["Smart entry", "Universal step", "Alloys"] },
      { n: "S-Z", tier: "Top", price: 48900, adds: ["Captain seats (7)", "Panoramic monitor", "Hands-free doors"] }
    ]
  },
  {
    id: "harrier", make: "Toyota", name: "Harrier Hybrid", body: "SUV", seats: 5, fuel: 4.5,
    code: "AXUH80 / AXUH85", sevs: "MRE-000234", years: "2020 – 2026", km: "",
    au: "Never sold new here. Think of it as the RAV4's luxury cousin.",
    blurb: "Same hybrid running gear as a RAV4, with a cabin closer to a Lexus. One of the best-value premium SUVs you can import.",
    img: "harrier", colours: [
      { n: "Precious Black Pearl", h: "#101113", img: "harrier" }, { n: "White Pearl", h: "#F0EFEB" },
      { n: "Sleek Steel", h: "#9EA2A6" }, { n: "Dark Blue", h: "#1D2843" }
    ],
    grades: [
      { n: "S", tier: "Base", price: 39900, adds: ["2.5L hybrid", "Safety Sense", "8\" display"] },
      { n: "G", tier: "Mid", price: 44900, adds: ["12.3\" display", "Power tailgate", "Heated seats"] },
      { n: "Z Leather", tier: "Top", price: 52900, adds: ["Leather, ventilated seats", "JBL audio", "Digital mirror"] }
    ]
  },
  {
    id: "camry", make: "Toyota", name: "Camry Hybrid AWD", body: "Sedan", seats: 5, fuel: 4.7,
    code: "AXVH75", sevs: "MRE-000947", years: "2021 – 2023", km: "",
    au: "Sold new here front-drive only. The all-wheel-drive hybrid never came.",
    blurb: "The Camry you know, with all-wheel drive and Japanese-spec trim. Comfortable, roomy, built to last.",
    img: "camry", colours: [
      { n: "Platinum White Pearl", h: "#EFEEEA", img: "camry" }, { n: "Attitude Black", h: "#141516" },
      { n: "Graphite", h: "#5B5E62" }
    ],
    grades: [
      { n: "X E-Four", tier: "Base", price: 32900, adds: ["AWD hybrid", "Safety Sense"] },
      { n: "G E-Four", tier: "Mid", price: 35900, adds: ["Smart entry", "Power seat", "Alloys"] },
      { n: "WS E-Four", tier: "Top", price: 38900, adds: ["Sports styling", "18\" alloys", "Paddle shifters"] }
    ]
  },
  {
    id: "crown", make: "Toyota", name: "Crown Hybrid", body: "Sedan", seats: 5, fuel: 4.9,
    code: "AZSH20 / AZSH21", sevs: "MRE-000141", years: "2018 – 2022", km: "Under 80,000 km",
    au: "This generation was never sold here.",
    blurb: "Toyota's flagship sedan in Japan. Executive comfort for the price of a mid-spec Camry.",
    img: "crown", colours: [
      { n: "Precious Galaxy", h: "#3B3D42", img: "crown" }, { n: "White Pearl", h: "#F0EFEB" },
      { n: "Black", h: "#121314" }
    ],
    grades: [
      { n: "S", tier: "Base", price: 33900, adds: ["2.5L hybrid", "Safety Sense", "Leather wheel"] },
      { n: "RS", tier: "Mid", price: 37900, adds: ["Sports suspension", "18\" alloys"] },
      { n: "RS Advance", tier: "Top", price: 41900, adds: ["Leather", "Adaptive suspension", "Head-up display"] }
    ]
  },
  {
    id: "fit", make: "Honda", name: "Fit e:HEV", body: "Hatch", seats: 5, fuel: 3.4,
    code: "GR3 / GR4", sevs: "MRE-000358", years: "2013 – now", km: "Under 161,174 km",
    au: "Sold here as the Jazz, petrol only.",
    blurb: "The hybrid Jazz Australia never got. Honda's magic seats fold flat or flip up, and the two-motor hybrid drives like an EV around town.",
    img: "fit", colours: [
      { n: "Platinum White Pearl", h: "#EFEEEA", img: "fit" }, { n: "Crystal Black", h: "#141516" },
      { n: "Surf Blue", h: "#6B93B6" }, { n: "Premium Crystal Red", h: "#8E1C24" }
    ],
    grades: [
      { n: "Basic", tier: "Base", price: 19500, adds: ["Honda Sensing", "Magic seats"] },
      { n: "Home", tier: "Mid", price: 21500, adds: ["Alloys", "Smart entry", "Soft-touch trim"] },
      { n: "Luxe", tier: "Top", price: 24500, adds: ["Leather seats", "Heated seats", "16\" alloys"] }
    ]
  },
  {
    id: "vezel", make: "Honda", name: "Vezel Hybrid", body: "SUV", seats: 5, fuel: 4.0,
    code: "RU3 / RU4", sevs: "MRE-000019", years: "2013 – 2021", km: "",
    au: "Sold here as the HR-V, petrol only.",
    blurb: "A hybrid HR-V. Small SUV height, big back seat, and a boot that swallows a pram without a fight.",
    img: "vezel", colours: [
      { n: "Crystal Black Pearl", h: "#141516", img: "vezel" }, { n: "Platinum White Pearl", h: "#EFEEEA", img: "vezel-white" },
      { n: "Lunar Silver", h: "#B8BBBE" }, { n: "Ruse Black Metallic", h: "#3A3633" }
    ],
    grades: [
      { n: "Hybrid", tier: "Base", price: 18900, adds: ["Honda Sensing", "Auto climate"] },
      { n: "Hybrid X", tier: "Mid", price: 20900, adds: ["Smart entry", "Alloys", "LED headlights"] },
      { n: "Hybrid Z", tier: "Top", price: 23500, adds: ["Half-leather", "17\" alloys", "Paddle shifters"] }
    ]
  },
  {
    id: "shuttle", make: "Honda", name: "Shuttle Hybrid", body: "Wagon", seats: 5, fuel: 3.9,
    code: "GP7 / GP8", sevs: "MRE-000730", years: "2015 – now", km: "Under 80,000 km",
    au: "Never sold new.",
    blurb: "A Jazz-sized wagon with a 570-litre boot. One of the cheapest hybrids you can put on the road in Victoria.",
    img: "shuttle", colours: [
      { n: "Lunar Silver", h: "#B8BBBE", img: "shuttle" }, { n: "White Orchid Pearl", h: "#EFEEEA" },
      { n: "Crystal Black", h: "#141516" }, { n: "Midnight Blue", h: "#202A44" }
    ],
    grades: [
      { n: "Hybrid", tier: "Base", price: 16900, adds: ["Keyless start", "Auto climate"] },
      { n: "Hybrid X", tier: "Mid", price: 18500, adds: ["Honda Sensing", "Alloys", "LED lights"] },
      { n: "Hybrid Z", tier: "Top", price: 20500, adds: ["Half-leather", "16\" alloys", "Paddle shifters"] }
    ]
  },
  {
    id: "freed", make: "Honda", name: "Freed Hybrid", body: "People mover", seats: 6, fuel: 4.6,
    code: "GB7 / GB8 / GT5–GT8", sevs: "MRE-000833", years: "2019 – 2025", km: "Under 80,000 km",
    au: "Never sold new.",
    blurb: "Six seats, sliding doors, and it fits in a city car space. A small-family favourite in Tokyo.",
    img: "freed", colours: [
      { n: "Sunlight White Pearl", h: "#F1F0EB", img: "freed" }, { n: "Crystal Black", h: "#141516" },
      { n: "Lunar Silver", h: "#B8BBBE" }, { n: "Moonlight Blue", h: "#3F5578" }
    ],
    grades: [
      { n: "B", tier: "Base", price: 22900, adds: ["6 seats", "Honda Sensing"] },
      { n: "G", tier: "Mid", price: 25500, adds: ["Power slide doors", "Smart entry"] },
      { n: "Crosstar", tier: "Top", price: 27900, adds: ["SUV styling", "Roof rails", "Waterproof seats"] }
    ]
  },
  {
    id: "odyssey", make: "Honda", name: "Odyssey e:HEV", body: "People mover", seats: 7, fuel: 5.0,
    code: "RC4", sevs: "MRE-000638", years: "2016 – now", km: "Under 80,000 km",
    au: "Sold here petrol only.",
    blurb: "A low, car-like people mover with the two-motor hybrid. Second-row captain seats that recline like business class.",
    img: "odyssey", colours: [
      { n: "Obsidian Blue Pearl", h: "#1B2542", img: "odyssey" }, { n: "White Orchid Pearl", h: "#EFEEEA" },
      { n: "Crystal Black", h: "#141516" }
    ],
    grades: [
      { n: "Absolute", tier: "Base", price: 33900, adds: ["7 seats", "Honda Sensing", "Power doors"] },
      { n: "Absolute EX", tier: "Mid", price: 37900, adds: ["Leather", "Power tailgate", "Navigation"] },
      { n: "EX Advance", tier: "Top", price: 41900, adds: ["Ottoman second row", "Heated + ventilated seats"] }
    ]
  },
  {
    id: "serena", make: "Nissan", name: "Serena e-POWER", body: "People mover", seats: 8, fuel: 5.0,
    code: "C27 / C28", sevs: "MRE-000790", years: "2010 – now", km: "Under 80,000 km",
    au: "Never sold new.",
    blurb: "Nissan's e-POWER: a petrol engine that only charges, an electric motor that drives. It feels like an EV with no charging cable.",
    img: "serena", colours: [
      { n: "Brilliant White Pearl", h: "#F0EFEB", img: "serena" }, { n: "Diamond Black", h: "#141516" },
      { n: "Brilliant Silver", h: "#B9BCC0" }
    ],
    grades: [
      { n: "X", tier: "Base", price: 26900, adds: ["8 seats", "Intelligent emergency braking"] },
      { n: "XV", tier: "Mid", price: 29900, adds: ["ProPILOT assist", "Hands-free door"] },
      { n: "Highway Star V", tier: "Top", price: 33900, adds: ["Aero styling", "Alloys", "Dual-zone climate"] }
    ]
  },
  {
    id: "xtrail", make: "Nissan", name: "X-Trail Hybrid", body: "SUV", seats: 5, fuel: 5.4,
    code: "HT32 / HNT32", sevs: "MRE-000169", years: "2015 – 2022", km: "",
    au: "Sold here in petrol and diesel only.",
    blurb: "The X-Trail Victorians know, with the hybrid Nissan kept for Japan. 4WD versions available.",
    img: "xtrail", colours: [
      { n: "Burgundy", h: "#6B1A25", img: "xtrail" }, { n: "Brilliant White Pearl", h: "#F0EFEB" },
      { n: "Diamond Black", h: "#141516" }, { n: "Titanium Khaki", h: "#7A7464" }
    ],
    grades: [
      { n: "20X", tier: "Base", price: 23900, adds: ["2.0L hybrid", "Emergency braking"] },
      { n: "20Xi", tier: "Mid", price: 26500, adds: ["ProPILOT", "Power tailgate"] },
      { n: "Autech", tier: "Top", price: 29900, adds: ["Leather", "Unique bumpers + alloys"] }
    ]
  },
  {
    id: "xv", make: "Subaru", name: "XV Hybrid", body: "SUV", seats: 5, fuel: 6.3,
    code: "GPE / GTE", sevs: "MRE-000866", years: "2013 – 2020", km: "Under 80,000 km",
    au: "Sold here as XV Hybrid from 2021, at a higher price.",
    blurb: "Symmetrical all-wheel drive for snow trips to Mount Buller, with a mild hybrid for the drive back.",
    img: "xv", colours: [
      { n: "Horizon Blue Pearl", h: "#7F9BB3", img: "xv" }, { n: "Crystal White Pearl", h: "#F0EFEB" },
      { n: "Crystal Black Silica", h: "#141516" }
    ],
    grades: [
      { n: "Advance", tier: "Base", price: 22900, adds: ["AWD", "EyeSight"] },
      { n: "Advance EX", tier: "Mid", price: 24500, adds: ["EyeSight X-mode", "Leather wheel"] },
      { n: "Advance Style", tier: "Top", price: 26500, adds: ["Sport alloys", "Upgraded trim"] }
    ]
  },
  {
    id: "ignis", make: "Suzuki", name: "Ignis Hybrid", body: "Hatch", seats: 5, fuel: 5.0,
    code: "FF21S", sevs: "MRE-000994", years: "2016 – 2025", km: "Under 80,000 km",
    au: "Sold here petrol only.",
    blurb: "A tiny, tough-looking city car with 4WD available. The cheapest way into a hybrid in the whole catalog.",
    img: "ignis", colours: [
      { n: "Caravan Ivory", h: "#D9CDB2", img: "ignis" }, { n: "Pure White", h: "#F2F2EF" },
      { n: "Flame Orange", h: "#D8662A" }, { n: "Tough Khaki", h: "#7D7A5F" }
    ],
    grades: [
      { n: "Hybrid MG", tier: "Base", price: 15900, adds: ["Mild hybrid", "Keyless start"] },
      { n: "Hybrid MX", tier: "Mid", price: 17500, adds: ["Dual camera brake support", "Alloys"] },
      { n: "Hybrid MZ", tier: "Top", price: 19500, adds: ["LED lights", "Auto climate", "4WD option"] }
    ]
  },
  {
    id: "rx", make: "Lexus", name: "RX 450h", body: "SUV", seats: 5, fuel: 5.4,
    code: "GYL20 / GYL25", sevs: "MRE-000153", years: "2009 – now", km: "",
    au: "Sold new here too, at much higher prices.",
    blurb: "A Lexus hybrid SUV with Japanese service history, often for the price of a new mid-size SUV.",
    img: "rx", colours: [
      { n: "Sonic Titanium", h: "#A9A8A2", img: "rx" }, { n: "White Nova", h: "#F0EFEB" },
      { n: "Graphite Black", h: "#18191B" }
    ],
    grades: [
      { n: "RX 450h", tier: "Base", price: 45900, adds: ["3.5L V6 hybrid AWD", "Lexus Safety System+"] },
      { n: "version L", tier: "Mid", price: 52900, adds: ["Semi-aniline leather", "Mark Levinson audio"] },
      { n: "F Sport", tier: "Top", price: 54900, adds: ["Adaptive suspension", "F Sport styling"] }
    ]
  }
];

// ---------------------------------------------------------------------------
// Added 4 Dec (round 2): budget hybrids, vans, V8s, Skyline & GT-R, camper.
// Years and km limits are from the SEVS register entry named in `sevs`.
// For older entries "grades" are years/versions rather than trim levels.
// ---------------------------------------------------------------------------
window.SN_MODELS.push(
  {
    id: "fitgp5", make: "Honda", name: "Fit Hybrid", body: "Hatch", seats: 5, fuel: 3.6,
    code: "GP5 / GP6", sevs: "MRE-000358", years: "2013 – now", km: "Under 161,174 km",
    au: "Sold here as the Jazz, petrol only.",
    blurb: "The previous-shape Fit with Honda's seven-speed hybrid. The cheapest way into a proper hybrid in Victoria.",
    img: "fitgp5", colours: [
      { n: "Premium Yellow Pearl", h: "#E2B43A", img: "fitgp5" }, { n: "White Orchid Pearl", h: "#EFEEEA" },
      { n: "Crystal Black", h: "#141516" }, { n: "Lunar Silver", h: "#B8BBBE" }
    ],
    grades: [
      { n: "Hybrid (2014)", tier: "Base", price: 11900, adds: ["Magic seats", "Keyless start", "Auto climate"] },
      { n: "Hybrid F (2017)", tier: "Mid", price: 13900, adds: ["Honda Sensing", "Smart entry"] },
      { n: "Hybrid S (2019)", tier: "Top", price: 15900, adds: ["Sports styling", "16\" alloys", "Paddle shifters"] }
    ]
  },
  {
    id: "vitz", make: "Toyota", name: "Vitz Hybrid", body: "Hatch", seats: 5, fuel: 3.4,
    code: "NHP130", sevs: "MRE-000172", years: "2017 – 2020", km: "",
    au: "Sold here as the Yaris, petrol only.",
    blurb: "The hybrid Yaris before the current one. Aqua running gear in a smaller, lighter body.",
    img: "vitz", colours: [
      { n: "Super Red", h: "#B3202A", img: "vitz" }, { n: "Super White", h: "#F2F2EF" },
      { n: "Black", h: "#151617" }, { n: "Silver", h: "#B9BCC0" }
    ],
    grades: [
      { n: "Hybrid F", tier: "Base", price: 12900, adds: ["Safety Sense C", "Keyless start"] },
      { n: "Hybrid U", tier: "Mid", price: 14500, adds: ["Smart entry", "Alloys", "Auto climate"] },
      { n: "Hybrid GR Sport", tier: "Top", price: 16900, adds: ["GR body kit", "Sports suspension", "17\" alloys"] }
    ]
  },
  {
    id: "prius50", make: "Toyota", name: "Prius (50 series)", body: "Hatch", seats: 5, fuel: 3.7,
    code: "ZVW50 / ZVW51 / ZVW55", sevs: "MRE-000328", years: "2012 – now", km: "Under 80,000 km",
    au: "Sold new here too. Japanese ones are often lower-km and better optioned.",
    blurb: "The Prius every Uber driver knows. Bulletproof, roomy and around 3.7 L/100 km. AWD (E-Four) versions too.",
    img: "prius50", colours: [
      { n: "Super White II", h: "#F2F2EF", img: "prius50" }, { n: "Attitude Black", h: "#141516" },
      { n: "Silver Metallic", h: "#B9BCC0" }, { n: "Emotional Red", h: "#9E1B22" }
    ],
    grades: [
      { n: "S (2016)", tier: "Base", price: 16900, adds: ["Safety Sense P", "Smart entry"] },
      { n: "S Safety Plus (2019)", tier: "Mid", price: 19900, adds: ["Adaptive cruise", "Blind-spot monitor", "Facelift styling"] },
      { n: "A Premium (2020)", tier: "Top", price: 23900, adds: ["Leather", "Heated seats", "Head-up display"] }
    ]
  },
  // ---------- V8 ----------
  {
    id: "century", make: "Toyota", name: "Century", body: "Sedan", seats: 5, fuel: 8.1,
    code: "UWG60", sevs: "MRE-000327", years: "1997 – 2025", km: "Under 80,000 km",
    au: "Never sold here. Japan's state car, hand-built at about 50 a month.",
    blurb: "A 5.0 V8 hybrid limousine with wool seats, lace covers and rear-seat massage. Nothing on Australian roads looks like it.",
    img: "century", interior: "int-century", colours: [
      { n: "Kamui Eternal Black", h: "#0E0F11", img: "century" }, { n: "Ginga Silver", h: "#9FA3A8" },
      { n: "Seiran Blue", h: "#1E2A44" }
    ],
    grades: [
      { n: "2018–2019", tier: "Early", price: 84900, adds: ["5.0 V8 hybrid", "Rear massage seats", "Rear-seat controls"] },
      { n: "2020–2022", tier: "Mid", price: 99900, adds: ["Updated safety", "Rear entertainment"] },
      { n: "2023–2025", tier: "Late", price: 118900, adds: ["Latest updates", "Lowest kilometres"] }
    ]
  },
  {
    id: "ls600h", make: "Lexus", name: "LS 600h", body: "Sedan", seats: 5, fuel: 9.3,
    code: "UVF45 / UVF46", sevs: "MRE-000623", years: "2007 only", km: "",
    au: "Sold new here for over $200,000.",
    blurb: "A 5.0 V8 hybrid with all-wheel drive, built when Lexus was trying to out-engineer Mercedes. Now a bargain.",
    img: "ls600h", colours: [
      { n: "Starlight Black", h: "#0F1012", img: "ls600h" }, { n: "White Pearl", h: "#EFEEEA" }, { n: "Mercury Grey", h: "#6E7176" }
    ],
    grades: [
      { n: "LS 600h", tier: "Base", price: 22900, adds: ["5.0 V8 hybrid AWD", "Mark Levinson audio"] },
      { n: "version I", tier: "Mid", price: 25900, adds: ["Air suspension", "Pre-crash safety"] },
      { n: "version U", tier: "Top", price: 28900, adds: ["Rear climate seats", "Rear entertainment"] }
    ]
  },
  {
    id: "ls460", make: "Lexus", name: "LS 460", body: "Sedan", seats: 5, fuel: 11.5,
    code: "USF40 / USF41 / USF45 / USF46", sevs: "MRE-000203", years: "2006 – 2017", km: "",
    au: "Sold new here too, at around three times the price.",
    blurb: "A 4.6 V8 and an eight-speed auto in one of the quietest cabins ever made. Long-wheelbase versions too.",
    img: "ls460", colours: [
      { n: "Sonic Titanium", h: "#A9A8A2", img: "ls460" }, { n: "Starlight Black", h: "#0F1012" }, { n: "White Nova", h: "#F0EFEB" }
    ],
    grades: [
      { n: "LS 460 (2008)", tier: "Early", price: 17900, adds: ["4.6 V8", "Leather", "Mark Levinson audio"] },
      { n: "version L (2013)", tier: "Mid", price: 29900, adds: ["Facelift", "Semi-aniline leather", "Heated + ventilated seats"] },
      { n: "F Sport (2016)", tier: "Top", price: 39900, adds: ["Spindle grille", "Brembo brakes", "Sports suspension"] }
    ]
  },
  {
    id: "isf", make: "Lexus", name: "IS F", body: "Sedan", seats: 5, fuel: 11.8,
    code: "USE20", sevs: "MRE-000279", years: "2007 – 2008", km: "",
    au: "Sold new here too, but rarely with Japanese-level low kilometres.",
    blurb: "A 5.0 V8 in a small sedan, with stacked exhausts and a Yamaha-tuned intake. Lexus's first F car.",
    img: "isf", colours: [
      { n: "Ultrasonic Blue Mica", h: "#1E3FB0", img: "isf" }, { n: "White Pearl", h: "#EFEEEA" }, { n: "Black", h: "#141516" }
    ],
    grades: [
      { n: "IS F (2008)", tier: "Base", price: 34900, adds: ["5.0 V8, 311 kW", "Brembo brakes", "8-speed sport auto"] }
    ]
  },
  {
    id: "rcf", make: "Lexus", name: "RC F", body: "Coupe", seats: 4, fuel: 11.0,
    code: "USC10", sevs: "MRE-000981", years: "2014 – 2025", km: "",
    au: "Sold new here too, from over $140,000.",
    blurb: "A naturally aspirated 5.0 V8 coupe in an era of turbo fours. One of the last of its kind.",
    img: "rcf", colours: [
      { n: "Heat Blue", h: "#2140B8", img: "rcf" }, { n: "White Nova", h: "#F0EFEB" }, { n: "Graphite Black", h: "#18191B" }, { n: "Radiant Red", h: "#A0151E" }
    ],
    grades: [
      { n: "RC F (2015)", tier: "Early", price: 49900, adds: ["5.0 V8, 351 kW", "Torque-vectoring diff option"] },
      { n: "RC F (2019)", tier: "Mid", price: 64900, adds: ["Facelift", "Lighter, more power"] },
      { n: "Performance pack", tier: "Top", price: 89900, adds: ["Carbon roof, bonnet + wing", "Carbon brakes"] }
    ]
  },
  {
    id: "gsf", make: "Lexus", name: "GS F", body: "Sedan", seats: 5, fuel: 11.3,
    code: "URL10", sevs: "MRE-000774", years: "2015 – 2016", km: "",
    au: "Sold new here too, from around $150,000.",
    blurb: "A four-door that sounds like a race car. Same 5.0 V8 as the RC F in a full-size sedan.",
    img: "gsf", colours: [
      { n: "White Nova", h: "#F0EFEB", img: "gsf" }, { n: "Heat Blue", h: "#2140B8" }, { n: "Black", h: "#141516" }
    ],
    grades: [
      { n: "GS F", tier: "Base", price: 54900, adds: ["5.0 V8, 351 kW", "Torque-vectoring diff", "Mark Levinson audio"] }
    ]
  },
  {
    id: "is500", make: "Lexus", name: "IS 500 F Sport Performance", body: "Sedan", seats: 5, fuel: 12.2,
    code: "USE30", sevs: "MRE-000537", years: "2022 – 2025", km: "Under 80,000 km",
    au: "Sold new here in small numbers, at a much higher price.",
    blurb: "Probably the last new V8 sports sedan Japan will build. Quad exhausts, 5.0 litres, rear-wheel drive.",
    img: "is500", colours: [
      { n: "Incognito", h: "#4E5156", img: "is500" }, { n: "White Nova", h: "#F0EFEB" }, { n: "Black", h: "#141516" }
    ],
    grades: [
      { n: "F Sport Performance", tier: "Base", price: 92900, adds: ["5.0 V8, 354 kW", "Adaptive suspension", "Mark Levinson audio"] }
    ]
  },
  {
    id: "lc500", make: "Lexus", name: "LC 500", body: "Coupe", seats: 4, fuel: 12.4,
    code: "URZ100", sevs: "MRE-001020", years: "2020 – 2021", km: "",
    au: "Sold new here from about $200,000.",
    blurb: "A concept car that made it to production. 5.0 V8, ten-speed auto, and a cabin that feels hand-made.",
    img: "lc500", colours: [
      { n: "Radiant Red", h: "#A0151E", img: "lc500" }, { n: "White Nova", h: "#F0EFEB" }, { n: "Graphite Black", h: "#18191B" }
    ],
    grades: [
      { n: "LC 500", tier: "Base", price: 99900, adds: ["5.0 V8, 351 kW", "10-speed auto", "Leather"] },
      { n: "LC 500 S package", tier: "Top", price: 109900, adds: ["Carbon roof", "Active rear steer", "Alcantara"] }
    ]
  },
  // ---------- Skyline & GT-R ----------
  {
    id: "v36", make: "Nissan", name: "Skyline V36", body: "Coupe", seats: 4, fuel: 10.5,
    code: "V36 / CKV36", sevs: "MRE-000264", years: "1992 – 2025", km: "Under 80,000 km",
    au: "Sold here as the Infiniti G37, in small numbers.",
    blurb: "The cheapest way into a Skyline badge. A 3.5 or 3.7 V6, rear-wheel drive, sedan or coupe.",
    img: "v36", colours: [
      { n: "Brilliant Silver", h: "#B9BCC0", img: "v36" }, { n: "Super Black", h: "#121314" }, { n: "White Pearl", h: "#EFEEEA" }
    ],
    grades: [
      { n: "250GT sedan", tier: "Base", price: 12900, adds: ["2.5 V6", "Leather wheel", "Bose audio"] },
      { n: "370GT coupe", tier: "Mid", price: 17900, adds: ["3.7 V6, 245 kW", "7-speed auto"] },
      { n: "370GT Type SP", tier: "Top", price: 21900, adds: ["4-wheel active steer", "19\" alloys", "Leather"] }
    ]
  },
  {
    id: "v37h", make: "Nissan", name: "Skyline 350GT Hybrid", body: "Sedan", seats: 5, fuel: 6.0,
    code: "HV37 / HNV37", sevs: "MRE-000264", years: "1992 – 2025", km: "Under 80,000 km",
    au: "Sold here as the Infiniti Q50 Hybrid, briefly.",
    blurb: "A 3.5 V6 hybrid with 268 kW. Quicker than most V8s of its time and around 6 L/100 km. A Skyline that's cheap to run.",
    img: "v37h", interior: "int-skyline", colours: [
      { n: "Hagane Blue", h: "#3E5675", img: "v37h" }, { n: "Brilliant White Pearl", h: "#F0EFEB" }, { n: "Super Black", h: "#121314" }
    ],
    grades: [
      { n: "350GT Hybrid", tier: "Base", price: 19900, adds: ["3.5 V6 hybrid, 268 kW", "Emergency braking"] },
      { n: "Type P", tier: "Mid", price: 22900, adds: ["Leather", "Bose audio", "Heated seats"] },
      { n: "Type SP", tier: "Top", price: 25900, adds: ["19\" alloys", "Sports styling", "Paddle shifters"] }
    ]
  },
  {
    id: "v37r", make: "Nissan", name: "Skyline 400R", body: "Sedan", seats: 5, fuel: 10.0,
    code: "RV37", sevs: "MRE-000264", years: "1992 – 2025", km: "Under 80,000 km",
    au: "Never sold here.",
    blurb: "Twin-turbo 3.0 V6, 298 kW, red brake callipers. Japan's answer to the M340i, for a lot less.",
    img: "v37r", interior: "int-skyline", colours: [
      { n: "Car Bon Black", h: "#18191C", img: "v37r" }, { n: "Brilliant White Pearl", h: "#F0EFEB" }, { n: "Hagane Blue", h: "#3E5675" }
    ],
    grades: [
      { n: "GT Type SP 3.0T", tier: "Base", price: 39900, adds: ["3.0 twin-turbo V6, 224 kW", "Leather"] },
      { n: "400R", tier: "Top", price: 54900, adds: ["298 kW", "Adaptive dampers", "Red callipers", "19\" alloys"] }
    ]
  },
  {
    id: "er34", make: "Nissan", name: "Skyline R34 25GT", body: "Sedan", seats: 5, fuel: 11.0,
    code: "ER34", sevs: "MRE-000264", years: "1992 – 2025", km: "Under 80,000 km",
    au: "Never sold here.",
    blurb: "The R34 shape without GT-R money. A 2.5 straight six, rear-wheel drive, and the round tail lights.",
    img: "er34", colours: [
      { n: "Sonic Silver", h: "#B9BCC0", img: "er34" }, { n: "Black Pearl", h: "#141516" }, { n: "White", h: "#F0EFEB" }
    ],
    grades: [
      { n: "25GT", tier: "Base", price: 29900, adds: ["2.5 RB25 straight six", "Auto"] },
      { n: "25GT Turbo", tier: "Top", price: 44900, adds: ["Turbo RB25DET, 206 kW", "Manual available"] }
    ]
  },
  {
    id: "r35", make: "Nissan", name: "GT-R (R35)", body: "Coupe", seats: 4, fuel: 12.5,
    code: "R35", sevs: "MRE-000004", years: "2007 – 2009", km: "",
    au: "Sold new here from 2009, at far higher prices.",
    blurb: "The early R35, the car that made supercars nervous. Twin-turbo V6, all-wheel drive, launch control.",
    img: "r35", colours: [
      { n: "Ultimate Metal Silver", h: "#A9ACB0", img: "r35" }, { n: "Super Black", h: "#121314" }, { n: "Vibrant Red", h: "#A0151E" }
    ],
    grades: [
      { n: "GT-R", tier: "Base", price: 79900, adds: ["3.8 twin-turbo V6, 353 kW", "AWD"] },
      { n: "Premium edition", tier: "Mid", price: 82900, adds: ["Leather", "Bose audio"] },
      { n: "Black edition", tier: "Top", price: 86900, adds: ["Rays forged wheels", "Red/black Recaros", "Carbon wing"] }
    ]
  },
  {
    id: "r34gtr", make: "Nissan", name: "Skyline GT-R (R34)", body: "Coupe", seats: 4, fuel: 13.0,
    code: "BNR34", sevs: "25-year rule", years: "1999 – 2001", km: "",
    au: "Never sold here. Cars over 25 years old can be imported without being on the register.",
    blurb: "The one on every bedroom wall. Prices move with the market, so we quote each car as it comes up.",
    img: "r34gtr", colours: [
      { n: "Bayside Blue", h: "#1F4FB8", img: "r34gtr" }, { n: "Athlete Silver", h: "#B3B6B9" }, { n: "White", h: "#F0EFEB" }
    ],
    grades: [
      { n: "GT-R", tier: "Base", price: 229900, adds: ["RB26DETT", "ATTESA AWD", "6-speed manual"] },
      { n: "V-Spec", tier: "Top", price: 289900, adds: ["Active LSD", "Carbon diffuser"] }
    ]
  },
  // ---------- Vans ----------
  {
    id: "alphard30", make: "Toyota", name: "Alphard / Vellfire Hybrid", body: "People mover", seats: 7, fuel: 5.5,
    code: "AYH30", sevs: "MRE-000886", years: "2008 – now", km: "Under 80,000 km",
    au: "Never sold new here.",
    blurb: "The business-class van. Reclining captain seats with ottomans, four-wheel drive hybrid, and room to stand up nearly.",
    img: "alphard30", interior: "int-alphard", colours: [
      { n: "White Pearl Crystal Shine", h: "#F0EFEB", img: "alphard30" }, { n: "Black", h: "#121314" }, { n: "Graphite", h: "#4C4F54" }
    ],
    grades: [
      { n: "Hybrid X", tier: "Base", price: 44900, adds: ["8 seats", "E-Four AWD hybrid", "Power doors"] },
      { n: "Hybrid SR C package", tier: "Mid", price: 59900, adds: ["Captain seats", "Leather", "Sunroof"] },
      { n: "Executive Lounge", tier: "Top", price: 74900, adds: ["Lounge seats with ottomans", "Rear screen", "JBL audio"] }
    ]
  },
  {
    id: "alphard40", make: "Toyota", name: "Alphard Hybrid (40 series)", body: "People mover", seats: 7, fuel: 5.9,
    code: "AAHH40 / AAHH45", sevs: "MRE-000886", years: "2008 – now", km: "Under 80,000 km",
    au: "Never sold new here.",
    blurb: "The new Alphard. Hard to get even in Japan, so expect a wait at auction. Worth it.",
    img: "alphard40", colours: [
      { n: "Black", h: "#121314", img: "alphard40" }, { n: "Platinum White Pearl", h: "#F0EFEB" }, { n: "Precious Leo Blocks", h: "#3A3B3E" }
    ],
    grades: [
      { n: "Hybrid Z", tier: "Base", price: 99900, adds: ["2.5 hybrid AWD", "Executive seats", "14\" display"] },
      { n: "Executive Lounge", tier: "Top", price: 119900, adds: ["Lounge seats", "14\" rear screen", "Rear tablet controls"] }
    ]
  },
  {
    id: "estima", make: "Toyota", name: "Estima Hybrid", body: "People mover", seats: 7, fuel: 6.2,
    code: "AHR20", sevs: "MRE-000012", years: "2001 – 2021", km: "",
    au: "Sold here as the Tarago, petrol only.",
    blurb: "The egg-shaped Tarago, as a four-wheel-drive hybrid. Seven seats, sliding doors, and cheap to buy.",
    img: "estima", colours: [
      { n: "White Pearl Crystal Shine", h: "#F0EFEB", img: "estima" }, { n: "Black", h: "#121314" }, { n: "Silver", h: "#B9BCC0" }
    ],
    grades: [
      { n: "Hybrid X (2010)", tier: "Base", price: 19900, adds: ["7 seats", "E-Four AWD hybrid", "Power slide door"] },
      { n: "Hybrid G (2016)", tier: "Mid", price: 24900, adds: ["Facelift", "Safety Sense C", "Both doors powered"] },
      { n: "Aeras Premium-G (2019)", tier: "Top", price: 29900, adds: ["Leather", "Ottoman seats", "Sports styling"] }
    ]
  },
  {
    id: "elgrand", make: "Nissan", name: "Elgrand", body: "People mover", seats: 7, fuel: 10.0,
    code: "E51 / E52", sevs: "MRE-000237", years: "2002 – 2021", km: "Under 80,000 km",
    au: "Never sold new here.",
    blurb: "Nissan's luxury van. Lower and wider than an Alphard, with a big V6 or an easy 2.5.",
    img: "elgrand", colours: [
      { n: "Imperial Amber", h: "#5A3A26", img: "elgrand" }, { n: "Brilliant White Pearl", h: "#F0EFEB" }, { n: "Diamond Black", h: "#141516" }
    ],
    grades: [
      { n: "250 Highway Star", tier: "Base", price: 24900, adds: ["2.5 four", "7 seats", "Power doors"] },
      { n: "350 Highway Star", tier: "Mid", price: 32900, adds: ["3.5 V6", "Around-view monitor"] },
      { n: "Premium Urban Chrome", tier: "Top", price: 44900, adds: ["Leather", "Lounge second row", "ProPILOT (2020 on)"] }
    ]
  },
  {
    id: "delica", make: "Mitsubishi", name: "Delica D:5", body: "People mover", seats: 7, fuel: 9.8,
    code: "CV5W", sevs: "MRE-000839", years: "1993 – 2025", km: "Under 80,000 km",
    au: "Never sold new here.",
    blurb: "A seven-seat van with real four-wheel drive. The one for camping trips and snow. Photo shows the 2019 facelift; ask us about diesel eligibility.",
    img: "delica", colours: [
      { n: "Warm White / Silver", h: "#ECE8DF", img: "delica" }, { n: "Black", h: "#141516" }, { n: "Bronze", h: "#6B5A45" }
    ],
    grades: [
      { n: "G Power Package", tier: "Base", price: 22900, adds: ["2.4 petrol", "4WD", "Power doors"] },
      { n: "Chamonix", tier: "Top", price: 27900, adds: ["Roof rails", "Chamonix trim", "Rear cooler"] }
    ]
  },
  {
    id: "hiace", make: "Toyota", name: "Hiace (200 series)", body: "Van", seats: 5, fuel: 10.5,
    code: "TRH200", sevs: "MRE-000835", years: "2004 – 2025", km: "Under 80,000 km",
    au: "Sold new here too, but the Japanese Super GL trim never was.",
    blurb: "The van that does everything: tradie, camper conversion, airport shuttle. Japanese Super GLs are the nicest ones built.",
    img: "hiace", colours: [
      { n: "Pearl White", h: "#F0EFEB", img: "hiace" }, { n: "Silver", h: "#B9BCC0" }, { n: "Black", h: "#141516" }
    ],
    grades: [
      { n: "DX", tier: "Base", price: 39900, adds: ["2.0 petrol", "Cargo floor", "Sliding door"] },
      { n: "Super GL", tier: "Mid", price: 49900, adds: ["5 seats", "Power windows", "Wood-look trim"] },
      { n: "Super GL Dark Prime", tier: "Top", price: 56900, adds: ["LED lights", "Leather-look seats", "Smart entry"] }
    ]
  },
  {
    id: "nv350", make: "Nissan", name: "NV350 Caravan", body: "Van", seats: 5, fuel: 9.5,
    code: "E26", sevs: "MRE-000849", years: "2012 – 2025", km: "Under 101,746 km",
    au: "Sold new here as the Urvan, with fewer options.",
    blurb: "The Hiace's rival, often cheaper at auction. Petrol or diesel, long or super-long.",
    img: "nv350", colours: [
      { n: "Brilliant Silver", h: "#B9BCC0", img: "nv350" }, { n: "White", h: "#F0EFEB" }, { n: "Black", h: "#141516" }
    ],
    grades: [
      { n: "DX", tier: "Base", price: 29900, adds: ["2.0 petrol", "Cargo floor"] },
      { n: "Premium GX", tier: "Mid", price: 37900, adds: ["5 seats", "Smart entry", "Around-view monitor"] },
      { n: "Premium GX diesel", tier: "Top", price: 41900, adds: ["2.5 diesel", "4WD option"] }
    ]
  },
  {
    id: "camroad", make: "Toyota", name: "Camroad campervan", body: "Camper", seats: 6, fuel: 11.5,
    code: "A to Z RV Camroad", sevs: "MRE-000827", years: "2009 – 2024", km: "Under 80,000 km",
    au: "Never sold new here.",
    blurb: "A Japanese coachbuilt motorhome on a Toyota truck base. Beds, kitchen and a toilet in a footprint you can drive on a car licence.",
    img: "camroad", colours: [ { n: "White", h: "#F0EFEB", img: "camroad" } ],
    grades: [
      { n: "2009–2014", tier: "Early", price: 54900, adds: ["Sleeps 4–6", "Kitchenette", "Over-cab bed"] },
      { n: "2015–2019", tier: "Mid", price: 69900, adds: ["Solar + sub-battery", "Rear lounge"] },
      { n: "2020–2024", tier: "Late", price: 84900, adds: ["Latest layouts", "Lowest kilometres"] }
    ]
  }
);

// Collections and hybrid flag
(() => {
  const tag = (ids, t) => ids.forEach(id => { const m = window.SN_MODELS.find(x => x.id === id); if (m) (m.tags ||= []).push(t); });
  tag(["century", "ls600h", "ls460", "isf", "rcf", "gsf", "is500", "lc500"], "v8");
  tag(["v36", "v37h", "v37r", "er34", "r35", "r34gtr"], "skyline");
  tag(["sienta", "noah", "freed", "odyssey", "serena", "alphard30", "alphard40", "estima", "elgrand", "delica", "hiace", "nv350", "camroad"], "van");
  const notHybrid = ["ls460", "isf", "rcf", "gsf", "is500", "lc500", "v36", "v37r", "er34", "r35", "r34gtr", "elgrand", "delica", "hiace", "nv350", "camroad"];
  window.SN_MODELS.forEach(m => { m.tags ||= []; m.hybrid = !notHybrid.includes(m.id); if (m.hybrid) m.tags.push("hybrid"); });
  // Older Fielder starts lower
  const f = window.SN_MODELS.find(x => x.id === "fielder"); f.grades[0] = { n: "Hybrid (2014)", tier: "Base", price: 13900, adds: ["Keyless start", "Auto climate"] };
})();
