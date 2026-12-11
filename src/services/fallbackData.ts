/**
 * Icarus Photonics — Safe Local Fallback Data
 * 
 * Auto-fallback store that guarantees zero-downtime operation
 * if the Umbraco 18 Content Delivery API is offline, unreachable,
 * or unpopulated.
 */

import type {
  CategoryItem,
  ProductItem,
  ApplicationItem,
  BlogPostItem,
  HomePageContent
} from '../types/umbraco';

export const FALLBACK_CATEGORIES: CategoryItem[] = [
  {
    "slug": "monocular-nightvision",
    "name": "Monocular Nightvision",
    "shortName": "Monoculars",
    "blurb": "Single-tube night-vision monoculars offering a compact, lightweight footprint.",
    "description": "Compact single-eye night-vision systems designed for versatile handheld, weapon-mounted, or helmet-mounted operation with minimal weight and maximum mobility.",
    "image": "https://images.pexels.com/photos/40218838/pexels-photo-40218838.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Night-vision monocular headset worn in the field"
  },
  {
    "slug": "binocular-nightvision",
    "name": "Binocular Nightvision",
    "shortName": "Binoculars",
    "blurb": "Dual-tube and binocular-style night-vision systems for true depth perception.",
    "description": "Dual-eye night-vision systems designed for hands-free, extended-use observation. Binocular systems provide natural depth perception and are helmet, head-mount, or tripod compatible.",
    "image": "https://images.pexels.com/photos/29656048/pexels-photo-29656048.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Dual-tube night-vision goggles mounted on a tactical helmet"
  },
  {
    "slug": "panoramic-night-vision",
    "name": "Panoramic Night Vision",
    "shortName": "Panoramic",
    "blurb": "Wide-field-of-view panoramic quad-tube systems delivering unmatched situational awareness.",
    "description": "Four-tube panoramic night-vision systems providing an expansive 97° to 100° field of view, eliminating optical tunnel vision for demanding dynamic tactical operations.",
    "image": "https://images.pexels.com/photos/10956534/pexels-photo-10956534.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Panoramic multi-tube night-vision optical housing"
  },
  {
    "slug": "infrared-lasers",
    "name": "Infrared Lasers",
    "shortName": "IR Lasers",
    "blurb": "Precision eye-safe and high-power infrared aiming and pointing lasers.",
    "description": "Tactical infrared aiming lasers and designators invisible to the naked eye but crisp and clear through night-vision optics, built for rapid target acquisition.",
    "image": "https://images.pexels.com/photos/6958461/pexels-photo-6958461.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Precision optical device with tactical rail mount"
  },
  {
    "slug": "infrared-illuminators",
    "name": "Infrared Illuminators",
    "shortName": "IR Illuminators",
    "blurb": "High-power covert 850nm and 940nm focusable flood and spot illuminators.",
    "description": "Auxiliary infrared illuminators that flood zero-light environments with invisible illumination, enabling analog and digital night-vision systems to resolve fine detail in total darkness.",
    "image": "https://images.pexels.com/photos/7859781/pexels-photo-7859781.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Infrared optical beam illuminating dark terrain"
  }
];

