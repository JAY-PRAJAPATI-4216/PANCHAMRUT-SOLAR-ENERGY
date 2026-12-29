export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  overview: string;
  image: string;
  capacityRange: string;
  paybackPeriod: string;
  warranty: string;
  highlights: string[];
  idealFor: string[];
  processSteps: { title: string; detail: string }[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "Residential" | "Commercial" | "Industrial" | "Institutional";
  capacity: string;
  location: string;
  year: string;
  annualGeneration: string;
  co2Offset: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  specs: { label: string; value: string }[];
}

export const companyInfo = {
  name: "Panchamrut Solar Energy",
  shortName: "PANCHAMRUT",
  tagline: "Engineering Clean Energy. Powering Tomorrow.",
  location: "203, Gangotri Complex, Opp. Bhavnath Mahadev Mandir, 100 Feet Road, Anand - 388001, Gujarat",
  shortLocation: "Anand, Gujarat, India",
  serviceAreas: [
    "Anand",
    "Vallabh Vidyanagar",
    "Karamsad",
    "Bakrol",
    "Vitthal Udyognagar (GIDC)",
    "Borsad",
    "Petlad",
    "Nadiad",
  ],
  phonePrimary: "+91 7016103662",
  phoneSecondary: "+91 9033705023",
  whatsappNumber: "917016103662",
  email: "panchamrut2019@gmail.com",
  established: "2019",
  registration: "GEDA Registered Solar EPC Partner",
};

