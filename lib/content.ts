/**
 * Static marketing content carried over verbatim from the original site.
 * Dynamic data (properties, blog posts, inquiries, etc.) lives in Supabase.
 */

export const COMPANY = {
  name: "Prime Bond Estates Limited",
  shortName: "Prime Bond",
  tagline: "Prime Land. Prime Future. Prime Bond.",
  whatsapp: "2345540073250",
  whatsappUrl: "https://wa.me/2345540073250",
  email: "Primebondestates@gmail.com",
  address:
    "Jane Haret Mall, Opposite Arowolo Filling Station, Ogidan, Sangotedo, Lagos State",
  bank: "5540073250 · Fidelity Bank",
  account: "5540073250",
  mapQuery: "https://maps.google.com?q=Sangotedo+Lagos",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export const HERO_STATS = [
  { num: "500+", label: "Plots Sold" },
  { num: "300+", label: "Happy Clients" },
  { num: "5+", label: "Locations" },
  { num: "48hrs", label: "Allocation" },
];

export const MARQUEE_ITEMS = [
  "Golden Mile Estate",
  "Ogun State",
  "Fast Allocation",
  "Free Documentation",
  "500 SQM Per Plot",
  "₦5M Promo Price",
  "Ileya Mega Promo 2026",
  "Secure Investment",
  "Lasting Value",
];

export const HOME_SERVICES = [
  {
    icon: "land",
    name: "Land Sales",
    desc: "Premium plots in strategic locations with full documentation and instant allocation.",
  },
  {
    icon: "commercial",
    name: "Commercial Property",
    desc: "Office spaces and commercial investments in high-traffic areas for maximum returns.",
  },
  {
    icon: "estate",
    name: "Estate Development",
    desc: "Fully planned residential estates with all infrastructure and security in place.",
  },
  {
    icon: "documentation",
    name: "Documentation",
    desc: "Registered surveys, deeds of assignment and all legal paperwork handled seamlessly.",
  },
  {
    icon: "advisory",
    name: "Investment Advisory",
    desc: "Expert guidance on high-ROI real estate investment opportunities across Nigeria.",
  },
  {
    icon: "management",
    name: "Property Management",
    desc: "Full property management services for landlords and investors.",
  },
];

export const SERVICES_DETAILED = [
  {
    icon: "land",
    name: "Land Sales & Acquisition",
    desc: "We offer plots of land in strategic, high-appreciation locations across Lagos and Ogun State. Every plot comes with proper documentation.",
    points: ["Registered Survey", "Deed of Assignment", "C of O In View"],
  },
  {
    icon: "estate",
    name: "Estate Development",
    desc: "Planned residential estates with proper infrastructure — roads, drainage, electricity and security — in prime locations.",
    points: ["Gated communities", "Full infrastructure", "24hr security"],
  },
  {
    icon: "commercial",
    name: "Commercial Properties",
    desc: "Office spaces, warehouses and commercial plots in high-traffic business corridors for maximum rental yields and capital appreciation.",
    points: ["Lagos island & mainland", "Mixed-use zones", "High ROI locations"],
  },
  {
    icon: "documentation",
    name: "Documentation Services",
    desc: "We handle all legal paperwork from scratch — surveys, deeds of assignment, C of O processing and title perfection for any property.",
    points: ["Free on select estates", "Fast processing", "Verified titles"],
  },
  {
    icon: "advisory",
    name: "Investment Advisory",
    desc: "Our seasoned advisors help you identify the right properties to maximize returns, whether for short-term income or long-term capital growth.",
    points: ["Market analysis", "Portfolio strategy", "Diaspora investment packages"],
  },
  {
    icon: "management",
    name: "Property Management",
    desc: "We manage your property portfolio on your behalf — tenant sourcing, rent collection, maintenance and reporting.",
    points: ["Tenant vetting", "Regular reporting", "Maintenance management"],
  },
];

export const TESTIMONIALS = [
  {
    text: "Prime Bond made my land purchase completely stress-free. Allocation was done in less than 48 hours and all documents were genuine. I'm already planning my second investment!",
    name: "Adeyemi Balogun",
    role: "Business Owner, Lagos",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    text: "I was skeptical at first but Prime Bond proved every doubt wrong. The Golden Mile Estate location is incredible – right next to Lagos State's growth corridor. Very happy investor.",
    name: "Chidinma Okafor",
    role: "Civil Servant, Abuja",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    text: "The team at Prime Bond is professional, responsive and truly cares about client satisfaction. Got my registered survey within days. I recommend them to everyone looking to invest in land.",
    name: "Emmanuel Uche",
    role: "Engineer, Port Harcourt",
    avatar: "https://randomuser.me/api/portraits/men/67.jpg",
  },
];

export const VALUES = [
  {
    icon: "trust",
    name: "Trust & Integrity",
    desc: "Every transaction is transparent. We provide genuine documents, verified titles, and honest pricing.",
  },
  {
    icon: "speed",
    name: "Speed",
    desc: "Instant allocation within 48 hours. We respect your time and move as fast as you do.",
  },
  {
    icon: "value",
    name: "Value",
    desc: "We select only high-appreciation locations that guarantee strong returns on your investment.",
  },
  {
    icon: "client",
    name: "Client First",
    desc: "Client satisfaction is everything. We're with you every step — from inquiry to title delivery.",
  },
];

export const TEAM = [
  {
    name: "Adebola Orimoto",
    role: "CEO & Founder",
    img: "https://randomuser.me/api/portraits/men/41.jpg",
  },
  {
    name: "Ngozi Anwunobi",
    role: "Head of Sales",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Oluseun Adeyemi",
    role: "Property Manager",
    img: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    name: "Aisha Musa",
    role: "Legal & Documentation",
    img: "https://randomuser.me/api/portraits/women/33.jpg",
  },
];

export const JOBS = [
  {
    title: "Sales & Marketing Executive",
    tags: ["Full-time", "Lagos", "Commission-based"],
  },
  {
    title: "Property Consultant",
    tags: ["Full-time", "Lagos / Ogun", "Experienced"],
  },
  {
    title: "Social Media & Content Manager",
    tags: ["Full-time", "Remote", "Creative"],
  },
  {
    title: "Documentation Officer",
    tags: ["Full-time", "Sangotedo, Lagos", "Legal background"],
  },
  {
    title: "Real Estate Intern",
    tags: ["Internship", "Lagos", "Entry Level"],
  },
];

export const CONTACT_SUBJECTS = [
  "Property Enquiry",
  "Site Inspection Request",
  "Investment Advisory",
  "Documentation Help",
  "Partnership",
  "Other",
];

/** Promo countdown target (the original site counted down to this date). */
export const PROMO_DEADLINE = "2026-06-12T23:59:59";

export const FALLBACK_PROPERTIES = [
  {
    id: "fallback-golden-mile",
    slug: "golden-mile",
    name: "Golden Mile Estate",
    category: "estate",
    cat_label: "Estate",
    price: "₦5M",
    old_price: "₦6.5M",
    location: "Ogun State growth corridor",
    size: "500 SQM",
    status: "Available",
    featured: true,
    badge: "PROMO",
    badge_type: "promo",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900&q=80",
    ],
    description:
      "A planned estate positioned for long-term appreciation, fast allocation, and verified documentation.",
    docs: ["Registered Survey", "Deed of Assignment", "C of O In View"],
    landmarks: [
      { icon: "MapPin", label: "Lagos growth corridor" },
      { icon: "Road", label: "Accessible road network" },
      { icon: "ShieldCheck", label: "Secure estate planning" },
    ],
    created_at: "2026-06-01T00:00:00.000Z",
  },
  {
    id: "fallback-sangotedo-heights",
    slug: "sangotedo-heights",
    name: "Sangotedo Heights",
    category: "apartment",
    cat_label: "Apartment",
    price: "₦42M",
    old_price: null,
    location: "Sangotedo, Lagos",
    size: "2 Bedrooms",
    status: "Selling",
    featured: true,
    badge: "FOR SALE",
    badge_type: "sale",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900&q=80",
    ],
    description:
      "Modern apartments for homeowners and rental-income investors near key Lekki-Ajah demand zones.",
    docs: ["Deed of Assignment", "Governor's Consent Processing"],
    landmarks: [
      { icon: "Building2", label: "Retail and business districts" },
      { icon: "Car", label: "Easy commuter access" },
    ],
    created_at: "2026-06-02T00:00:00.000Z",
  },
  {
    id: "fallback-ogidan-commercial",
    slug: "ogidan-commercial-plots",
    name: "Ogidan Commercial Plots",
    category: "commercial",
    cat_label: "Commercial",
    price: "₦18M",
    old_price: null,
    location: "Ogidan, Sangotedo",
    size: "300 SQM",
    status: "Available",
    featured: true,
    badge: "FEATURED",
    badge_type: "featured",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?w=900&q=80",
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900&q=80",
    ],
    description:
      "Commercial land for shops, offices, and mixed-use investment near Prime Bond's operating base.",
    docs: ["Registered Survey", "Deed of Assignment"],
    landmarks: [
      { icon: "Store", label: "High-traffic trade axis" },
      { icon: "Landmark", label: "Near established businesses" },
    ],
    created_at: "2026-06-03T00:00:00.000Z",
  },
] as const;

export const FALLBACK_BLOG_POSTS = [
  {
    id: "fallback-1",
    slug: "how-to-verify-land-documents",
    title: "How to Verify Land Documents Before Payment",
    category: "Documentation",
    date: "June 3, 2026",
    excerpt:
      "Key checks every buyer should make before committing funds to land or estate investments.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=80",
    status: "published",
    created_at: "2026-06-03T00:00:00.000Z",
  },
  {
    id: "fallback-2",
    slug: "why-lagos-ogun-corridor-keeps-growing",
    title: "Why the Lagos-Ogun Corridor Keeps Growing",
    category: "Market Insight",
    date: "June 2, 2026",
    excerpt:
      "Infrastructure, population growth, and business expansion continue to drive property demand.",
    image: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=900&q=80",
    status: "published",
    created_at: "2026-06-02T00:00:00.000Z",
  },
  {
    id: "fallback-3",
    slug: "site-inspection-checklist",
    title: "A Practical Site Inspection Checklist",
    category: "Buyer Guide",
    date: "June 1, 2026",
    excerpt:
      "What to inspect on location, from access roads to drainage, landmarks, and allocation plans.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80",
    status: "published",
    created_at: "2026-06-01T00:00:00.000Z",
  },
] as const;
