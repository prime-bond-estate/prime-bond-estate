"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ActionResult = { ok: boolean; message: string };

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `property-${Date.now()}`
  );
}

// ── PUBLIC FORMS ────────────────────────────────────────────────────────────

export async function submitInquiry(formData: FormData): Promise<ActionResult> {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { ok: false, message: "Please enter your name." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("inquiries").insert({
      name,
      phone: String(formData.get("phone") ?? "") || null,
      email: String(formData.get("email") ?? "") || null,
      property_name: String(formData.get("property_name") ?? "") || null,
      contact_method: String(formData.get("contact_method") ?? "") || null,
      message: String(formData.get("message") ?? "") || null,
    });

    if (error) {
      return { ok: false, message: "Something went wrong. Try again." };
    }
    return { ok: true, message: "Enquiry sent! We'll contact you shortly." };
  } catch {
    return { ok: false, message: "Something went wrong. Try again." };
  }
}

export async function submitContact(formData: FormData): Promise<ActionResult> {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { ok: false, message: "Please enter your name." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("contact_messages").insert({
      name,
      email: String(formData.get("email") ?? "") || null,
      phone: String(formData.get("phone") ?? "") || null,
      subject: String(formData.get("subject") ?? "") || null,
      message: String(formData.get("message") ?? "") || null,
    });

    if (error) {
      return { ok: false, message: "Something went wrong. Try again." };
    }
    return { ok: true, message: "Message sent! We'll respond within 24hrs." };
  } catch {
    return { ok: false, message: "Something went wrong. Try again." };
  }
}

export async function subscribeNewsletter(
  formData: FormData,
): Promise<ActionResult> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (!email || !email.includes("@")) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email });

    if (error) {
      if (error.code === "23505") {
        return { ok: true, message: "You're already subscribed — thank you!" };
      }
      return { ok: false, message: "Something went wrong. Try again." };
    }
    return { ok: true, message: "Subscribed! Welcome to Prime Bond." };
  } catch {
    return { ok: false, message: "Something went wrong. Try again." };
  }
}

// ── ADMIN: AUTH ───────────────────────────────────────────────────────────--

export async function signInAdmin(formData: FormData): Promise<ActionResult> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return { ok: false, message: "Invalid email or password." };
    return { ok: true, message: "Welcome back!" };
  } catch {
    return { ok: false, message: "Something went wrong. Try again." };
  }
}

export async function signOutAdmin(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ── ADMIN: PROPERTY CRUD ────────────────────────────────────────────────────

export async function addProperty(formData: FormData): Promise<ActionResult> {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { ok: false, message: "Please enter a property name." };

  const category = String(formData.get("category") ?? "land").toLowerCase();
  const priceInput = String(formData.get("price") ?? "").trim();
  const sizeInput = String(formData.get("size") ?? "").trim();

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("properties").insert({
      slug: `${slugify(name)}-${Date.now().toString(36)}`,
      name,
      category,
      cat_label: String(formData.get("category") ?? "Land"),
      price: priceInput.startsWith("₦") ? priceInput : `₦${priceInput}`,
      old_price: null,
      location: String(formData.get("location") ?? "").trim(),
      size: sizeInput ? `${sizeInput} SQM` : "—",
      status: String(formData.get("status") ?? "Available"),
      featured: false,
      badge: "FOR SALE",
      badge_type: "sale",
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
      ],
      description: String(formData.get("description") ?? ""),
      docs: ["Registered Survey", "Deed of Assignment"],
      landmarks: [],
    });

    if (error) return { ok: false, message: "Could not add property." };
  } catch {
    return { ok: false, message: "Could not add property." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/properties");
  revalidatePath("/properties");
  revalidatePath("/");
  return { ok: true, message: "Property added successfully!" };
}

export async function deleteProperty(
  formData: FormData,
): Promise<ActionResult> {
  const id = String(formData.get("id") ?? "");
  if (!id) return { ok: false, message: "Missing property id." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("properties").delete().eq("id", id);

    if (error) return { ok: false, message: "Could not delete property." };
  } catch {
    return { ok: false, message: "Could not delete property." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/properties");
  revalidatePath("/properties");
  revalidatePath("/");
  return { ok: true, message: "Property deleted." };
}
