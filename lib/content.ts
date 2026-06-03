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
    icon: "🏡",
    name: "Land Sales",
    desc: "Premium plots in strategic locations with full documentation and instant allocation.",
  },
  {
    icon: "🏢",
    name: "Commercial Property",
    desc: "Office spaces and commercial investments in high-traffic areas for maximum returns.",
  },
  {
    icon: "🏘️",
    name: "Estate Development",
    desc: "Fully planned residential estates with all infrastructure and security in place.",
  },
  {
    icon: "📋",
    name: "Documentation",
    desc: "Registered surveys, deeds of assignment and all legal paperwork handled seamlessly.",
  },
  {
    icon: "💼",
    name: "Investment Advisory",
    desc: "Expert guidance on high-ROI real estate investment opportunities across Nigeria.",
  },
  {
    icon: "🔑",
    name: "Property Management",
    desc: "Full property management services for landlords and investors.",
  },
];

export const SERVICES_DETAILED = [
  {
    icon: "🏡",
    name: "Land Sales & Acquisition",
    desc: "We offer plots of land in strategic, high-appreciation locations across Lagos and Ogun State. Every plot comes with proper documentation.",
    points: ["Registered Survey", "Deed of Assignment", "C of O In View"],
  },
  {
    icon: "🏘️",
    name: "Estate Development",
    desc: "Planned residential estates with proper infrastructure — roads, drainage, electricity and security — in prime locations.",
    points: ["Gated communities", "Full infrastructure", "24hr security"],
  },
  {
    icon: "🏢",
    name: "Commercial Properties",
    desc: "Office spaces, warehouses and commercial plots in high-traffic business corridors for maximum rental yields and capital appreciation.",
    points: ["Lagos island & mainland", "Mixed-use zones", "High ROI locations"],
  },
  {
    icon: "📋",
    name: "Documentation Services",
    desc: "We handle all legal paperwork from scratch — surveys, deeds of assignment, C of O processing and title perfection for any property.",
    points: ["Free on select estates", "Fast processing", "Verified titles"],
  },
  {
    icon: "💼",
    name: "Investment Advisory",
    desc: "Our seasoned advisors help you identify the right properties to maximize returns, whether for short-term income or long-term capital growth.",
    points: ["Market analysis", "Portfolio strategy", "Diaspora investment packages"],
  },
  {
    icon: "🔑",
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
    icon: "🤝",
    name: "Trust & Integrity",
    desc: "Every transaction is transparent. We provide genuine documents, verified titles, and honest pricing.",
  },
  {
    icon: "⚡",
    name: "Speed",
    desc: "Instant allocation within 48 hours. We respect your time and move as fast as you do.",
  },
  {
    icon: "💎",
    name: "Value",
    desc: "We select only high-appreciation locations that guarantee strong returns on your investment.",
  },
  {
    icon: "❤️",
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
