"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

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
          className="rounded-full border border-primary/30 bg-background/80 p-2 text-foreground backdrop-blur lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <Menu className="size-6" />
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-dvh w-[min(86vw,360px)] flex-col border-l border-border bg-card shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-border bg-gradient-to-r from-primary/5 to-primary/10 p-5">
                <Logo />
                <button
                  type="button"
                  aria-label="Close menu"
                  className="rounded-full p-2 text-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => setOpen(false)}
                >
                  <X className="size-5" />
                </button>
              </div>
              <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "group flex items-center justify-between rounded-lg border border-transparent p-4 transition-all",
                        active
                          ? "border-primary/20 bg-primary/10 text-primary"
                          : "text-foreground hover:border-border hover:bg-primary/5 hover:text-primary",
                      )}
                    >
                      <span className="font-heading text-xl font-semibold">
                        {link.label}
                      </span>
                      <ArrowRight className="size-4 opacity-50 transition-transform group-hover:translate-x-1" />
                    </Link>
                  );
                })}
              </nav>
              <div className="space-y-3 border-t border-border bg-gradient-to-r from-primary/5 to-primary/10 p-5">
                <Button className="h-11 w-full" render={<Link href="/contact" />}>
                  Get in Touch <ArrowRight className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  className="h-11 w-full border-primary/50 text-primary"
                  render={<Link href="/admin/login" />}
                >
                  Admin
                </Button>
                <div className="flex justify-center">
                  <ThemeToggle />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
