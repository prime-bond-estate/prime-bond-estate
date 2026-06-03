import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/primitives";
import { getBlogPostBySlug } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  return {
    title: post?.title ?? "Blog Post",
    description: post?.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="pt-28">
      <Container className="max-w-4xl py-12">
        <Button
          variant="outline"
          className="mb-8 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground"
          render={<Link href="/blog" />}
        >
          <ArrowLeft className="size-4" /> Back to Blog
        </Button>

        <div className="mb-5 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span className="inline-flex items-center gap-2 text-primary">
            <Tag className="size-4" />
            {post.category}
          </span>
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="size-4" />
            {post.date}
          </span>
        </div>

        <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-6xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="relative my-10 aspect-[16/9] overflow-hidden rounded-md">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-6 text-base leading-8 text-muted-foreground">
          <p>
            Real estate decisions need clear information, verified documents,
            and a practical inspection process. Prime Bond helps buyers compare
            locations, confirm title documents, and understand each investment
            before payment.
          </p>
          <p>
            Before you commit, review the survey, deed terms, allocation plan,
            access roads, nearby landmarks, and payment schedule. A strong
            property should make these details available without pressure.
          </p>
          <p>
            Our team can walk you through available estates, documentation, and
            inspection bookings so your next purchase is structured and
            transparent.
          </p>
        </div>
      </Container>
    </article>
  );
}
