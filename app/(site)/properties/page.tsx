import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/primitives";
import { FadeIn, Stagger, StaggerItem } from "@/components/site/motion";
import { PropertyCard } from "@/components/property/property-card";
import { getProperties } from "@/lib/queries";
import { PROPERTY_CATEGORIES } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Properties",
  description:
    "Explore our curated portfolio of premium real estate investments in Lagos and Ogun State.",
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat = "all" } = await searchParams;
  const properties = await getProperties(cat);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-muted to-background pt-40 pb-20 text-center">
        <Container>
          <FadeIn>
            <div className="mb-4 flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <Link href="/" className="text-primary hover:underline">
                Home
              </Link>
              / Properties
            </div>
            <h1 className="font-heading text-5xl font-semibold sm:text-6xl">
              Our <span className="text-primary">Properties</span>
            </h1>
            <p className="mt-4 text-muted-foreground">
              Explore our curated portfolio of premium real estate investments
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* Filter bar */}
      <div className="border-b border-border bg-muted py-8">
        <Container className="flex flex-wrap items-center gap-3">
          {PROPERTY_CATEGORIES.map((c) => {
            const active = cat === c.value;
            return (
              <Link
                key={c.value}
                href={
                  c.value === "all"
                    ? "/properties"
                    : `/properties?cat=${c.value}`
                }
                className={cn(
                  "rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-wider transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary hover:text-primary",
                )}
              >
                {c.label}
              </Link>
            );
          })}
          <span className="ml-auto text-sm text-muted-foreground">
            Showing {properties.length}{" "}
            {properties.length === 1 ? "property" : "properties"}
          </span>
        </Container>
      </div>

      <section className="py-24">
        <Container>
          {properties.length > 0 ? (
            <Stagger className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {properties.map((p) => (
                <StaggerItem key={p.id}>
                  <PropertyCard property={p} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <p className="text-center text-muted-foreground">
              No properties found for this category.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}

