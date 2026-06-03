import { createClient } from "@/lib/supabase/server";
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
    return (data as Property[]) ?? [];
  } catch {
    return [];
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
    return (data as Property[]) ?? [];
  } catch {
    return [];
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
    return (data as Property) ?? null;
  } catch {
    return null;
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
    return (data as BlogPost[]) ?? [];
  } catch {
    return [];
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
