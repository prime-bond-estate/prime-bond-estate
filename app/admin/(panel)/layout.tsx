import { redirect } from "next/navigation";
import { AdminMobileNav } from "@/components/admin/mobile-nav";
import { AdminSidebar } from "@/components/admin/sidebar";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Defense-in-depth: proxy.ts already guards /admin, but verify here too.
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) redirect("/admin/login");
  } catch {
    redirect("/admin/login");
  }

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[260px_1fr]">
      <AdminMobileNav />
      <div className="hidden md:block">
        <AdminSidebar />
      </div>
      <main className="overflow-y-auto bg-background p-7 lg:p-10">
        {children}
      </main>
    </div>
  );
}