export const FALLBACK_PRODUCTS: ProductItem[] = [
  {
    "slug": "icarus-dual-tube-nvg",
    "name": "Icarus Dual-Tube NVG",
    "category": "binocular-nightvision",
    "categoryName": "Binocular Nightvision",
    "tagline": "Dual-tube binocular night-vision goggles for hands-free operation.",
    "summary": "A binocular-style dual-tube night-vision goggle system intended for extended hands-free observation.",
    "overview": "The Icarus Dual-Tube NVG is a binocular night-vision system built around two independent image intensifier tubes, providing true stereoscopic depth perception. It is designed for head or helmet mounting and sustained hands-free use during low-light observation tasks.",
    "image": "https://images.pexels.com/photos/29656048/pexels-photo-29656048.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Dual-tube night-vision goggles mounted on a tactical helmet",
    "gallery": [
      "https://images.pexels.com/photos/29656048/pexels-photo-29656048.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/27820209/pexels-photo-27820209.png?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/816622/pexels-photo-816622.jpeg?auto=compress&cs=tinysrgb&w=1600"
    ],
    "features": [
      "Dual independent image intensifier tubes",
      "Binocular configuration for natural depth perception",
      "Helmet-mount compatible with breakaway interfaces",
      "Independent pod shut-off when stowed",
      "Built-in infrared illuminator for close-range tasks",
      "Rugged, weather-sealed housing"
    ],
    "benefits": [
      "Natural depth perception reduces disorientation during movement",
      "Independent pods allow single-eye operation when needed",
      "Balanced weight distribution when mounted on a helmet",
      "Long battery runtime from standard cell types"
    ],
    "applications": [
      "Hands-free perimeter observation",
      "Low-light terrain navigation",
      "Facility security patrols",
      "Extended night-time surveillance"
    ],
    "specs": [
      {
        "label": "Optical Configuration",
        "value": "Binocular, dual independent tubes"
      },
      {
        "label": "Magnification",
        "value": "1x (unity)"
      },
      {
        "label": "Field of View",
        "value": "40° standard"
      },
      {
        "label": "Weight",
        "value": "Approx. 580 g (without mount)"
      },
      {
        "label": "Power Source",
        "value": "1x AA or CR123A (model dependent)"
      },
      {
        "label": "Battery Life",
        "value": "Approx. 20–30 hours continuous"
      },
      {
        "label": "Mount Compatibility",
        "value": "Standard dovetail helmet interface"
      },
      {
        "label": "Environmental Rating",
        "value": "Weather-resistant / submersible"
      }
    ],
    "accessories": [
      "Hard-shell transport case",
      "Sacrificial lens covers",
      "Demist shields",
      "Operator manual and cleaning kit"
    ],
    "isPopular": true
  },
  {
    "slug": "icarus-compact-monocular",
    "name": "Icarus Compact Monocular",
    "category": "monocular-nightvision",
    "categoryName": "Monocular Nightvision",
    "tagline": "Lightweight single-tube night-vision monocular.",
    "summary": "A versatile single-tube night-vision monocular designed for handheld, head-mounted, or weapon-mounted use.",
    "overview": "The Icarus Compact Monocular is a lightweight, multi-purpose night-vision device built around a single image intensifier tube. Designed for portability and ease of deployment, it can be quickly transitioned between handheld observation, helmet-mounted hands-free use, or weapon-mounted configurations.",
    "image": "https://images.pexels.com/photos/40218838/pexels-photo-40218838.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Night-vision monocular headset worn in the field",
    "gallery": [
      "https://images.pexels.com/photos/40218838/pexels-photo-40218838.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/10571105/pexels-photo-10571105.jpeg?auto=compress&cs=tinysrgb&w=1600"
    ],
    "features": [
      "Single image intensifier tube configuration",
      "Compact, lightweight housing",
      "Handheld, head-mount, or weapon-mount capable",
      "Built-in short-range infrared illuminator",
      "Submersible and weather-resistant design",
      "Uses standard commercial battery types"
    ],
    "benefits": [
      "Minimal weight burden during extended carry",
      "Flexible deployment across multiple operational roles",
      "Low power consumption for long operational sessions",
      "Straightforward field maintenance and battery replacement"
    ],
    "applications": [
      "Routine nighttime patrols",
      "Property and fence-line checks",
      "Backup night-vision capability",
      "General low-light observation"
    ],
    "specs": [
      {
        "label": "Optical Configuration",
        "value": "Monocular, single tube"
      },
      {
        "label": "Magnification",
        "value": "1x (unity)"
      },
      {
        "label": "Field of View",
        "value": "40° standard"
      },
      {
        "label": "Weight",
        "value": "Approx. 320 g (without mount)"
      },
      {
        "label": "Power Source",
        "value": "1x AA or CR123A (model dependent)"
      },
      {
        "label": "Battery Life",
        "value": "40+ hours typical"
      },
      {
        "label": "Mount Compatibility",
        "value": "J-arm, dovetail, or bayonet interfaces"
      },
      {
        "label": "Weather Resistance",
        "value": "Weather-resistant / submersible"
      }
    ],
    "accessories": [
      "J-arm adapter",
      "Protective eyecup and lens cap",
      "Carry pouch with belt loop",
      "Lanyard"
    ]
  },
  {
    "slug": "icarus-observation-binocular",
    "name": "Icarus Observation Binocular",
    "category": "binocular-nightvision",
    "categoryName": "Binocular Nightvision",
    "tagline": "Dedicated night-vision binoculars for stationary observation.",
    "summary": "A self-contained binocular-style night-vision optic designed for comfortable two-eye viewing during fixed-position observation.",
    "overview": "The Icarus Observation Binocular provides comfortable, two-eye night-vision viewing in a self-contained handheld format. Unlike goggles designed primarily for helmet mounting, these binoculars are optimized for stationary and handheld observation from fixed positions, vehicles, or observation posts.",
    "image": "https://images.pexels.com/photos/10956534/pexels-photo-10956534.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Close-up of modern binocular optics with reflective lenses",
    "gallery": [
      "https://images.pexels.com/photos/10956534/pexels-photo-10956534.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/63901/pexels-photo-63901.jpeg?auto=compress&cs=tinysrgb&w=1600"
    ],
    "features": [
      "Dual-ocular optical train with central focus",
      "Integrated infrared illuminator for zero-ambient light",
      "Tripod-mountable chassis for stable fixed viewing",
      "Rubber-armoured exterior for grip and protection",
      "Wide field of view suitable for scanning terrain",
      "Dioptre adjustment on both oculars"
    ],
    "benefits": [
      "Reduced eye fatigue compared to single-eye monoculars",
      "Stable viewing platform when paired with a tripod",
      "Intuitive central focus mechanism",
      "Comfortable for extended observation sessions"
    ],
    "applications": [
      "Fixed-post security observation",
      "Wildlife observation from blinds or hides",
      "Vehicle-based boundary patrols",
      "Marine and water-boundary monitoring"
    ],
    "specs": [
      {
        "label": "Optical Configuration",
        "value": "Dual ocular, binocular viewing"
      },
      {
        "label": "Magnification",
        "value": "3x or 5x (model dependent)"
      },
      {
        "label": "Focus System",
        "value": "Central focus wheel with dual dioptre"
      },
      {
        "label": "Weight",
        "value": "Approx. 850 g"
      },
      {
        "label": "Power Source",
        "value": "2x AA or 1x CR123A"
      },
      {
        "label": "Battery Life",
        "value": "Approx. 25–35 hours"
      },
      {
        "label": "Tripod Mount",
        "value": "Standard 1/4\"-20 thread"
      },
      {
        "label": "Housing",
        "value": "Rubber-armoured composite"
      }
    ],
    "accessories": [
      "Padded neck strap",
      "Soft carry case with shoulder strap",
      "Lens cleaning cloth",
      "Protective objective caps"
    ]
  },
  {
    "slug": "icarus-panoramic-nvg",
    "name": "Icarus Panoramic Quad NVG",
    "category": "panoramic-night-vision",
    "categoryName": "Panoramic Night Vision",
    "tagline": "Panoramic four-tube night-vision system offering an expansive 97° field of view.",
    "summary": "A panoramic night-vision system with four independent intensifier tubes delivering unprecedented wide-angle spatial awareness.",
    "overview": "The Icarus Panoramic Quad NVG utilizes four image intensifier tubes in an overlapping panoramic optical array. Providing an ultra-wide 97-degree field of view compared to standard 40-degree systems, it significantly enhances operator situational awareness, eliminates tunnel vision, and accelerates threat detection during nighttime movement.",
    "image": "https://images.pexels.com/photos/29656048/pexels-photo-29656048.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Four-tube panoramic night-vision goggle system",
    "gallery": [
      "https://images.pexels.com/photos/29656048/pexels-photo-29656048.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/27820209/pexels-photo-27820209.png?auto=compress&cs=tinysrgb&w=1600"
    ],
    "features": [
      "Four-tube panoramic optical layout",
      "97-degree expanded field of view",
      "Individual monocular adjustment and interpupillary distance control",
      "External cold-weather battery pack with auxiliary port",
      "Ruggedized polymer and aerospace aluminium chassis",
      "Compatible with standard dovetail helmet mounts"
    ],
    "benefits": [
      "Eliminates standard 40-degree tunnel vision in dynamic environments",
      "Drastically reduces head-sweep movement for surveillance and navigation",
      "Preserves natural depth perception across the visual periphery",
      "Engineered for prolonged wear with counterweighted power packs"
    ],
    "applications": [
      "High-threat perimeter protection",
      "Fast-moving tactical patrols and driving",
      "Anti-poaching rapid response units",
      "Specialized security details"
    ],
    "specs": [
      {
        "label": "Configuration",
        "value": "Panoramic Quad-Tube (4x tubes)"
      },
      {
        "label": "Field of View (FOV)",
        "value": "97° horizontal x 40° vertical"
      },
      {
        "label": "Magnification",
        "value": "1x unity"
      },
      {
        "label": "Tube Format",
        "value": "18mm Gen 2+ / Gen 3 intensifier tubes"
      },
      {
        "label": "Weight",
        "value": "780 g (without battery pack)"
      },
      {
        "label": "Battery Type",
        "value": "Remote battery pack (4x CR123A or AA)"
      },
      {
        "label": "Run Time",
        "value": "Approx. 30 hours continuous"
      },
      {
        "label": "Submersion Rating",
        "value": "IP67 weatherproof"
      },
      {
        "label": "Mounting Interface",
        "value": "Standard Wilcox-style dovetail"
      }
    ],
    "accessories": [
      "Remote counterweight battery pack with power cable",
      "Protective hard storage case with custom foam insert",
      "Sacrificial lenses and daytime training pinhole covers",
      "Lens cleaning kit"
    ],
    "isNew": true
  },
  {
    "slug": "icarus-precision-ir-laser",
    "name": "Icarus Precision IR Aiming Laser",
    "category": "infrared-lasers",
    "categoryName": "Infrared Lasers",
    "tagline": "Ruggedized rail-mounted infrared aiming laser with co-aligned visible pointer.",
    "summary": "A compact weapon- and rail-mounted infrared laser for rapid target identification and passive aiming through night-vision optics.",
    "overview": "The Icarus Precision IR Aiming Laser provides a crisp, collimated infrared laser point visible exclusively through night-vision equipment. Featuring precision 0.5 MOA windage and elevation adjustments and high-shock recoil resistance, it delivers immediate aiming confirmation without compromising operator position.",
    "image": "https://images.pexels.com/photos/6958461/pexels-photo-6958461.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Precision rail-mounted infrared laser device",
    "gallery": [
      "https://images.pexels.com/photos/6958461/pexels-photo-6958461.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/40218838/pexels-photo-40218838.jpeg?auto=compress&cs=tinysrgb&w=1600"
    ],
    "features": [
      "High-efficiency 850nm infrared laser diode",
      "Integrated co-aligned visible green zeroing laser",
      "Precision 0.5 MOA tactile windage and elevation click adjustments",
      "Remote pressure switch and momentary/constant toggle selector",
      "Recoil-proof CNC machined 7075-T6 hardcoat anodised housing",
      "MIL-STD-1913 Picatinny and M-LOK mounting compatibility"
    ],
    "benefits": [
      "Enables rapid aiming without breaking cheek weld or night-vision focus",
      "Invisible to naked eye detection for discreet operations",
      "Co-aligned lasers permit simple daytime zeroing with visible beam",
      "Maintains zero through extreme recoil and temperature shifts"
    ],
    "applications": [
      "Passive night-vision aiming and targeting",
      "Tactical perimeter defence",
      "Wildlife protection and nighttime varmint control",
      "Security patrol team signalling and pointing"
    ],
    "specs": [
      {
        "label": "IR Wavelength",
        "value": "850 nm (infrared)"
      },
      {
        "label": "IR Beam Divergence",
        "value": "0.5 mrad (tight collimated point)"
      },
      {
        "label": "Zeroing Precision",
        "value": "0.5 MOA per click"
      },
      {
        "label": "Output Modes",
        "value": "Low (Eye-safe Class 1) / High power"
      },
      {
        "label": "Housing Material",
        "value": "7075-T6 Hardcoat Anodized Aluminium"
      },
      {
        "label": "Power Source",
        "value": "1x CR123A 3V Lithium cell"
      },
      {
        "label": "Battery Life",
        "value": "Up to 15 hours continuous"
      },
      {
        "label": "Environmental Rating",
        "value": "IP68 water and dust submersible"
      },
      {
        "label": "Weight",
        "value": "210 g with battery"
      }
    ],
    "accessories": [
      "Remote crane-style pressure switch",
      "Quick-detach Picatinny rail clamp",
      "Waterproof adjustment tool",
      "Lens protective cap"
    ]
  },
  {
    "slug": "icarus-focusable-ir-illuminator",
    "name": "Icarus Focusable IR Illuminator",
    "category": "infrared-illuminators",
    "categoryName": "Infrared Illuminators",
    "tagline": "High-output focusable infrared illuminator for long-range observation.",
    "summary": "A high-performance infrared flood and spotlight illuminator designed to dramatically enhance night-vision clarity in zero-ambient conditions.",
    "overview": "The Icarus Focusable IR Illuminator projects intense, uniform infrared illumination that transforms zero-light shadowed areas, dense bush, and windowless structures into bright, high-contrast scenes on any night-vision device. Featuring an adjustable beam angle from 2° spot to 35° flood and dual 850nm / 940nm covert emitter options, it provides flexible illumination without visible red glow.",
    "image": "https://images.pexels.com/photos/7859781/pexels-photo-7859781.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Long-range infrared illuminator in use",
    "gallery": [
      "https://images.pexels.com/photos/7859781/pexels-photo-7859781.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/7859790/pexels-photo-7859790.jpeg?auto=compress&cs=tinysrgb&w=1600"
    ],
    "features": [
      "Adjustable zoom collar from tight 2° beam to 35° wide area flood",
      "Selectable 850nm (extended range) or 940nm (completely covert) LED/VCSEL",
      "Stepless rotary brightness dimming control (5% - 100%)",
      "Weapon, tripod, and handheld ergonomic mounting interfaces",
      "Thermal regulation protection prevents LED overheating",
      "Mil-spec anti-reflective coated optical glass lens"
    ],
    "benefits": [
      "Dramatically improves tube SNR and clarity in pitch-black environments",
      "No visible red glow signature in 940nm covert mode",
      "Versatile transition between wide search flood and 500m+ spot identification",
      "Durable all-weather construction resistant to rain, dust, and heavy shock"
    ],
    "applications": [
      "Long-range rural perimeter surveillance",
      "Zero-ambient dark building clearing and search operations",
      "Wildlife monitoring and night photography assistance",
      "Enhancing digital and analog night-vision sensor range"
    ],
    "specs": [
      {
        "label": "Wavelength",
        "value": "Dual-switchable 850 nm / 940 nm"
      },
      {
        "label": "Effective Range",
        "value": "Up to 600 m (850nm) / 300 m (940nm)"
      },
      {
        "label": "Beam Angle",
        "value": "2° tight spot to 35° wide flood"
      },
      {
        "label": "Intensity Control",
        "value": "Stepless rotary dimmer 5%–100%"
      },
      {
        "label": "Power Source",
        "value": "1x 18650 Li-ion rechargeable or 2x CR123A"
      },
      {
        "label": "Battery Life",
        "value": "3.5 hours on maximum output"
      },
      {
        "label": "Housing",
        "value": "Aviation-grade aluminium with Type III anodizing"
      },
      {
        "label": "Water Resistance",
        "value": "IP67 weatherproof"
      },
      {
        "label": "Weight",
        "value": "185 g (without battery)"
      }
    ],
    "accessories": [
      "Rechargeable 18650 battery and USB charger",
      "1-inch Picatinny weapon mount bracket",
      "Remote pressure switch",
      "Lanyard and protective carry pouch"
    ]
  },
  {
    "slug": "icarus-long-range-ir-searchlight",
    "name": "Icarus Heavy-Duty IR Searchlight",
    "category": "infrared-illuminators",
    "categoryName": "Infrared Illuminators",
    "tagline": "Vehicle and tripod-mountable ultra-long-range infrared searchlight.",
    "summary": "An extreme-range infrared illuminator engineered for long-distance perimeter protection, border surveillance, and maritime observation.",
    "overview": "The Icarus Heavy-Duty IR Searchlight delivers massive infrared projection reaching beyond 1,200 metres. Built for fixed perimeter towers, patrol vehicles, and marine vessels, it provides continuous, intense illumination that turns distant targets clearly visible through night-vision equipment in total darkness.",
    "image": "https://images.pexels.com/photos/10571105/pexels-photo-10571105.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "imageAlt": "Heavy-duty infrared searchlight assembly",
    "gallery": [
      "https://images.pexels.com/photos/10571105/pexels-photo-10571105.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/63901/pexels-photo-63901.jpeg?auto=compress&cs=tinysrgb&w=1600"
    ],
    "features": [
      "High-power multi-die 850nm infrared array",
      "Effective beam throw exceeding 1,200 metres",
      "Integrated active cooling fins and thermal overload circuit",
      "Variable 12V/24V DC vehicle or base-station power input",
      "Standard 1/4-20 tripod and heavy-duty vehicle pintle mount",
      "Weatherproof IP68 sealed aluminium chassis"
    ],
    "benefits": [
      "Reaches distances far beyond standard weapon or helmet illuminators",
      "Enables positive long-range identification without revealing patrol position",
      "Continuous duty cycle without performance drop-off",
      "Withstands extreme vibration and African weather conditions"
    ],
    "applications": [
      "Farm and game reserve perimeter security",
      "Border patrol and anti-smuggling operations",
      "Vehicle-mounted night patrols",
      "Fixed guard tower surveillance"
    ],
    "specs": [
      {
        "label": "Wavelength",
        "value": "850 nm high-intensity IR"
      },
      {
        "label": "Beam Throw",
        "value": "1,200+ metres"
      },
      {
        "label": "Power Input",
        "value": "12V - 24V DC external"
      },
      {
        "label": "Cooling",
        "value": "Passive heatsink + thermal regulation"
      },
      {
        "label": "Housing",
        "value": "Marine-grade hard anodised aluminium"
      },
      {
        "label": "Environmental",
        "value": "IP68 water submersible"
      },
      {
        "label": "Weight",
        "value": "650 g"
      }
    ],
    "accessories": [
      "Vehicle 12V power adapter cable",
      "Heavy-duty adjustable ball head mount",
      "Remote on/off toggle switch",
      "Weatherproof protective lens cover"
    ]
  }
];

