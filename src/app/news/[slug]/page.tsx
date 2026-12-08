import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { FinalCTA } from "@/components/FinalCTA";
import { Arrow } from "@/components/Arrow";
import { PostMeta } from "@/components/PostMeta";
import { getPost, posts, readingMinutes, sortedPosts, type Block } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [post.image],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const others = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${site.url}${post.image}`,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.legal, url: site.url },
    publisher: { "@type": "Organization", name: site.legal, url: site.url },
    mainEntityOfPage: `${site.url}/news/${post.slug}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero kicker={post.tag} title={post.title} lede={post.excerpt} />

      <div className="bg-white">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <nav aria-label="Breadcrumb" className="text-[14px] text-night/55">
                <Link href="/news" className="hover:text-brass-bright">
                  News &amp; insights
                </Link>
              </nav>
              <div className="mt-4">
                <PostMeta tag={post.tag} date={post.date} minutes={readingMinutes(post)} />
              </div>
              <div className="mt-8 hidden border-t border-rule pt-6 lg:block">
                <p className="text-[13px] font-medium text-night/50">Related</p>
                <ul className="mt-3 space-y-2">
                  {post.related.map((r) => (
                    <li key={r.href + r.label}>
                      <Link href={r.href} className="text-[15px] text-brass-bright hover:underline">
                        {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#f2f3f1]">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                preload
                sizes="(min-width: 1024px) 860px, 100vw"
                className="object-contain p-[6%]"
              />
            </div>

            <div className="mt-10 max-w-[68ch]">
              {post.body.map((block, i) => (
                <PostBlock key={i} block={block} />
              ))}
            </div>

            <div className="mt-12 max-w-[68ch] rounded-2xl border border-rule p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold text-ink">Talk to an engineer</h2>
              <p className="mt-2 text-night/70">
                Send us your application details and we will recommend a standard valve, a
                modified one or a new design.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${post.title}`)}`}
                  className="btn btn-primary"
                >
                  Email us
                  <Arrow />
                </a>
                <a href={site.phoneHref} className="btn btn-secondary tabular-nums">
                  {site.phone}
                </a>
              </div>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 lg:hidden">
              {post.related.map((r) => (
                <li key={r.href + r.label}>
                  <Link href={r.href} className="link-arrow">
                    {r.label}
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section className="border-t border-rule bg-white">
          <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-semibold text-ink">More articles</h2>
              <Link href="/news" className="link-arrow">
                All news &amp; insights
                <Arrow />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  href={`/news/${p.slug}`}
                  className="group rounded-xl border border-rule p-6 transition-colors hover:border-brass-bright md:p-8"
                >
                  <PostMeta tag={p.tag} date={p.date} minutes={readingMinutes(p)} />
                  <p className="mt-3 font-display text-xl font-semibold text-ink group-hover:text-brass-bright">
                    {p.title}
                  </p>
                  <p className="mt-2 text-[15px] text-night/65">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCTA />
    </article>
  );
}

function PostBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-10 font-display text-2xl font-semibold text-ink first:mt-0 md:text-[1.7rem]">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul className="mt-5 space-y-3 text-[17px] leading-relaxed text-night/80">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
              {item}
            </li>
          ))}
        </ul>
      );
    default:
      return <p className="mt-5 text-[17px] leading-relaxed text-night/80 first:mt-0">{block.text}</p>;
  }
}
