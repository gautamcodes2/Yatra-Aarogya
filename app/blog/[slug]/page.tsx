import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryBand } from "@/components/EnquiryBand";
import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { Breadcrumbs } from "@/components/ui";
import { getPost, posts } from "@/lib/blog";
import { findImage } from "@/lib/images";
import { pickPackages } from "@/lib/packages";
import { getPackageCover } from "@/lib/photos";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = pickPackages(post.related ?? []);

  return (
    <article className="pb-18">
      <header className="mx-auto flex max-w-3xl flex-col gap-4 px-6 pt-8">
        <Breadcrumbs items={[{ label: "Travel Blog", href: "/blog" }, { label: post.category }]} />
        <span className="text-xs font-semibold tracking-[0.12em] text-saffron uppercase">{post.category}</span>
        <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">{post.title}</h1>
        <p className="text-lg leading-relaxed text-body">{post.excerpt}</p>
        <span className="text-sm text-muted">{post.readMinutes} min read</span>
      </header>
      <div className="mx-auto max-w-5xl px-6 pt-8">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[20px] bg-slate-200">
          <Photo src={findImage(post.image)} art={post.art} alt="" sizes="(max-width: 1024px) 100vw, 1000px" preload />
        </div>
      </div>
      <div className="mx-auto flex max-w-3xl flex-col gap-5 px-6 pt-10 text-[17px] leading-[1.75] text-slate-800">
        {post.body.map((para, i) =>
          para.startsWith("## ") ? (
            <h2 key={i} className="pt-4 font-display text-2xl font-bold text-navy">
              {para.slice(3)}
            </h2>
          ) : (
            <p key={i}>{para}</p>
          ),
        )}
      </div>
      {related.length > 0 && (
        <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pt-16">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Journeys mentioned in this guide</h2>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <PackageCard pkg={p} coverSrc={getPackageCover(p)} />
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="mx-auto max-w-7xl px-6 pt-16">
        <EnquiryBand />
      </div>
    </article>
  );
}
