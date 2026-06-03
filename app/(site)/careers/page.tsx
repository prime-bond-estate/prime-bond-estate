import Link from "next/link";
import {
  Container,
  PageHero,
  SectionTitle,
  Tag,
} from "@/components/site/primitives";
import { ApplyButton, OpenApplicationForm } from "@/components/forms/careers";
import { JOBS } from "@/lib/content";

export const metadata = {
  title: "Careers",
  description: "Be part of Nigeria's most trusted real estate brand.",
};

const Breadcrumb = (
  <div className="mb-4 flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
    <Link href="/" className="text-primary hover:underline">
      Home
    </Link>
    / Careers
  </div>
);

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Join Our"
        highlight="Team"
        subtitle="Be part of Nigeria's most trusted real estate brand"
        breadcrumb={Breadcrumb}
      />
      <Container className="py-16">
        <div className="max-w-2xl py-6">
          <Tag>Work With Us</Tag>
          <SectionTitle className="mb-5">
            Build Your Career
            <br />
            at Prime Bond
          </SectionTitle>
          <p className="leading-relaxed text-muted-foreground">
            At Prime Bond Estates, we believe our team is our greatest asset.
            We&apos;re always looking for driven, passionate professionals who
            want to shape Nigeria&apos;s real estate landscape. We offer
            competitive commissions, training, and a culture built on
            excellence.
          </p>
        </div>

        <div className="space-y-4 py-10">
          {JOBS.map((job) => (
            <div
              key={job.title}
              className="flex flex-wrap items-center justify-between gap-6 rounded-md border border-border bg-card px-8 py-7 transition-colors hover:border-primary/30"
            >
              <div>
                <div className="mb-1.5 font-heading text-xl font-semibold">
                  {job.title}
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <ApplyButton role={job.title} />
            </div>
          ))}
        </div>

        <div className="mb-20 grid items-center gap-8 rounded-md border border-primary/15 bg-card p-11 lg:grid-cols-2">
          <div>
            <Tag>Open Application</Tag>
            <h3 className="mb-3 font-heading text-3xl font-semibold">
              Don&apos;t See Your Role?
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              We&apos;re always interested in talented people. Send us your CV
              and tell us how you can add value to Prime Bond Estates.
            </p>
          </div>
          <OpenApplicationForm />
        </div>
      </Container>
    </>
  );
}

