import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { Container } from "@/components/site/primitives";
import { ContentIcon } from "@/components/site/content-icon";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { getPropertyBySlug } from "@/lib/queries";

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

  const [main, second, third] = property.images;

  return (
    <div className="pt-24">
      <Container>
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
          <Link href="/" className="text-primary hover:underline">
            Home
          </Link>
          /
          <Link href="/properties" className="text-primary hover:underline">
            Properties
          </Link>
          / {property.name}
        </div>

        {/* Gallery */}
        <div className="grid h-[484px] grid-cols-1 gap-1 overflow-hidden rounded-md md:grid-cols-3 md:grid-rows-2">
          <div className="relative md:col-span-2 md:row-span-2">
            {main && (
              <Image
                src={main}
                alt={property.name}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
                priority
              />
            )}
          </div>
          {[second, third].map((src, i) =>
            src ? (
              <div key={i} className="relative hidden md:block">
                <Image
                  src={src}
                  alt={`${property.name} ${i + 2}`}
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
            ) : null,
          )}
        </div>

        {/* Content */}
        <div className="grid gap-12 py-12 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-primary">
              {property.cat_label}
            </div>
            <h1 className="mt-1 font-heading text-4xl font-semibold">
              {property.name}
            </h1>
            <div className="mt-2 flex items-center gap-1.5 text-primary">
              <MapPin className="size-4" />
              {property.location}
            </div>

            <div className="mt-6 flex items-center gap-5 rounded-md border border-primary/20 bg-card p-6">
              <div>
                <div className="font-display text-4xl text-primary">
                  {property.price}
                </div>
                {property.old_price && (
                  <div className="text-sm text-muted-foreground line-through">
                    Was {property.old_price}
                  </div>
                )}
              </div>
              {property.old_price && (
                <span className="ml-auto rounded-sm bg-primary px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
                  Promo Price
                </span>
              )}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-0.5">
              {[
                { val: property.size, key: "Size" },
                { val: property.status, key: "Status" },
                { val: "48hrs", key: "Allocation" },
              ].map((s) => (
                <div key={s.key} className="bg-card p-5 text-center">
                  <div className="font-display text-2xl text-primary">
                    {s.val}
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                    {s.key}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 leading-relaxed text-muted-foreground">
              {property.description}
            </p>

            {property.docs.length > 0 && (
              <div className="mt-8">
                <h4 className="mb-4 font-heading text-xl font-semibold">
                  Available Documents
                </h4>
                <div className="flex flex-wrap gap-2">
                  {property.docs.map((d) => (
                    <span
                      key={d}
                      className="rounded-sm border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {property.landmarks.length > 0 && (
              <div className="mt-8">
                <h4 className="mb-4 font-heading text-xl font-semibold">
                  Nearby Landmarks
                </h4>
                <ul>
                  {property.landmarks.map((l) => (
                    <li
                      key={l.label}
                      className="flex items-center gap-3 border-b border-border py-2.5 text-sm text-foreground/75"
                    >
                      <ContentIcon name={l.icon} className="size-4 text-primary" />
                      {l.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside>
            <div className="sticky top-24 rounded-md border border-primary/20 bg-card p-8">
              <h3 className="font-heading text-2xl font-semibold">
                Make an Enquiry
              </h3>
              <p className="mb-6 mt-1.5 text-sm text-muted-foreground">
                Interested in this property? Contact us now for a site
                inspection.
              </p>
              <InquiryForm propertyName={property.name} />
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

