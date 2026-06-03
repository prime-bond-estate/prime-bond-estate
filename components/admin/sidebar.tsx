"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ArrowLeft,
  Home,
  Inbox,
  LogOut,
  Mail,
  Newspaper,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { signOutAdmin } from "@/lib/actions";

const links = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/properties", label: "Properties", icon: Home },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/clients", label: "Clients", icon: Users },
  { href: "/admin/blog", label: "Blog Posts", icon: Newspaper },
  { href: "/admin/newsletter", label: "Newsletter", icon: Mail },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen flex-col border-r border-border bg-muted py-8">
      <div className="mb-5 flex items-center gap-3 border-b border-border px-6 pb-7">
        <span className="flex size-9 items-center justify-center rounded-sm bg-primary text-[13px] font-black text-primary-foreground">
          PB
        </span>
        <div>
          <div className="font-heading text-base font-bold leading-none">
            Prime Bond
          </div>
          <div className="text-[9px] uppercase tracking-[0.2em] text-primary">
            Admin
          </div>
        </div>
      </div>

      <nav className="flex-1">
        {links.map((l) => {
          const active =
            l.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(l.href);
          const Icon = l.icon;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "flex items-center gap-3 border-l-[3px] px-6 py-3 text-[13px] font-medium transition-colors",
                active
                  ? "border-primary bg-primary/[0.06] text-primary"
                  : "border-transparent text-muted-foreground hover:text-primary",
              )}
            >
              <Icon className="size-4" />
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-border px-6 pt-6">
        <Button
          variant="outline"
          className="w-full border-primary/40 text-xs uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground"
          render={<Link href="/" />}
        >
          <ArrowLeft className="size-4" /> Exit to Website
        </Button>
        <form action={signOutAdmin}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full text-xs uppercase tracking-wider text-muted-foreground"
          >
            <LogOut className="size-4" /> Sign Out
          </Button>
        </form>
      </div>
    </aside>
  );
}