export const FALLBACK_APPLICATIONS: ApplicationItem[] = [
  {
    "num": "01",
    "tag": "Passive observation",
    "title": "Wildlife observation",
    "body": "Observe nocturnal animal behaviour without disturbing the scene with visible light. Passive systems amplify natural starlight without emitting an active infrared signature that would alert wildlife.",
    "gear": "Binoculars & Monoculars",
    "category": "binocular-nightvision"
  },
  {
    "num": "02",
    "tag": "Perimeter defence",
    "title": "Security & observation",
    "body": "Monitor fence lines, gates, and property boundaries in total darkness. Image intensifiers provide positive identification, while infrared lasers allow precise pointing and threat handover.",
    "gear": "NVGs + Infrared Lasers",
    "category": "infrared-lasers"
  },
  {
    "num": "03",
    "tag": "Wide-area sweeps",
    "title": "Search & survey",
    "body": "Locate heat signatures, lost stock, or subjects across dense vegetation and tree canopy where ambient starlight is blocked. Focusable IR illuminators cut through zero-ambient voids at distance.",
    "gear": "Infrared Illuminators",
    "category": "infrared-illuminators"
  },
  {
    "num": "04",
    "tag": "Agile traversal",
    "title": "Outdoor & field use",
    "body": "Navigate rough African terrain during early-morning or late-evening patrols. Lightweight optical systems deliver natural depth perception with minimal neck fatigue during sustained movement.",
    "gear": "Compact Monoculars",
    "category": "monocular-nightvision"
  }
];

