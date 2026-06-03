import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container, SectionTitle, Tag } from "@/components/site/primitives";
import { Marquee } from "@/components/site/marquee";
import { Countdown } from "@/components/site/countdown";
import { PropertyCard } from "@/components/property/property-card";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { getFeaturedProperties } from "@/lib/queries";
import {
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
      <section className="relative flex h-screen min-h-[700px] items-center overflow-hidden">
        <div className="animate-hero-zoom absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-background/80" />
        <Container className="relative z-10">
          <div className="animate-fade-up max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-4 py-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-primary">
                🏆 Nigeria&apos;s Premium Real Estate Company
              </span>
            </div>
            <h1 className="font-heading text-6xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
              Prime Land.
              <br />
              <em className="italic text-primary">Prime Future.</em>
              <br />
              Prime Bond.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
              Secure investments in high-value properties across Lagos and Ogun
              State. Fast allocation, genuine documentation, peace of mind.
            </p>
            <div className="mt-10 flex flex-wrap gap-3.5">
              <Button
                className="h-12 px-8 text-sm uppercase tracking-wider"
                render={<Link href="/properties" />}
              >
                Explore Properties →
              </Button>
              <Button
                variant="outline"
                className="h-12 border-primary px-8 text-sm uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground"
                render={<Link href="/contact" />}
              >
                Book Inspection
              </Button>
            </div>
          </div>
        </Container>

        <div className="animate-fade-up-delayed absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 divide-x divide-primary/20 rounded border border-primary/20 bg-background/80 backdrop-blur-xl">
          {HERO_STATS.map((s) => (
            <div key={s.label} className="px-9 py-5 text-center">
              <div className="font-display text-3xl text-primary">{s.num}</div>
              <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Marquee />

      {/* SEARCH */}
      <section className="bg-[#111] py-16">
        <Container>
          <div className="flex flex-wrap items-end gap-4 rounded-md border border-primary/20 bg-card p-4">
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
              🔍 Browse Properties
            </Button>
          </div>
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
              View All Properties →
            </Button>
          </div>
          {featured.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">
              Properties will appear here once your Supabase database is
              connected and seeded.
            </p>
          )}
        </Container>
      </section>

      {/* ABOUT STRIP */}
      <section className="bg-[#111] py-24">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80"
                alt="Prime Bond Estates"
                width={800}
                height={520}
                className="h-[520px] w-full rounded-md object-cover"
              />
              <div className="absolute -bottom-6 -right-6 rounded-md bg-primary px-8 py-7">
                <div className="font-display text-5xl text-primary-foreground">
                  5+
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-primary-foreground/70">
                  Years of Excellence
                </div>
              </div>
            </div>
            <div>
              <Tag>About Prime Bond</Tag>
              <SectionTitle className="mb-6">
                We Build Trust.
                <br />
                <em className="italic text-primary">We Build Wealth.</em>
              </SectionTitle>
              <p className="mb-5 leading-relaxed text-white/65">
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
                    className="flex items-start gap-3 border-b border-white/5 py-2.5 text-sm text-white/75"
                  >
                    <span className="font-bold text-primary">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                className="h-11 px-6 text-sm uppercase tracking-wider"
                render={<Link href="/about" />}
              >
                Learn More About Us →
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* PROMO BANNER */}
      <section className="border-y border-primary/20 bg-[linear-gradient(135deg,#0A0A0A_0%,#1a1200_50%,#0A0A0A_100%)] py-20 text-center">
        <Container>
          <span className="animate-pulse-soft mb-5 inline-block rounded-sm bg-[#c0392b] px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-white">
            🔥 Limited Time Offer – Ileya Mega Promo 2026
          </span>
          <h2 className="font-display text-6xl tracking-wide text-primary sm:text-7xl">
            Golden Mile Estate
          </h2>
          <p className="mb-6 font-heading text-xl italic text-white/70">
            Àgbègbè Wúrà – The Land of Gold &amp; Endless Opportunities
          </p>
          <div className="mb-8 flex flex-wrap items-center justify-center gap-5">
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
          <Button
            className="h-12 px-10 text-sm uppercase tracking-wider"
            render={<Link href="/properties/golden-mile" />}
          >
            View Estate Details →
          </Button>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="bg-[#111] py-24">
        <Container>
          <div className="mx-auto mb-14 max-w-xl text-center">
            <Tag>What We Offer</Tag>
            <SectionTitle>Comprehensive Real Estate Services</SectionTitle>
          </div>
          <div className="grid gap-0.5 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES.map((s) => (
              <div
                key={s.name}
                className="group relative overflow-hidden bg-card p-10 transition-colors hover:bg-secondary"
              >
                <span className="mb-5 block text-4xl">{s.icon}</span>
                <h3 className="mb-3 font-heading text-xl font-semibold">
                  {s.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform group-hover:scale-x-100" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <Container>
          <div className="mx-auto mb-14 max-w-xl text-center">
            <Tag>Client Testimonials</Tag>
            <SectionTitle>What Our Clients Say</SectionTitle>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="relative rounded-md border border-white/5 bg-card p-9"
              >
                <span className="absolute right-6 top-4 font-heading text-7xl text-primary/20">
                  &quot;
                </span>
                <div className="mb-3.5 text-primary">★★★★★</div>
                <p className="mb-6 text-[15px] italic leading-relaxed text-white/75">
                  {t.text}
                </p>
                <div className="flex items-center gap-3.5">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={44}
                    height={44}
                    className="size-11 rounded-full border-2 border-primary object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="mt-0.5 text-xs text-primary">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
      <section className="bg-gradient-to-b from-[#111] to-background py-28 text-center">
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
