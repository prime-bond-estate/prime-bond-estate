import Link from "next/link";
import { Banknote, Copyright, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/site/primitives";
import { COMPANY, NAV_LINKS } from "@/lib/content";

const propertyLinks = [
  { label: "Golden Mile Estate", href: "/properties/golden-mile" },
  { label: "Land for Sale", href: "/properties?cat=land" },
  { label: "Apartments", href: "/properties?cat=apartment" },
  { label: "Commercial", href: "/properties?cat=commercial" },
  { label: "Duplexes", href: "/properties?cat=duplex" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-primary/15 bg-muted pt-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-sm bg-primary text-sm font-black text-primary-foreground">
                PB
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-lg font-bold tracking-wide">
                  Prime Bond
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-primary">
                  Estates Limited
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Nigeria&apos;s trusted real estate company delivering secure
              investments, genuine documentation, and stress-free property
              ownership in Lagos and Ogun State.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-primary">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.filter((l) => l.href !== "/contact").map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-primary">
              Properties
            </h4>
            <ul className="space-y-2.5">
              {propertyLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-primary">
              Contact Us
            </h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                {COMPANY.address}
              </p>
              <p className="flex gap-2">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                {COMPANY.email}
              </p>
              <p className="flex gap-2">
                <Banknote className="mt-0.5 size-4 shrink-0 text-primary" />
                {COMPANY.bank}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-border py-6">
          <p className="text-xs text-muted-foreground">
            <Copyright className="mr-1 inline size-3" />
            {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <span className="font-heading text-sm italic text-primary">
            {COMPANY.tagline}
          </span>
        </div>
      </Container>
    </footer>
  );
}

