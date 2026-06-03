import { createClient } from "@/lib/supabase/server";
import { FALLBACK_BLOG_POSTS, FALLBACK_PROPERTIES } from "@/lib/content";
import type {
  BlogPost,
  Client,
  ContactMessage,
  Inquiry,
  NewsletterSubscriber,
  Property,
} from "@/lib/types";

/**
 * Data-access helpers used by Server Components. Each one fails soft: if
 * Supabase is unreachable or not yet configured, it returns an empty result
 * instead of throwing, so the app still renders during local setup.
 */

export async function getProperties(category?: string): Promise<Property[]> {
  try {
    const supabase = await createClient();
    let query = supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: true });
    if (category && category !== "all") {
      query = query.eq("category", category);
    }
    const { data, error } = await query;
    if (error) throw error;
    const properties = (data as Property[]) ?? [];
    return properties.length > 0 ? properties : getFallbackProperties(category);
  } catch {
    return getFallbackProperties(category);
  }
}

export async function getFeaturedProperties(): Promise<Property[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("featured", true)
      .order("created_at", { ascending: true });
    if (error) throw error;
    const properties = (data as Property[]) ?? [];
    return properties.length > 0
      ? properties
      : getFallbackProperties().filter((property) => property.featured);
  } catch {
    return getFallbackProperties().filter((property) => property.featured);
  }
}

export async function getPropertyBySlug(
  slug: string,
): Promise<Property | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error) throw error;
    return (data as Property) ?? getFallbackPropertyBySlug(slug);
  } catch {
    return getFallbackPropertyBySlug(slug);
  }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    const posts = (data as BlogPost[]) ?? [];
    return posts.length > 0 ? posts : getFallbackBlogPosts();
  } catch {
    return getFallbackBlogPosts();
  }
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error) throw error;
    return (data as BlogPost) ?? getFallbackBlogPostBySlug(slug);
  } catch {
    return getFallbackBlogPostBySlug(slug);
  }
}

export async function getInquiries(): Promise<Inquiry[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data as Inquiry[]) ?? [];
  } catch {
    return [];
  }
}

function getFallbackProperties(category?: string): Property[] {
  const properties = FALLBACK_PROPERTIES as unknown as Property[];
  if (!category || category === "all") return properties;
  return properties.filter((property) => property.category === category);
}

function getFallbackPropertyBySlug(slug: string): Property | null {
  return (
    (FALLBACK_PROPERTIES as unknown as Property[]).find(
      (property) => property.slug === slug,
    ) ?? null
  );
}

function getFallbackBlogPosts(): BlogPost[] {
  return FALLBACK_BLOG_POSTS as unknown as BlogPost[];
}

function getFallbackBlogPostBySlug(slug: string): BlogPost | null {
  return (
    (FALLBACK_BLOG_POSTS as unknown as BlogPost[]).find(
      (post) => post.slug === slug,
    ) ?? null
  );
}

export async function getClients(): Promise<Client[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data as Client[]) ?? [];
  } catch {
    return [];
  }
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data as ContactMessage[]) ?? [];
  } catch {
    return [];
  }
}

export async function getNewsletterSubscribers(): Promise<
  NewsletterSubscriber[]
> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data as NewsletterSubscriber[]) ?? [];
  } catch {
    return [];
  }
}

/** Aggregate counts for the admin dashboard stat cards. */
export async function getAdminStats() {
  try {
    const supabase = await createClient();
    const [props, clients, inquiries] = await Promise.all([
      supabase.from("properties").select("id", { count: "exact", head: true }),
      supabase.from("clients").select("id", { count: "exact", head: true }),
      supabase.from("inquiries").select("id", { count: "exact", head: true }),
    ]);
    return {
      properties: props.count ?? 0,
      clients: clients.count ?? 0,
      inquiries: inquiries.count ?? 0,
    };
  } catch {
    return { properties: 0, clients: 0, inquiries: 0 };
  }
}
