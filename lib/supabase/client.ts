import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "@/lib/supabase/config";

/** Browser-side Supabase client for Client Components. */
export function createClient() {
  const config = getSupabaseConfig();

  if (!config) {
    throw new Error("Missing Supabase environment variables.");
  }

  return createBrowserClient(config.url, config.anonKey);
}
