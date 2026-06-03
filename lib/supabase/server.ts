import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "@/lib/supabase/config";

/**
 * Server-side Supabase client. Uses the request cookies so it acts as the
 * currently signed-in user (or anon when logged out). `cookies()` is async
 * in Next.js 16, so this helper is async too.
 */
export async function createClient() {
  const cookieStore = await cookies();
  const config = getSupabaseConfig();

  if (!config) {
    throw new Error("Missing Supabase environment variables.");
  }

  return createServerClient(
    config.url,
    config.anonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component — safe to ignore, the session
            // is refreshed by proxy.ts instead.
          }
        },
      },
    },
  );
}
