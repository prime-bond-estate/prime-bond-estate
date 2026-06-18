import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Flame,
  Search,
  Star,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContentIcon } from "@/components/site/content-icon";
import { Container, SectionTitle, Tag } from "@/components/site/primitives";
import { FadeIn, Stagger, StaggerItem } from "@/components/site/motion";
import { Marquee } from "@/components/site/marquee";
import { Countdown } from "@/components/site/countdown";
import { PropertyCard } from "@/components/property/property-card";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { getFeaturedProperties } from "@/lib/queries";
import {
  GOLDEN_MILE_MEDIA,
  HERO_STATS,
  HOME_SERVICES,
  PROMO_DEADLINE,
  TESTIMONIALS,
} from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = await getFeaturedProperties();

  return (
    <>
      {/* HERO */}
      <section className="hero-grain relative flex min-h-[100svh] items-center overflow-hidden pt-24">
        <div className="animate-hero-zoom absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80')] bg-cover bg-center" />
        <div className="hero-scrim absolute inset-0" />
        <Container className="relative z-10 w-full py-16">
          <FadeIn className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-3">
              <span className="h-px w-10 bg-primary/60" />
              <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-primary">
                <Award className="size-3.5" />
                Nigeria&apos;s Premium Real Estate Company
              </span>
            </div>
            <h1 className="text-hero font-heading font-bold text-foreground">
              Prime Land.
              <br />
              Prime Future.
              <br />
              <em className="font-light italic text-primary">Prime Bond.</em>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-foreground/70 sm:text-lg">
              Secure investments in high-value properties across Lagos and Ogun
              State — fast allocation, genuine documentation, and absolute peace
              of mind.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button
                className="h-12 px-8 text-xs uppercase tracking-wider"
                render={<Link href="/properties" />}
              >
                Explore Properties <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="h-12 border-primary/70 px-8 text-xs uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground"
                render={<Link href="/contact" />}
              >
                Book Inspection
              </Button>
            </div>
            <Stagger className="mt-14 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-8 border-t border-primary/20 pt-8 sm:grid-cols-4">
              {HERO_STATS.map((s) => (
                <StaggerItem key={s.label}>
                  <div className="font-display text-4xl tabular-nums text-primary sm:text-5xl">
                    {s.num}
                  </div>
                  <div className="mt-2 text-[11px] uppercase tracking-[0.18em] text-foreground/55">
                    {s.label}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </FadeIn>
        </Container>
        <div className="absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex">
          <span className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-foreground/40">
            Scroll
            <ChevronDown className="size-4 animate-bounce text-primary/70" />
          </span>
        </div>
      </section>

      <Marquee />

      {/* SEARCH */}
      <section className="bg-muted py-16">
        <Container>
          <FadeIn className="flex flex-wrap items-end gap-4 rounded-md border border-primary/20 bg-card p-4">
            <div className="flex-1">
              <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-primary">
                Looking for
              </label>
              <p className="text-sm text-muted-foreground">
                Land · Apartments · Duplexes · Commercial · Estates across Lagos
                &amp; Ogun State
              </p>
            </div>
            <Button
              className="h-12 px-8 text-sm uppercase tracking-wider"
              render={<Link href="/properties" />}
            >
              <Search className="size-4" /> Browse Properties
            </Button>
          </FadeIn>
        </Container>
      </section>

      {/* FEATURED */}
      <section className="py-24">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <Tag>Featured Properties</Tag>
              <SectionTitle>
                Prime Investments
                <br />
                Awaiting You
              </SectionTitle>
            </div>
            <Button
              variant="outline"
              className="h-11 border-primary px-6 text-xs uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground"
              render={<Link href="/properties" />}
            >
              View All Properties <ArrowRight className="size-4" />
            </Button>
          </div>
          {featured.length > 0 ? (
            <Stagger className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => (
                <StaggerItem key={p.id}>
                  <PropertyCard property={p} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <p className="text-muted-foreground">
              Properties will appear here once your Supabase database is
              connected and seeded.
            </p>
          )}
        </Container>
      </section>

      {/* ABOUT STRIP */}
      <section className="bg-muted py-24">
        <Container>
          <Stagger className="grid items-center gap-16 lg:grid-cols-2">
            <StaggerItem>
              <div className="relative">
                <div className="relative h-[520px] overflow-hidden rounded-md">
                  <Image
                    src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80"
                    alt="Prime Bond Estates"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 rounded-md bg-primary px-8 py-7">
                  <div className="font-display text-5xl text-primary-foreground">
                    5+
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-primary-foreground/70">
                    Years of Excellence
                  </div>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div>
                <Tag>About Prime Bond</Tag>
                <SectionTitle className="mb-6">
                  We Build Trust.
                  <br />
                  <em className="italic text-primary">We Build Wealth.</em>
                </SectionTitle>
                <p className="mb-5 leading-relaxed text-muted-foreground">
                  Prime Bond Estates Limited is a premium Nigerian real estate
                  firm committed to connecting investors and homeowners with
                  high-value land and property opportunities in Lagos and Ogun
                  State.
                </p>
                <ul className="my-6 space-y-0">
                  {[
                    "Instant Allocation Within 48 Hours",
                    "Free Documentation on Select Properties",
                    "Registered Survey & Deed of Assignment",
                    "C of O In View on All Estates",
                    "Client Satisfaction is Everything",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border-b border-border py-2.5 text-sm text-foreground/75"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  className="h-11 px-6 text-sm uppercase tracking-wider"
                  render={<Link href="/about" />}
                >
                  Learn More About Us <ArrowRight className="size-4" />
                </Button>
              </div>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>

      {/* PROMO BANNER */}
      <section className="border-y border-primary/20 bg-[linear-gradient(135deg,var(--background)_0%,var(--muted)_50%,var(--background)_100%)] py-20 text-center">
        <Container>
          <span className="animate-pulse-soft mb-5 inline-block rounded-sm bg-[#c0392b] px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-foreground">
            <Flame className="mr-2 inline size-4" />
            Limited Time Offer - Ileya Mega Promo 2026
          </span>
          <h2 className="font-display text-5xl tracking-wide text-primary sm:text-7xl">
            Golden Mile Estate
          </h2>
          <p className="mb-6 font-heading text-xl italic text-muted-foreground">
            Àgbègbè Wúrà – The Land of Gold &amp; Endless Opportunities
          </p>
          <div className="mb-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <span className="text-xl text-muted-foreground line-through">
              ₦6.5M
            </span>
            <span className="font-display text-5xl text-primary">₦5M</span>
            <span className="self-end pb-2 text-sm text-muted-foreground">
              per 500 SQM plot
            </span>
          </div>
          <div className="mb-9">
            <Countdown deadline={PROMO_DEADLINE} />
          </div>
          <div className="mx-auto mb-9 grid max-w-4xl gap-2 sm:grid-cols-3">
            {GOLDEN_MILE_MEDIA.images.map((src, index) => (
              <div
                key={src}
                className="relative aspect-[16/10] overflow-hidden rounded-md border border-primary/20"
              >
                <Image
                  src={src}
                  alt={`Golden Mile Estate site inspection ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <Button
            className="h-12 px-10 text-sm uppercase tracking-wider"
            render={<Link href="/properties/golden-mile" />}
          >
            View Estate Details <ArrowRight className="size-4" />
          </Button>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="bg-muted py-24">
        <Container>
          <div className="mx-auto mb-14 max-w-xl text-center">
            <Tag>What We Offer</Tag>
            <SectionTitle>Comprehensive Real Estate Services</SectionTitle>
          </div>
          <Stagger className="grid gap-0.5 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES.map((s) => (
              <StaggerItem key={s.name}>
                <div className="group relative overflow-hidden bg-card p-10 transition-colors hover:bg-secondary">
                  <ContentIcon name={s.icon} className="mb-5 size-10 text-primary" />
                  <h3 className="mb-3 font-heading text-xl font-semibold">
                    {s.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                  <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform group-hover:scale-x-100" />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <Container>
          <div className="mx-auto mb-14 max-w-xl text-center">
            <Tag>Client Testimonials</Tag>
            <SectionTitle>What Our Clients Say</SectionTitle>
          </div>
          <Stagger className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.name}>
                <div className="relative rounded-md border border-border bg-card p-9">
                  <span className="absolute right-6 top-4 font-heading text-7xl text-primary/20">
                    &quot;
                  </span>
                  <div className="mb-3.5 flex gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mb-6 text-[15px] italic leading-relaxed text-foreground/75">
                    {t.text}
                  </p>
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-11 items-center justify-center rounded-full border-2 border-primary bg-primary/10 text-primary">
                      <UserRound className="size-6" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold">{t.name}</div>
                      <div className="mt-0.5 text-xs text-primary">{t.role}</div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-card py-20">
        <Container className="flex flex-wrap items-center justify-between gap-10">
          <div>
            <h3 className="font-heading text-4xl font-semibold">
              Stay Ahead of the Market
            </h3>
            <p className="mt-2 text-muted-foreground">
              Get exclusive property listings, investment tips and promo alerts
              directly in your inbox.
            </p>
          </div>
          <NewsletterForm />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-muted to-background py-28 text-center">
        <Container>
          <Tag>Ready to Invest?</Tag>
          <SectionTitle className="mb-5">
            Your Dream Investment
            <br />
            <em className="italic text-primary">Starts Today.</em>
          </SectionTitle>
          <p className="mx-auto mb-10 max-w-md text-muted-foreground">
            Join over 300 satisfied investors who trust Prime Bond Estates for
            secure, high-value real estate investments.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Button
              className="h-12 px-10 text-sm uppercase tracking-wider"
              render={<Link href="/properties" />}
            >
              Browse Properties
            </Button>
            <Button
              variant="outline"
              className="h-12 border-primary px-8 text-sm uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground"
              render={<Link href="/contact" />}
            >
              Contact Us
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
