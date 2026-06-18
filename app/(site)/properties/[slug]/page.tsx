import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Ruler, BadgeCheck, Clock, FileCheck, Check, Landmark } from "lucide-react";
import { Container } from "@/components/site/primitives";
import { ContentIcon } from "@/components/site/content-icon";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { getPropertyBySlug } from "@/lib/queries";
import { GOLDEN_MILE_MEDIA } from "@/lib/content";
import { PropertyGallery } from "@/components/site/property-gallery";
import { InspectionGallery } from "@/components/site/inspection-gallery";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  return { title: property?.name ?? "Property" };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const showGoldenMileMedia = property.slug === "golden-mile";

  return (
    <div className="min-h-screen pt-28 pb-20 bg-gradient-to-b from-background via-card/10 to-background">
      <Container>
        {/* Breadcrumbs */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/80">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span className="text-primary/30">/</span>
          <Link href="/properties" className="hover:text-primary transition-colors">
            Properties
          </Link>
          <span className="text-primary/30">/</span>
          <span className="text-foreground">{property.name}</span>
        </div>

        {/* Content & Sidebar Grid (Starting from the top, aligning gallery and aside) */}
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] items-start">
          
          {/* Main Content Column */}
          <div className="space-y-10">
            {/* Gallery Section - Now first item in main column */}
            <div className="relative rounded-2xl overflow-hidden border border-border/50 bg-black/40 p-2 shadow-2xl backdrop-blur-md">
              <PropertyGallery images={property.images} propertyName={property.name} />
            </div>

            {/* Title & Location details */}
            <div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-primary">
                  {property.cat_label}
                </span>
                {property.old_price && (
                  <span className="rounded-full bg-destructive/10 border border-destructive/20 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-destructive animate-pulse">
                    Mega Promo Active
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {property.name}
              </h1>
              
              <div className="mt-3 flex items-center gap-2 text-primary">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="size-3.5" />
                </div>
                <span className="text-sm font-medium tracking-wide">{property.location}</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-r from-card to-card/30 p-6 shadow-xl shadow-primary/5 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Investment Value
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-3">
                    <span className="font-display text-4xl font-bold tracking-tight text-primary md:text-5xl">
                      {property.price}
                    </span>
                    {property.old_price && (
                      <span className="text-base text-muted-foreground/60 line-through">
                        Was {property.old_price}
                      </span>
                    )}
                  </div>
                </div>
                {property.old_price && (
                  <div className="rounded bg-primary px-3.5 py-2 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                    Save on Promo
                  </div>
                )}
              </div>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { val: property.size, key: "Size", icon: Ruler },
                { val: property.status, key: "Status", icon: BadgeCheck },
                { val: "48hrs", key: "Allocation", icon: Clock },
              ].map((s) => (
                <div key={s.key} className="relative rounded-xl border border-border bg-card/40 p-5 text-center backdrop-blur-sm transition-all hover:border-primary/20">
                  <div className="mx-auto mb-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <s.icon className="size-4" />
                  </div>
                  <div className="font-display text-base font-semibold text-primary sm:text-2xl">
                    {s.val}
                  </div>
                  <div className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/80">
                    {s.key}
                  </div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h4 className="font-heading text-lg font-semibold border-l-2 border-primary pl-3">
                Overview & Potential
              </h4>
              <p className="mt-4 leading-relaxed text-sm text-muted-foreground/90">
                {property.description}
              </p>
            </div>

            {/* Site Inspection Showcases (Exclusive to Golden Mile) */}
            {showGoldenMileMedia && (
              <section className="rounded-2xl border border-primary/20 bg-gradient-to-b from-card/80 to-card/20 p-6 md:p-8 shadow-xl backdrop-blur-md">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-primary">
                      Verified Field Inspection
                    </span>
                    <h4 className="mt-1 font-heading text-2xl font-semibold">
                      Live Inspection Gallery
                    </h4>
                  </div>
                  <div className="rounded-full bg-primary/10 border border-primary/25 px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest text-primary">
                    Verified Land Site
                  </div>
                </div>

                <div className="mb-6">
                  <InspectionGallery images={GOLDEN_MILE_MEDIA.images} propertyName={property.name} />
                </div>

                <div className="relative overflow-hidden rounded-xl border border-border bg-black shadow-2xl">
                  <div className="absolute top-4 left-4 z-10 rounded-full bg-black/60 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur">
                    Inspection Video Walkthrough
                  </div>
                  <video
                    className="aspect-video w-full object-cover"
                    controls
                    preload="metadata"
                  >
                    <source src={GOLDEN_MILE_MEDIA.video} type="video/mp4" />
                  </video>
                </div>
              </section>
            )}

            {/* Document Checklists */}
            {property.docs.length > 0 && (
              <div className="rounded-xl border border-border/80 bg-card/30 p-6 backdrop-blur-sm">
                <h4 className="mb-4 font-heading text-lg font-semibold flex items-center gap-2">
                  <FileCheck className="size-5 text-primary" />
                  Verified Property Documentation
                </h4>
                <p className="mb-4 text-xs text-muted-foreground/80">
                  Secure your investment with verified documentation. These documents have been vetted by our legal department to guarantee safety and clarity.
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {property.docs.map((d) => (
                    <div
                      key={d}
                      className="flex items-center gap-3 rounded-lg border border-border bg-background/40 px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-foreground"
                    >
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Check className="size-3" />
                      </div>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Landmark Grids */}
            {property.landmarks.length > 0 && (
              <div>
                <h4 className="mb-5 font-heading text-lg font-semibold flex items-center gap-2 border-b border-border pb-3">
                  <Landmark className="size-5 text-primary" />
                  Location Highlights & Strategic Landmarks
                </h4>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {property.landmarks.map((l) => (
                    <div
                      key={l.label}
                      className="flex items-center gap-4 rounded-xl border border-border bg-card/20 p-4 transition-all hover:border-primary/20 hover:bg-card/40"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <ContentIcon name={l.icon} className="size-5 text-primary" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-foreground/90">
                        {l.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Aligned next to Gallery starting from the top */}
          <aside className="lg:mt-0 mt-8">
            <div className="sticky top-28 rounded-2xl border border-primary/20 bg-gradient-to-b from-card to-card/60 p-6 md:p-8 shadow-2xl backdrop-blur-md">
              <h3 className="font-heading text-2xl font-semibold text-foreground">
                Make an Enquiry
              </h3>
              <p className="mb-6 mt-2 text-xs leading-relaxed text-muted-foreground/80">
                Schedule a private site inspection or request detailed pricing plans for <span className="text-primary font-semibold">{property.name}</span>.
              </p>
              <InquiryForm propertyName={property.name} />
            </div>
          </aside>

        </div>
      </Container>
    </div>
  );
}
