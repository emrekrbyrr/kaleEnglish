// Static data for KaleLift website
// No database needed - all content managed here

export const companyInfo = {
  name: "KaleLift",
  tagline: "Suspended access solutions for Africa & Europe",
  description: "KaleLift is the export brand of Kale Platform, an Istanbul manufacturer of electric suspended platforms and mast climbing work platforms for sale and rental across Africa and Europe.",
  email: "sales@kaleplatform.com",
  phone: "+90 539 573 4636",
  whatsapp: "902122125973",
  address: "Büyükçekmece, Istanbul, Turkey",
  streetAddress: "Güzelce Mah. Bizim Evler Sitesi 374/E",
  warehouseAddress: "Johannesburg, Gauteng, 2001, South Africa",
  established: "2003"
};

export const stats = [
  { label: "Years in access systems", value: "20+" },
  { label: "Projects delivered", value: "500+" },
  { label: "Client teams supported", value: "100+" },
  { label: "Markets served", value: "10+" }
];

export const products = [
  {
    id: 1,
    name: "Electric Suspended Platform",
    slug: "suspended-scaffold",
    href: "/products/electric-suspended-platform",
    alt: "Electric suspended platform with two hoists, also called a building cradle or swing stage",
    description: "Rope-suspended working platform for high-rise facades, also known as a building cradle, gondola or swing stage. Modular decks from 2 to 10 m carry 500 to 1000 kg depending on deck length and hoist.",
    features: [
      "Built to EN 1808, CE marked and TSE certified",
      "Modular deck lengths from 2 to 10 m",
      "500 to 1000 kg depending on length and hoist",
      "Blockstop safety brake on a secondary rope",
      "Double-deck, corner, bosun chair and 4-hoist versions"
    ],
    applications: ["Painting and render", "External insulation", "Glazing and panels", "Facade cleaning"]
  },
  {
    id: 2,
    name: "Mast Climbing Work Platform",
    slug: "facade-platform",
    href: "/products/mast-climbing-work-platform",
    alt: "Single and twin mast climbing work platforms with rack and pinion drive",
    description: "Rack-and-pinion facade platform that climbs a mast anchored to the building. It carries its load to the ground, so it handles heavy cladding and several crews at once.",
    features: [
      "Load capacity up to 3,000 kg",
      "Working height up to 150 m",
      "Platform width of 30 m, up to 40 m in special layouts",
      "Single or twin mast",
      "Modular for transport in containers and trucks"
    ],
    applications: ["Precast and GRC panels", "Stone and ceramic cladding", "Curtain walling", "Brickwork"]
  },
  {
    id: 3,
    name: "Monorail System",
    slug: "monorail",
    href: "/products/suspension-rigs-davits-monorails",
    alt: "Motorised monorail trolley for moving a suspended platform along a facade",
    description: "Aluminium or steel roof track that lets a suspended platform travel sideways along the facade, so crews spend less time re-rigging between drops.",
    features: [
      "Aluminium or steel track",
      "Platform moves sideways without re-rigging",
      "Compact track along the roof edge or slab",
      "Custom rail lengths"
    ],
    applications: ["Long facades", "Repetitive drops", "Facade maintenance", "Industrial buildings"]
  },
  {
    id: 4,
    name: "Davit System (Matafora)",
    slug: "matafora",
    href: "/products/suspension-rigs-davits-monorails",
    alt: "Roof davit arm for suspending a facade access platform",
    description: "Davit arms that suspend a platform from fixed roof bases. Suited to offices, hospitals and residences that need repeat facade access without altering the architecture.",
    features: [
      "Davit arms on fixed roof bases",
      "Designed around the building",
      "Fast to mount and remove",
      "Suited to repeat maintenance"
    ],
    applications: ["Office towers", "Hospitals", "Residential towers", "Window cleaning"]
  },
  {
    id: 5,
    name: "Boom & Scissor Lifts (Manlift)",
    slug: "manlift",
    alt: "Self-propelled boom lift inside an industrial building",
    description: "Battery and diesel manlifts for access up to 20 m, for maintenance and installation work where a facade platform would be more than the job needs.",
    features: [
      "Access up to 20 m",
      "Battery and diesel models",
      "Indoor and outdoor use",
      "Quick to position"
    ],
    applications: ["Interior maintenance", "Lighting installation", "Inspection work", "Rapid access tasks"]
  },
  {
    id: 6,
    name: "Hoists, Suspension Rigs & Spare Parts",
    slug: "accessories",
    href: "/products/hoists-spare-parts",
    alt: "Counterweight roof beams, parapet clamp, steel wire rope and hoists for suspended platforms",
    description: "Climbing hoists, blockstop brakes, steel wire ropes, control panels, counterweight beams and parapet clamps for suspended platforms.",
    features: [
      "Climbing hoists and blockstop brakes",
      "Steel wire ropes and control panels",
      "Mobile counterweight roof beams",
      "Parapet clamps",
      "Custom brackets for difficult roofs"
    ],
    applications: ["Replacement parts", "Roof rigging", "System upgrades", "Maintenance"]
  },
  {
    id: 7,
    name: "Turning Platform (Turning Climber)",
    slug: "turning-platform",
    href: "/products/turning-climber-platform",
    alt: "Turning Climber platform rotated at a balcony on a curved high-rise facade",
    description: "Designed by our in-house engineering team, this patented platform removes the limits of traditional suspended scaffold systems. It rotates up to 90 degrees around its own axis, letting crews change facade lines instantly without dismantling the platform. During turning, the platform forms a plus-shaped layout to reach inner corners and recessed architectural details.",
    features: [
      "Patented 90-degree turning system",
      "Switch facade lines without disassembly",
      "Plus-shaped positioning for inner corners",
      "Built for recessed and complex facades",
      "Engineered and tested in-house"
    ],
    applications: ["Complex facade access", "Inner corners", "Recessed elevations", "Modern architectural projects"]
  }
];

