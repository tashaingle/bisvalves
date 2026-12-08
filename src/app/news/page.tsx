import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FinalCTA } from "@/components/FinalCTA";
import { Arrow } from "@/components/Arrow";
import { PostMeta } from "@/components/PostMeta";
import { readingMinutes, sortedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "News & Insights",
  description:
    "Technical guides, quality notes and news from BiS Valves, a UK manufacturer of high-pressure stainless steel valves.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  const [lead, ...rest] = sortedPosts;

  return (
    <>
      <PageHero
        kicker="News & insights"
        title="From the engineering floor"
        lede="Technical guides, quality notes and news from the team that designs, machines and tests every BiS valve."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-10 md:py-20">
          {lead && (
            <Link
              href={`/news/${lead.slug}`}
              className="group grid gap-8 border-b border-rule pb-14 md:pb-20 lg:grid-cols-12 lg:items-center lg:gap-14"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f2f3f1] lg:col-span-7">
                <Image
                  src={lead.image}
                  alt={lead.imageAlt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="object-contain p-[8%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="lg:col-span-5">
                <PostMeta tag={lead.tag} date={lead.date} minutes={readingMinutes(lead)} />
                <h2 className="mt-4 font-display text-3xl leading-tight font-semibold text-ink group-hover:text-brass-bright md:text-4xl">
                  {lead.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-night/70">{lead.excerpt}</p>
                <span className="link-arrow mt-6">
                  Read the article
                  <Arrow />
                </span>
              </div>
            </Link>
          )}

          <div className="mt-14 grid gap-x-8 gap-y-14 md:mt-20 md:grid-cols-2">
            {rest.map((post) => (
              <Link key={post.slug} href={`/news/${post.slug}`} className="group">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#f2f3f1]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 768px) 620px, 100vw"
                    className="object-contain p-[8%] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-6">
                  <PostMeta tag={post.tag} date={post.date} minutes={readingMinutes(post)} />
                  <h2 className="mt-3 font-display text-2xl leading-tight font-semibold text-ink group-hover:text-brass-bright">
                    {post.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-night/70">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
