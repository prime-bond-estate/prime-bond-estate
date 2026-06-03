import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Clock3,
  Mail,
  Map,
  MapPin,
  Phone,
} from "lucide-react";
import { Container, PageHero } from "@/components/site/primitives";
import { ContactForm } from "@/components/forms/contact-form";
import { COMPANY } from "@/lib/content";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Prime Bond Estates Limited.",
};

const Breadcrumb = (
  <div className="mb-4 flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
    <Link href="/" className="text-primary hover:underline">
      Home
    </Link>
    / Contact
  </div>
);

const details = [
  { icon: MapPin, label: "Office Address", value: COMPANY.address },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: `${COMPANY.account} (Fidelity Bank)`,
  },
  { icon: Mail, label: "Email", value: COMPANY.email },
  {
    icon: Clock3,
    label: "Working Hours",
    value: "Monday – Saturday: 8am – 6pm · Sunday: By appointment",
  },
  {
    icon: Banknote,
    label: "Bank Account",
    value: `Prime Bond Estates Limited · ${COMPANY.bank}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get In"
        highlight="Touch"
        subtitle="We'd love to hear from you"
        breadcrumb={Breadcrumb}
      />
      <Container className="py-20">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 font-heading text-4xl font-semibold">
              Let&apos;s Build Your Future Together
            </h2>
            <p className="mb-9 leading-relaxed text-muted-foreground">
              Whether you&apos;re a first-time buyer, seasoned investor, or just
              curious about our properties — we&apos;re happy to assist. Our team
              is available 6 days a week.
            </p>
            <ul>
              {details.map((d) => {
                const Icon = d.icon;
                return (
                  <li
                    key={d.label}
                    className="flex items-start gap-4 border-b border-border py-4 text-sm text-foreground/80"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-base text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <strong className="block text-[11px] uppercase tracking-wider text-primary">
                        {d.label}
                      </strong>
                      {d.value}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-md border border-primary/15 bg-card p-6 sm:p-11">
            <h3 className="font-heading text-3xl font-semibold">
              Send a Message
            </h3>
            <p className="mb-7 mt-1.5 text-sm text-muted-foreground">
              Fill out the form and our team will get back to you within 24
              hours.
            </p>
            <ContactForm />
          </div>
        </div>

        <div className="mt-16">
          <h3 className="mb-5 font-heading text-2xl font-semibold">
            Find Our Office
          </h3>
          <div className="flex h-[420px] flex-col items-center justify-center rounded-md border border-border bg-card text-center text-muted-foreground">
            <Map className="mb-4 size-14 text-primary" />
            <p className="mb-2 text-base font-semibold text-foreground">
              Jane Haret Mall, Sangotedo, Lagos
            </p>
            <p>Opposite Arowolo Filling Station, Ogidan</p>
            <a
              href={COMPANY.mapQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
            >
              Open in Google Maps <ArrowRight className="ml-2 size-4" />
            </a>
          </div>
        </div>
      </Container>
    </>
  );
}

