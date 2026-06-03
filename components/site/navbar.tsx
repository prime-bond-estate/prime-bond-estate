"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/primitives";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { NAV_LINKS } from "@/lib/content";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-sm bg-primary text-sm font-black text-primary-foreground">
        PB
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg font-bold tracking-wide text-foreground">
          Prime Bond
        </span>
        <span className="text-[9px] uppercase tracking-[0.25em] text-primary">
          Estates Limited
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all",
        scrolled
          ? "border-b border-primary/15 bg-background/95 py-3 backdrop-blur-xl"
          : "py-5",
      )}
    >
      <Container className="flex items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative text-xs font-medium uppercase tracking-[0.12em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-primary hover:after:scale-x-100",
                isActive(link.href)
                  ? "text-primary after:scale-x-100"
                  : "text-muted-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button
            variant="outline"
            className="h-10 border-primary/60 px-5 text-xs uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground"
            render={<Link href="/admin/login" />}
          >
            Admin
          </Button>
          <Button
            className="h-10 px-5 text-xs uppercase tracking-wider"
            render={<Link href="/contact" />}
          >
            Get in Touch
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <Menu className="size-6" />
        </button>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-7 bg-background lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute right-6 top-6 text-foreground"
            onClick={() => setOpen(false)}
          >
            <X className="size-7" />
          </button>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-heading text-3xl font-semibold text-foreground hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin/login"
            onClick={() => setOpen(false)}
            className="font-heading text-3xl font-semibold text-foreground hover:text-primary"
          >
            Admin
          </Link>
          <ThemeToggle />
        </div>
      )}
    </header>
  );
}
