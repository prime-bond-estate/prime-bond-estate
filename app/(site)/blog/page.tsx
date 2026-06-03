import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, PageHero } from "@/components/site/primitives";
import { getBlogPosts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog",
  description: "Real estate news, investment tips and market updates.",
};

const Breadcrumb = (
  <div className="mb-4 flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
    <Link href="/" className="text-primary hover:underline">
      Home
    </Link>
    / Blog
  </div>
);

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <PageHero
        title="News &"
        highlight="Insights"
        subtitle="Real estate news, investment tips and market updates"
        breadcrumb={Breadcrumb}
      />
      <Container className="py-16">
        {posts.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-md border border-border bg-card transition-all hover:-translate-y-1.5 hover:border-primary/30"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {post.date}
                    </span>
                  </div>
                  <h2 className="mb-2.5 font-heading text-xl font-semibold leading-tight">
                    {post.title}
                  </h2>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Read More <ArrowRight className="ml-1 inline size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">
            Articles will appear here once your Supabase database is connected
            and seeded.
          </p>
        )}
      </Container>
    </>
  );
}

