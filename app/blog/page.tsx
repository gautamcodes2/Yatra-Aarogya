import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { activeCategories, posts, type BlogPost } from "@/lib/blog";
import { slugify } from "@/lib/catalog";
import { findImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Travel Blog",
  description: "Travel guides, trekking tips and inspiration for Nepal, Bhutan, Tibet and India.",
};

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white text-navy hover:text-navy hover:shadow-xl"
    >
      <span className="relative block aspect-[16/10] overflow-hidden bg-slate-200">
        <Photo
          src={findImage(post.image)}
          art={post.art}
          sizes="(max-width: 768px) 100vw, 400px"
          className="transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-semibold tracking-[0.1em] text-saffron uppercase">{post.category}</span>
        <span className="font-display text-xl leading-snug font-bold group-hover:text-saffron">{post.title}</span>
        <span className="text-sm leading-relaxed text-body">{post.excerpt}</span>
        <span className="mt-auto pt-2 text-xs text-muted">{post.readMinutes} min read</span>
      </span>
    </Link>
  );
}

export default function BlogPage() {
  const categories = activeCategories();
  return (
    <>
      <PageHero
        eyebrow="Travel Blog"
        title="Travel inspiration & guides"
        text="Practical advice and stories from our team on the ground in the Himalayas."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Travel Blog" }]}
      >
        <ul className="mt-2 flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c}>
              <a
                href={`#${slugify(c)}`}
                className="inline-flex min-h-10 items-center rounded-full border border-white/30 bg-white/10 px-4 text-sm text-white hover:bg-white hover:text-navy"
              >
                {c}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 py-14">
        {categories.map((c) => (
          <section key={c} id={slugify(c)} className="flex flex-col gap-5">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{c}</h2>
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts
                .filter((p) => p.category === c)
                .map((p) => (
                  <li key={p.slug}>
                    <PostCard post={p} />
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
