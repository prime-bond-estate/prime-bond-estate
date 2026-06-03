"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Home,
  Inbox,
  Mail,
  Menu,
  Newspaper,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/properties", label: "Properties", icon: Home },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/clients", label: "Clients", icon: Users },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/newsletter", label: "Newsletter", icon: Mail },
];

export function AdminMobileNav() {
  const pathname = usePathname();

  return (
    <div className="border-b border-border bg-muted md:hidden">
      <div className="flex items-center gap-3 px-4 py-4">
        <span className="flex size-9 items-center justify-center rounded-sm bg-primary text-[13px] font-black text-primary-foreground">
          PB
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-heading text-base font-bold leading-none">
            Prime Bond
          </div>
          <div className="text-[9px] uppercase tracking-[0.2em] text-primary">
            Admin
          </div>
        </div>
        <Menu className="size-5 text-primary" />
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-4">
        {links.map((link) => {
          const active =
            link.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(link.href);
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-xs",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground",
              )}
            >
              <Icon className="size-3.5" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
