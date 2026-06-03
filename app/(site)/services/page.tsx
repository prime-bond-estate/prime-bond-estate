import Link from "next/link";
import { Check } from "lucide-react";
import { ContentIcon } from "@/components/site/content-icon";
import { Container, PageHero } from "@/components/site/primitives";
import { Stagger, StaggerItem } from "@/components/site/motion";
import { SERVICES_DETAILED } from "@/lib/content";

export const metadata = {
  title: "Services",
  description: "End-to-end real estate solutions tailored for you.",
};

const Breadcrumb = (
  <div className="mb-4 flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
    <Link href="/" className="text-primary hover:underline">
      Home
    </Link>
    / Services
  </div>
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our"
        highlight="Services"
        subtitle="End-to-end real estate solutions tailored for you"
        breadcrumb={Breadcrumb}
      />
      <Container className="py-24">
        <Stagger className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DETAILED.map((s) => (
            <StaggerItem key={s.name}>
              <div className="rounded-md border border-border bg-card p-10 transition-colors hover:border-primary/30">
                <ContentIcon name={s.icon} className="mb-5 size-10 text-primary" />
                <h3 className="mb-3 font-heading text-xl font-semibold">
                  {s.name}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
                <ul className="text-[13px] text-muted-foreground">
                  {s.points.map((p, i) => (
                    <li
                      key={p}
                      className={
                        i < s.points.length - 1
                          ? "border-b border-border py-1.5"
                          : "py-1.5"
                      }
                    >
                      <Check className="mr-2 inline size-4 text-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </>
  );
}