export const services = [
  {
    title: "Certified Export Packages",
    description: "Every shipment includes CE/TSE compliance checks and export-ready documentation for Africa and Europe projects.",
    icon: "award"
  },
  {
    title: "Experienced Field Teams",
    description: "On-site crews and remote engineers support planning, installation, and safe handover.",
    icon: "users"
  },
  {
    title: "Cost-Focused Rentals",
    description: "Rental programs that reduce upfront costs while keeping the right equipment on site.",
    icon: "trending-down"
  },
  {
    title: "Quality Control",
    description: "Consistent manufacturing and inspection routines keep systems stable and reliable.",
    icon: "shield-check"
  },
  {
    title: "Rapid Response",
    description: "Fast turnaround on quotes, parts, and technical questions across time zones.",
    icon: "clock"
  },
  {
    title: "Warranty & Spares",
    description: "Genuine parts and warranty coverage protect uptime and safety on site.",
    icon: "check-circle"
  },
  {
    title: "Safety Oversight",
    description: "Safety-first procedures and compliant training for crews and supervisors.",
    icon: "hard-hat"
  },
  {
    title: "Engineering Desk",
    description: "Custom drawings and load planning from in-house engineers and technical staff.",
    icon: "wrench"
  },
  {
    title: "Flexible Payments",
    description: "Payment options and staged schedules tailored to export project timelines.",
    icon: "credit-card"
  }
];

export const clients = [
  "Artaş Construction",
  "Limak",
  "Tüpraş",
  "Istanbul Metro",
  "Turkish Technic",
  "Özyurtlar GYO",
  "Jotun",
  "Kardemir",
  "Alarko Holding",
  "Polisan Holding",
  "Gül Construction",
  "Teknik Yapı",
  "Kuzu Group",
  "Rönesans Construction",
  "Astaş",
  "İhlas Yapı",
  "Soyak",
  "Torkam Holding",
  "Taş Yapı",
  "Siltaş Yapı"
];

export const testimonials = [
  {
    name: "David Klein",
    company: "Munich, Germany",
    text: "We rented KaleLift suspended platforms for a facade restoration in Munich. The modular decks felt solid, safety locks worked flawlessly, and delivery from Turkey was on schedule.",
    rating: 5
  },
  {
    name: "Maria Fernandes",
    company: "Accra, Ghana",
    text: "KaleLift's rental package fit our high-rise maintenance schedule in Accra. Setup guidance was clear, and their support line answered quickly across time zones.",
    rating: 5
  },
  {
    name: "Samuel Adeyemi",
    company: "Lagos, Nigeria",
    text: "Importing KaleLift systems was straightforward. Training was practical, and the equipment handled daily use without downtime for our Lagos teams.",
    rating: 5
  },
  {
    name: "Elena Rossi",
    company: "Milan, Italy",
    text: "For a redevelopment project in Milan, KaleLift provided a custom platform layout and on-site checks. Build quality and documentation matched EU expectations.",
    rating: 5
  }
];

export const rentalInfo = {
  title: "Swing Stage & Suspended Platform Rental",
  description: "Swing Stage rental and suspended platform systems for high-rise construction and facade maintenance across Africa and Europe. We offer ZLP800 and ZLP630 series packages with CE & TSE certified SWP compliance, installation, inspections, and on-call support.",
  benefits: [
    "Lower upfront costs versus purchase",
    "Latest platform revisions and safety locks",
    "Short or long-term rental windows",
    "Site survey and install planning",
    "Routine inspections included",
    "24/7 technical hotline",
    "Insurance options on request",
    "Operator training support"
  ],
  process: [
    {
      step: 1,
      title: "Project Review",
      description: "Share site details and scope so we can recommend the right platform configuration."
    },
    {
      step: 2,
      title: "Quote & Logistics",
      description: "We prepare pricing, export documentation, and an installation schedule."
    },
    {
      step: 3,
      title: "Delivery & Setup",
      description: "Our team completes delivery, installation, and on-site safety checks."
    },
    {
      step: 4,
      title: "Ongoing Support",
      description: "During the rental term, we provide maintenance, inspections, and technical support."
    }
  ]
};