export const servicesData: ServiceItem[] = [
  {
    slug: "residential",
    title: "Residential Rooftop Solar",
    shortTitle: "Residential Solar",
    tagline: "Zero-worry clean power for independent homes, bungalows & housing societies.",
    description:
      "Reduce your monthly electricity bills by up to 90% with custom-engineered rooftop solar systems and full PM Surya Ghar subsidy support.",
    overview:
      "Our residential solar solutions are designed specifically for homes and villas across Anand and Central Gujarat. From shadow analysis and elevated galvanized mounting structures that preserve your terrace space, to complete MGVCL net-metering and government subsidy documentation, Panchamrut Solar Energy handles everything end-to-end.",
    image: "/images/img3.png",
    capacityRange: "2 kW – 15 kW",
    paybackPeriod: "3 – 4 Years",
    warranty: "25-Year Panel & 10-Year Inverter",
    highlights: [
      "Full assistance with PM Surya Ghar: Muft Bijli Yojana subsidy",
      "Elevated rust-proof GI structures to keep your terrace usable",
      "Seamless MGVCL bidirectional net-metering & CEIG approvals",
      "Real-time mobile app monitoring of daily solar generation",
      "Tier-1 Mono-PERC / TOPCon high-efficiency solar modules",
    ],
    idealFor: [
      "Independent Bungalows & Row Houses",
      "Farmhouses & Weekend Villas",
      "Residential Housing Societies (Common Meter)",
      "Homes with ₹2,500+ monthly electricity bills",
    ],
    processSteps: [
      { title: "Free Site & Bill Audit", detail: "We inspect your roof orientation, shading, and past 12 months of electricity bills." },
      { title: "3D Design & Proposal", detail: "Receive a transparent system sizing plan, ROI breakdown, and subsidy estimate." },
      { title: "Precision Installation", detail: "Certified engineers complete mounting, DC/AC cabling, earthing, and lightning arresters." },
      { title: "Net Metering & Subsidy", detail: "We coordinate DISCOM inspection, meter installation, and direct bank subsidy release." },
    ],
  },
  {
    slug: "commercial",
    title: "Commercial Solar Solutions",
    shortTitle: "Commercial Solar",
    tagline: "Turn idle commercial rooftops into high-yield profit centers.",
    description:
      "Empower your offices, showrooms, hotels, and retail complexes with reliable solar power that slashes daytime operating expenses.",
    overview:
      "Commercial electricity tariffs in Gujarat are among the highest cost drivers for businesses. Since commercial establishments operate primarily during peak sunlight hours, rooftop solar directly offsets your most expensive daytime units—delivering rapid payback and tax advantages including accelerated depreciation.",
    image: "/images/projects/commercial-solar.jpg",
    capacityRange: "15 kW – 100 kW",
    paybackPeriod: "2.5 – 3.5 Years",
    warranty: "25-Year Performance Warranty",
    highlights: [
      "High-ROI daytime tariff offset for offices, malls & showrooms",
      "Accelerated Depreciation (AD) tax benefits for business owners",
      "Zero disruption to daily business operations during installation",
      "Smart string-level monitoring and automated fault alerts",
      "Heavy-duty ACDB/DCDB protection & surge suppression",
    ],
    idealFor: [
      "Corporate Offices & IT Parks",
      "Shopping Complexes & Retail Showrooms",
      "Hotels, Restaurants & Banquet Halls",
      "Automobile Dealerships & Petrol Pumps",
    ],
    processSteps: [
      { title: "Load Profile Analysis", detail: "We evaluate sanctioned load, daytime peak demand, and roof structural capacity." },
      { title: "Financial & Tax Modeling", detail: "Detailed cashflow projection including Accelerated Depreciation and tariff savings." },
      { title: "Fast-Track Execution", detail: "Scheduled installation with strict safety protocols and zero business downtime." },
      { title: "O&M & Monitoring", detail: "Proactive performance tracking and scheduled preventive maintenance." },
    ],
  },
  {
    slug: "industrial",
    title: "Industrial Solar Power Plants",
    shortTitle: "Industrial Solar",
    tagline: "Heavy-duty solar engineering for factories, cold storages & GIDC units.",
    description:
      "Scale your manufacturing competitiveness with megawatt-ready rooftop solar plants engineered for demanding industrial environments.",
    overview:
      "Manufacturing units, dairy processors, cold storages, and GIDC factories in Anand and Vitthal Udyognagar run energy-intensive machinery. Our industrial solar systems use non-penetrating standing-seam clamps or heavy-duty truss mounting to maximize power yield per square foot while protecting your factory shed integrity.",
    image: "/images/projects/industrial-solar.jpg",
    capacityRange: "50 kW – 1 MW+",
    paybackPeriod: "2.5 – 3 Years",
    warranty: "25-Year Linear Output Guarantee",
    highlights: [
      "Non-penetrating leak-proof mounting for metal & PEB factory sheds",
      "High-capacity three-phase string inverters with >98.5% efficiency",
      "Complete CEIG (Chief Electrical Inspector) statutory approvals",
      "Integrated safety walkways, lifelines, and earthing grids",
      "Significant reduction in per-unit manufacturing energy cost",
    ],
    idealFor: [
      "Manufacturing & Engineering Factories",
      "Cold Storages & Agro-Processing Units",
      "Textile, Packaging & Plastic Industries",
      "Warehouses & Logistics Hubs",
    ],
    processSteps: [
      { title: "Structural & Electrical Audit", detail: "Purlin load verification, transformer capacity check, and grid synchronization study." },
      { title: "Engineering & CEIG Approval", detail: "Single-line diagrams, protection schematics, and statutory GEDA/CEIG clearances." },
      { title: "Industrial-Grade Build", detail: "Execution with galvanized walkways, UV-stabilized cabling, and surge protection." },
      { title: "Synchronization & Handover", detail: "Testing, commissioning, staff training, and long-term AMC support." },
    ],
  },
  {
    slug: "institutional",
    title: "Institutional & Hospital Solar",
    shortTitle: "Institutional Solar",
    tagline: "Uninterrupted, sustainable power for hospitals, schools & universities.",
    description:
      "Lower institutional operating overheads and redirect funds toward better healthcare and education with dependable solar systems.",
    overview:
      "Hospitals, clinics, colleges, and community trusts require rock-solid electrical reliability 24/7. We design grid-tied and hybrid solar architectures that seamlessly integrate with existing DG sets and UPS backups, ensuring critical medical and academic loads run cleanly and economically.",
    image: "/images/projects/institutional-solar.jpg",
    capacityRange: "20 kW – 500 kW",
    paybackPeriod: "3 – 4 Years",
    warranty: "25-Year Panel & 5-Year Service",
    highlights: [
      "DG-PV synchronization compatibility for uninterrupted hospital power",
      "Whisper-quiet, zero-emission operation suited for campuses",
      "Elevated parking-shed or rooftop solar structures",
      "Dedicated compliance support for trusts, NGOs & institutions",
      "Up to 5-year comprehensive preventive service support",
    ],
    idealFor: [
      "Hospitals, Nursing Homes & Diagnostic Centers",
      "Schools, Colleges & University Campuses",
      "Charitable Trusts, Temples & Community Halls",
      "Government & Municipal Buildings",
    ],
    processSteps: [
      { title: "Critical Load Mapping", detail: "Assess daytime HVAC, lab, and lighting loads alongside existing DG/UPS systems." },
      { title: "Custom Campus Design", detail: "Optimize rooftop or solar carport layouts without disturbing campus aesthetics." },
      { title: "Safe Campus Installation", detail: "Quiet, clean execution adhering to strict hospital and school safety norms." },
      { title: "Dedicated Support", detail: "Scheduled panel cleaning guidance, inverter health checks, and priority service." },
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    slug: "vidyanagar-residential-villa",
    title: "8 kW Elevated Villa Rooftop System",
    category: "Residential",
    capacity: "8 kW",
    location: "Vallabh Vidyanagar, Anand",
    year: "2025",
    annualGeneration: "~12,400 kWh / year",
    co2Offset: "10.1 Tonnes / year",
    image: "/images/img3.png",
    summary:
      "A sleek 8 kW monocrystalline rooftop installation with an elevated hot-dip galvanized structure, preserving 100% of the homeowner's terrace space while eliminating monthly electricity bills.",
    challenge:
      "The homeowner wanted maximum solar generation to cover 3 ACs and EV charging, without losing open terrace space for family gatherings.",
    solution:
      "We engineered an 8-foot elevated, wind-rated GI structure with high-efficiency TOPCon panels and a smart Wi-Fi inverter, plus complete MGVCL net-metering and PM Surya Ghar subsidy processing.",
    specs: [
      { label: "System Capacity", value: "8 kW On-Grid" },
      { label: "Solar Modules", value: "Adani / Waaree Mono-PERC" },
      { label: "Inverter", value: "8 kW 3-Phase Smart Inverter" },
      { label: "Monthly Savings", value: "₹7,500 – ₹9,000 / month" },
    ],
  },
  {
    slug: "anand-commercial-plaza",
    title: "45 kW Commercial Complex Array",
    category: "Commercial",
    capacity: "45 kW",
    location: "Station Road, Anand",
    year: "2025",
    annualGeneration: "~69,500 kWh / year",
    co2Offset: "57 Tonnes / year",
    image: "/images/projects/commercial-solar.jpg",
    summary:
      "High-yield 45 kW rooftop solar plant powering common HVAC, elevators, and showroom lighting for a busy multi-tenant commercial plaza in central Anand.",
    challenge:
      "Multiple rooftop chiller units and parapet walls created partial shading zones across the flat RCC terrace.",
    solution:
      "Using 3D shadow simulation, we positioned dual-MPPT string inverters and optimized row spacing to achieve over 96% annual solar harvest efficiency.",
    specs: [
      { label: "System Capacity", value: "45 kW On-Grid" },
      { label: "Mounting Type", value: "Ballasted / Anchored RCC" },
      { label: "Estimated Payback", value: "2.8 Years" },
      { label: "Annual Savings", value: "₹6.2+ Lakhs / year" },
    ],
  },
  {
    slug: "vitthal-udyognagar-factory",
    title: "250 kW Industrial Manufacturing Plant",
    category: "Industrial",
    capacity: "250 kW",
    location: "Vitthal Udyognagar (GIDC), Anand",
    year: "2024",
    annualGeneration: "~3,85,000 kWh / year",
    co2Offset: "315 Tonnes / year",
    image: "/images/projects/industrial-solar.jpg",
    summary:
      "Large-scale 250 kW non-penetrating metal-shed solar installation engineered for continuous industrial manufacturing operations.",
    challenge:
      "The factory roof consisted of standing-seam corrugated sheets where drilling could risk monsoon water leakage.",
    solution:
      "Deployed zero-penetration aluminum clamps with dedicated FRP maintenance walkways, safety lifelines, and full CEIG statutory certification.",
    specs: [
      { label: "System Capacity", value: "250 kW Industrial" },
      { label: "Mounting", value: "Non-Penetrating Shed Clamps" },
      { label: "Compliance", value: "CEIG & MGVCL Approved" },
      { label: "Annual Savings", value: "₹32+ Lakhs / year" },
    ],
  },
  {
    slug: "karamsad-hospital-campus",
    title: "100 kW Hospital & Institutional Solar",
    category: "Institutional",
    capacity: "100 kW",
    location: "Karamsad, Anand",
    year: "2024",
    annualGeneration: "~1,54,000 kWh / year",
    co2Offset: "126 Tonnes / year",
    image: "/images/projects/institutional-solar.jpg",
    summary:
      "Dependable 100 kW rooftop solar system integrated with DG synchronization to reduce daytime power costs for a multi-specialty healthcare campus.",
    challenge:
      "Hospitals cannot tolerate power fluctuations or downtime during installation and grid transitions.",
    solution:
      "Executed phased weekend changeover with DG-PV reverse-power relay protection, ensuring zero interruption to ICU and diagnostic wings.",
    specs: [
      { label: "System Capacity", value: "100 kW DG-Synced" },
      { label: "Protection", value: "SPD Type 1+2 & Earthing Grid" },
      { label: "Estimated Payback", value: "3.1 Years" },
      { label: "Annual Savings", value: "₹13.5+ Lakhs / year" },
    ],
  },
  {
    slug: "anand-agro-cold-storage",
    title: "150 kW Cold Storage & Agro Plant",
    category: "Industrial",
    capacity: "150 kW",
    location: "Anand – Borsad Highway, Gujarat",
    year: "2024",
    annualGeneration: "~2,32,000 kWh / year",
    co2Offset: "190 Tonnes / year",
    image: "/images/generated_project.jpg",
    summary:
      "High-efficiency commercial-industrial solar array offsetting peak daytime refrigeration compressor loads for an agricultural cold storage facility.",
    challenge:
      "High daytime cooling demand during Gujarat summers drove steep electricity bills.",
    solution:
      "Installed a 150 kW array directly aligned with peak solar irradiance hours, slashing daytime grid draw by over 65%.",
    specs: [
      { label: "System Capacity", value: "150 kW On-Grid" },
      { label: "Load Profile", value: "24/7 Refrigeration" },
      { label: "Estimated Payback", value: "2.9 Years" },
      { label: "Annual Savings", value: "₹19.5+ Lakhs / year" },
    ],
  },
  {
    slug: "bakrol-bungalow-solar",
    title: "10 kW Modern Bungalow Solar Array",
    category: "Residential",
    capacity: "10 kW",
    location: "Bakrol, Anand",
    year: "2025",
    annualGeneration: "~15,500 kWh / year",
    co2Offset: "12.7 Tonnes / year",
    image: "/images/generated_project.jpg",
    summary:
      "Clean, architecturally integrated 10 kW residential solar system built with Tier-1 panels and 25-year performance assurance.",
    challenge:
      "The client required an aesthetically neat layout matching their newly built contemporary bungalow.",
    solution:
      "Designed a flush-aligned array with concealed DC conduits and smart mobile monitoring.",
    specs: [
      { label: "System Capacity", value: "10 kW On-Grid" },
      { label: "Subsidy Support", value: "PM Surya Ghar Eligible" },
      { label: "Warranty", value: "25 Years Panel / 10 Years Inverter" },
      { label: "Monthly Savings", value: "₹9,500+ / month" },
    ],
  },
];

export const subsidyTiers = [
  {
    capacity: "1 kW – 2 kW System",
    subsidy: "₹30,000 per kW",
    maxAmount: "Up to ₹60,000",
    idealBill: "₹1,200 – ₹2,500 / month",
    roofArea: "~100 – 200 sq. ft.",
  },
  {
    capacity: "3 kW System",
    subsidy: "₹60,000 + ₹18,000",
    maxAmount: "₹78,000 (Maximum Cap)",
    idealBill: "₹2,500 – ₹4,000 / month",
    roofArea: "~250 – 300 sq. ft.",
  },
  {
    capacity: "Above 3 kW (4 kW – 10 kW+)",
    subsidy: "Fixed Cap at 3 kW",
    maxAmount: "₹78,000",
    idealBill: "₹4,000+ / month",
    roofArea: "350 – 900+ sq. ft.",
  },
];

export interface TestimonialItem {
  name: string;
  location: string;
  system: string;
  quote: string;
  saving: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    name: "Rajeshbhai Patel",
    location: "Vallabh Vidyanagar, Anand",
    system: "8 kW Residential Rooftop",
    saving: "90% Bill Reduction",
    quote:
      "Panchamrut Solar built an elevated structure so our terrace stays completely usable. They handled MGVCL net-metering and PM Surya Ghar subsidy without us visiting a single office.",
  },
  {
    name: "Kiran Desai",
    location: "Vitthal Udyognagar (GIDC)",
    system: "250 kW Industrial Plant",
    saving: "₹32L+ Annual Savings",
    quote:
      "Zero roof drilling on our factory shed and full CEIG compliance completed on schedule. Power generation has consistently matched their engineering projection.",
  },
  {
    name: "Dr. Meenakshi Shah",
    location: "Karamsad, Anand",
    system: "100 kW Healthcare Campus",
    saving: "65% Daytime Offset",
    quote:
      "Clean, quiet installation with zero disruption to our hospital operations. Their local Anand team is always just a phone call away.",
  },
];