export const FALLBACK_BLOG_POSTS: BlogPostItem[] = [
  {
    "slug": "understanding-fom-and-generation-in-night-vision",
    "title": "Understanding Figure of Merit (FOM) and Tube Generations in South Africa",
    "category": "Guide",
    "readTime": "5 min read",
    "date": "18 Oct 2026",
    "image": "https://images.pexels.com/photos/29656048/pexels-photo-29656048.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "summary": "A practical breakdown of Figure of Merit (FOM), signal-to-noise ratio (SNR), and resolution (lp/mm) — and what they actually mean in dark South African terrain.",
    "content": "When evaluating night-vision devices, buyers are often bombarded with acronyms: Gen 2+, Gen 3, FOM, SNR, and resolution in line pairs per millimetre (lp/mm). In practical field use across rural South Africa, understanding what these metrics represent prevents overpaying for specs that do not translate into real-world operational gain.\n\nFigure of Merit (FOM) is calculated simply by multiplying resolution (lp/mm) by signal-to-noise ratio (SNR). While high FOM numbers (e.g. 1800+ or 2200+) look impressive on paper, SNR is by far the most critical factor under zero-ambient or heavy tree canopy conditions. Without adequate SNR, high resolution merely sharpens the scintillation ('snow') you see through the ocular.\n\nFor private security, wildlife protection, and property management in southern Africa, a high-performing Gen 2+ or clean Photonis Echo tube with clean optical glass will frequently match or exceed the operational utility of older Gen 3 surplus units."
  },
  {
    "slug": "thermal-imaging-vs-image-intensification",
    "title": "Thermal Imaging vs Image Intensification: Detection vs Identification",
    "category": "Technology",
    "readTime": "6 min read",
    "date": "04 Oct 2026",
    "image": "https://images.pexels.com/photos/10956534/pexels-photo-10956534.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "summary": "Why thermal is unmatched for finding heat signatures at range, while analog night vision remains critical for navigation, identification, and depth perception.",
    "content": "One of the most frequent questions we receive from clients is whether they should invest in thermal spotters or night-vision goggles. The short answer: they perform entirely complementary functions.\n\nThermal sensors detect minute differences in emitted infrared heat energy (typically in the 8-14um wavelength range). This means thermal can spot a poacher, predator, or lost stock animal through thick bush, complete darkness, and smoke at hundreds of metres — situations where even top-tier night vision would fail because no ambient light exists to amplify.\n\nHowever, thermal does not allow you to see through glass, read signs, identify facial features, or safely navigate uneven terrain at speed due to lack of natural depth perception. For walking, driving, or positive threat identification, analog image intensifiers remain indispensable."
  },
  {
    "slug": "maintaining-night-vision-in-dusty-african-environments",
    "title": "Field Care & Maintenance: Protecting Sensitive Optics from Dust and Moisture",
    "category": "Field Guide",
    "readTime": "4 min read",
    "date": "22 Sep 2026",
    "image": "https://images.pexels.com/photos/7859781/pexels-photo-7859781.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "summary": "Essential protocols for sacrificial lenses, purge gas integrity, battery compartment care, and preventing light-induced tube burn.",
    "content": "Low-light optical systems are precision electro-optical instruments. In harsh African environments — characterized by fine dust, sudden temperature shifts between day and night, and summer rainstorms — proper preventative care drastically extends device life.\n\n1. Always fit sacrificial polycarbonate lenses: A sacrificial window takes scratches and dust impacts, sparing your multi-coated objective lens.\n\n2. Respect auto-gating and day caps: Never power up an intensified tube in daylight without pinhole caps in place. Even gated tubes experience accelerated cathode depletion when exposed to intense point light sources.\n\n3. Lithium vs Alkaline cells: Never store devices with alkaline batteries installed. Standard alkaline cells will leak corrosive electrolyte onto battery housing contacts during storage. Always use premium lithium AA or CR123A batteries."
  },
  {
    "slug": "digital-night-vision-capabilities-and-limits",
    "title": "The Reality of Digital Night Vision: Strengths, Sensor Latency, and IR Illuminators",
    "category": "Analysis",
    "readTime": "5 min read",
    "date": "11 Sep 2026",
    "image": "https://images.pexels.com/photos/6090789/pexels-photo-6090789.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "summary": "An objective assessment of CMOS sensor night vision, onboard recording benefits, and why active IR emission must be managed carefully.",
    "content": "Digital night vision technology has advanced dramatically with modern ultra-sensitive CMOS and CMOS-hybrid sensors. Devices in this category offer compelling benefits: integrated digital recording, heads-up display telemetry, no risk of permanent tube burn from bright lights, and approachable price points.\n\nHowever, operators must understand the trade-offs: digital systems require active infrared (IR) illumination in total darkness, which acts as a bright beacon to anyone else equipped with night vision. Additionally, sensor refresh rates introduce micro-latency that can disorient users attempting dynamic foot movement or vehicle operation."
  }
];

