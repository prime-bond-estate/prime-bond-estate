import Image from "next/image";
import Link from "next/link";
import {
  Container,
  PageHero,
  SectionTitle,
  Tag,
} from "@/components/site/primitives";
import { FadeIn, Stagger, StaggerItem } from "@/components/site/motion";
import { ContentIcon } from "@/components/site/content-icon";
import { TEAM, VALUES } from "@/lib/content";

export const metadata = {
  title: "About Us",
  description: "Nigeria's trusted name in premium real estate investments.",
};

const Breadcrumb = (
  <div className="mb-4 flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
    <Link href="/" className="text-primary hover:underline">
      Home
    </Link>
    / About Us
  </div>
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        highlight="Prime Bond"
        subtitle="Nigeria's trusted name in premium real estate investments"
        breadcrumb={Breadcrumb}
      />

      <Container className="py-20">
        <div className="mb-20 grid items-center gap-16 lg:grid-cols-2">
          <FadeIn>
            <div className="relative h-[500px] overflow-hidden rounded-md">
              <Image
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80"
                alt="About Prime Bond"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div>
              <Tag>Our Story</Tag>
              <SectionTitle className="mb-6">
                Built on Trust, Driven by{" "}
                <em className="italic text-primary">Excellence</em>
              </SectionTitle>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                Prime Bond Estates Limited was founded with a singular vision: to
                make quality real estate investment accessible, transparent, and
                stress-free for every Nigerian — whether at home or in the
                diaspora.
              </p>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                We operate in Lagos and Ogun State, the engine room of Nigeria&apos;s
                economy, and have helped over 300 clients secure genuine land
                titles and grow their wealth through strategic property
                investments.
              </p>
              <p className="mb-8 leading-relaxed text-muted-foreground">
                Our tagline says it all:{" "}
                <strong className="text-primary">
                  Prime Land. Prime Future. Prime Bond.
                </strong>
              </p>
              <div className="flex flex-wrap gap-8">
                {[
                  { num: "300+", label: "Happy Clients" },
                  { num: "500+", label: "Plots Sold" },
                  { num: "5+", label: "Estates" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-4xl text-primary">
                      {s.num}
                    </div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="text-center">
          <Tag>Our Values</Tag>
          <SectionTitle className="mb-12">What Sets Us Apart</SectionTitle>
        </div>
        <Stagger className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <StaggerItem key={v.name}>
              <div className="rounded-md border border-border bg-card p-9 transition-all hover:-translate-y-1 hover:border-primary/30">
                <ContentIcon name={v.icon} className="mb-4 size-9 text-primary" />
                <h3 className="mb-2.5 font-heading text-xl font-semibold">
                  {v.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {v.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="text-center">
          <Tag>Our Team</Tag>
          <SectionTitle className="mb-12">Meet the Experts</SectionTitle>
        </div>
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <StaggerItem key={m.name}>
              <div className="text-center">
                <div className="relative mb-4 h-[280px] overflow-hidden rounded-md border-2 border-primary/20">
                  <Image
                    src={m.img}
                    alt={m.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="font-heading text-lg font-semibold">{m.name}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-primary">
                  {m.role}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </>
  );
}

