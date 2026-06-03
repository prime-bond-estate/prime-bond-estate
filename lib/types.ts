export type Landmark = { icon: string; label: string };

export type Property = {
  id: string;
  slug: string;
  name: string;
  category: string;
  cat_label: string;
  price: string;
  old_price: string | null;
  location: string;
  size: string;
  status: string;
  featured: boolean;
  badge: string;
  badge_type: "promo" | "featured" | "sale";
  images: string[];
  description: string;
  docs: string[];
  landmarks: Landmark[];
  created_at: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  status: string;
  created_at: string;
};

export type Inquiry = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  property_name: string | null;
  contact_method: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string | null;
  created_at: string;
};

export type NewsletterSubscriber = {
  id: string;
  email: string;
  status: string;
  created_at: string;
};

export type Client = {
  id: string;
  name: string;
  phone: string | null;
  property_name: string | null;
  status: string;
  created_at: string;
};

/** Category options shared by the property filter and admin form. */
export const PROPERTY_CATEGORIES = [
  { value: "all", label: "All" },
  { value: "land", label: "Land" },
  { value: "estate", label: "Estate" },
  { value: "apartment", label: "Apartment" },
  { value: "commercial", label: "Commercial" },
  { value: "duplex", label: "Duplex" },
  { value: "shortlet", label: "Short-let" },
] as const;