export const FALLBACK_HOMEPAGE: HomePageContent = {
  heroTagline: "South African Optical & Electro-Optics Supplier",
  heroHeadline: "See beyond the visible.",
  heroSubtext: "Icarus Photonics supplies night-vision and optical technology in South Africa — from goggles and monoculars to thermal imaging and supporting hardware. Equipment selected for genuine low-light performance and real-world use.",
  heroScopePrompt: "MOVE ACROSS THE SCOPE TO SCAN",
  section01Title: "Specialised electro-optics expertise",
  section01Body: "Night-vision and tactical optics are our sole area of focus, not a secondary catalogue entry. We assist clients in evaluating tube FOM, SNR, and optical coatings to select the exact system required for their operational environment.",
  section02Title: "Considered, field-tested curation",
  section02Body: "We reject the bloated, unverified catalogues common in commercial distribution. Every system we carry is vetted for mechanical durability, recoil resistance, and genuine optical performance in harsh African terrain.",
  section03Title: "Dedicated technical & after-sales support",
  section03Body: "Electro-optics are precision instruments that require expert care. We provide technical guidance, nitrogen purge integrity checks, and maintenance support for equipment supplied to our clients.",
  section04Title: "In-country South African supply",
  section04Body: "All equipment is supplied and supported directly from within South Africa, eliminating foreign exchange volatility, customs delays, and international warranty friction for local security and conservation operators.",
  contactHeading: "The right optics start with the right conversation.",
  contactSubtext: "Whether you need advice on night-vision specifications, tube selection, or equipment availability in South Africa, get in touch with our technical team.",
  telemetryDefaults: {
    fom: 1800,
    snr: 28.5,
    resolution: 64,
    gain: 85,
    batteryPercent: 94,
    reticle: "MIL-DOT V2",
    phosphorDefault: "nvg",
    latitude: "25°44'42"S",
    longitude: "28°11'25"E",
    heading: "042° NE"
  }
};
