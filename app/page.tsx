import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { btn, ScrollRow, SectionHeading } from "@/components/ui";
import { posts } from "@/lib/blog";
import { countries, experiences, homepageExperiences, type Experience } from "@/lib/catalog";
import { reviews, reviewsUrl, whyTravelWithUs } from "@/lib/content";
import { findImage } from "@/lib/images";
import { adventureSlugs, featuredPackages, formatDuration, pickPackages, spiritualSlugs } from "@/lib/packages";
import { getPackageCover } from "@/lib/photos";

/**
 * Homepage, in the agreed order:
 *  1 Header (layout) · 2 Hero · 3 Experiences · 4 Destinations · 5 Featured Journeys
 *  6 Why Travel With Us · 7 Religious & Spiritual · 8 Adventure · 9 Guest Reviews
 *  10 Blog & Inspiration · 11 Final call to action · 12 Footer (layout)
 */
export default function HomePage() {
  const homeExperiences = homepageExperiences
    .map((slug) => experiences.find((e) => e.slug === slug))
    .filter((e): e is Experience => Boolean(e));

  return (
    <>
      {/* 2. Hero */}
      <section className="bg-forest text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pt-14 pb-16 lg:grid-cols-[1fr_1.05fr] lg:pt-20 lg:pb-24">
          <div className="flex flex-col gap-5">
            <span className="text-[13px] font-semibold tracking-[0.14em] text-gold uppercase">
              Discover the Himalayas &amp; Beyond
            </span>
            <h1 className="font-display text-5xl leading-[1.04] font-extrabold tracking-tight sm:text-6xl">
              Explore. Experience. Discover.
            </h1>
            <p className="text-2xl leading-snug text-white/95 sm:text-[28px]">
              Your Journey Through the Himalayas Begins Here.
            </p>
            <p className="max-w-[560px] text-lg leading-relaxed text-white/75">
              Explore Nepal, Bhutan, Tibet and India through trekking, cultural journeys, spiritual experiences and
              adventure.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a href="#experiences" className={btn.sand}>
                Explore Experiences <ArrowRightIcon size={18} />
              </a>
              <Link href="/contact#enquiry" className={btn.outlineLight}>
                Plan Your Journey
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-forest-dark shadow-2xl shadow-black/30 lg:aspect-[5/4]">
            <Photo
              src={findImage("hero")}
              art={{ shape: "A", palette: "sunrise" }}
              alt="Himalayan peaks glowing at sunrise above the clouds"
              sizes="(max-width: 1024px) 100vw, 620px"
              preload
            />
          </div>
        </div>
      </section>

      {/* 3. Explore our experiences */}
      <section id="experiences" className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-20 pb-10">
        <SectionHeading
          eyebrow="What would you like to do?"
          title="Explore Our Experiences"
          link={{ label: "All experiences", href: "/experiences" }}
        />
        <ul className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3">
          {homeExperiences.map((e) => (
            <li key={e.slug}>
              <Link href={`/experiences/${e.slug}`} className="group flex flex-col gap-3 text-navy hover:text-navy">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-slate-200">
                  <Photo
                    src={findImage(e.image)}
                    art={e.art}
                    sizes="(max-width: 1024px) 50vw, 400px"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-display text-xl font-bold group-hover:text-saffron sm:text-2xl">{e.name}</span>
                  <span className="text-[15px] text-muted">{e.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Explore our destinations */}
      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14">
        <SectionHeading
          eyebrow="Where would you like to go?"
          title="Explore Our Destinations"
          link={{ label: "All destinations", href: "/destinations" }}
        />
        <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {countries.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/destinations/${c.slug}`}
                className="group relative flex aspect-[3/4] items-end overflow-hidden rounded-[18px] bg-slate-300 text-white hover:text-white sm:aspect-[4/5]"
              >
                <Photo
                  src={findImage(c.image)}
                  art={c.art}
                  sizes="(max-width: 1024px) 50vw, 300px"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="relative flex flex-col gap-1 p-5">
                  <span className="font-display text-2xl font-extrabold">{c.name}</span>
                  <span className="hidden text-sm text-white/85 sm:block">{c.tagline}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Featured journeys */}
      <section className="bg-sand-light/50 py-18">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
          <SectionHeading
            eyebrow="Popular packages"
            title="Featured Journeys"
            text="Our most-loved trips, ready to book as they are or to tailor to your dates."
          />
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredPackages.map((p) => (
              <li key={p.slug}>
                <PackageCard pkg={p} coverSrc={getPackageCover(p)} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Why travel with us */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-slate-200">
          <Photo
            src={findImage("why-us")}
            art={{ shape: "B", palette: "annapurna" }}
            alt="A local guide talking with trekkers on a village trail"
            sizes="(max-width: 1024px) 100vw, 600px"
          />
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Build trust" title="Why Travel With Us?" />
          <ul className="grid gap-5 sm:grid-cols-2">
            {whyTravelWithUs.map((w) => (
              <li key={w.title} className="flex gap-3">
                <span className="flex size-8 flex-none items-center justify-center rounded-full bg-forest text-gold">
                  <CheckIcon size={16} />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-semibold">{w.title}</span>
                  <span className="text-sm leading-relaxed text-body">{w.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div>
            <Link href="/about" className={btn.outlineDark}>
              More about us
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Religious & spiritual journeys */}
      <section className="bg-forest py-18 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
          <SectionHeading
            light
            eyebrow="Speciality tours"
            title="Religious & Spiritual Journeys"
            text="Discover sacred destinations and spiritual heritage across the Himalayas."
            link={{ label: "Explore Pilgrimage Tours", href: "/experiences/pilgrimage" }}
          />
          <ScrollRow label="Spiritual journeys">
            {pickPackages(spiritualSlugs).map((p) => (
              <li key={p.slug} className="w-[78%] flex-none snap-start sm:w-[45%] lg:w-[31%]">
                <Link href={`/packages/${p.slug}`} className="group flex flex-col gap-3 text-white hover:text-white">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-forest-dark">
                    <Photo
                      src={getPackageCover(p)}
                      art={p.art}
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 45vw, 400px"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="font-display text-xl font-bold group-hover:text-gold">{p.title}</span>
                  <span className="text-sm text-white/70">
                    {formatDuration(p.days)} · {p.region}
                  </span>
                </Link>
              </li>
            ))}
          </ScrollRow>
        </div>
      </section>

      {/* 8. Adventure beyond trekking */}
      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-18">
        <SectionHeading
          eyebrow="Additional experiences"
          title="Adventure Beyond Trekking"
          text="Explore more ways to experience the Himalayas."
          link={{ label: "All adventure activities", href: "/experiences/adventure" }}
        />
        <ScrollRow label="Adventure activities">
          {pickPackages(adventureSlugs).map((p) => (
            <li key={p.slug} className="w-[78%] flex-none snap-start sm:w-[45%] lg:w-[31%]">
              <Link href={`/packages/${p.slug}`} className="group flex flex-col gap-3 text-navy hover:text-navy">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-slate-200">
                  <Photo
                    src={getPackageCover(p)}
                    art={p.art}
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 45vw, 400px"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="font-display text-xl font-bold group-hover:text-saffron">{p.title}</span>
                <span className="text-sm text-muted">
                  {formatDuration(p.days)} · {p.region}
                </span>
              </Link>
            </li>
          ))}
        </ScrollRow>
      </section>

      {/* 9. Guest reviews */}
      <section className="bg-sand-light/50 py-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Social proof"
              title="Travel With Confidence"
              text="Guest stories, traveller photographs and genuine customer reviews."
              link={reviewsUrl ? { label: "Read more reviews", href: reviewsUrl } : undefined}
            />
            <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-slate-200">
              <Photo
                src={findImage("reviews-group")}
                art={{ shape: "B", palette: "annapurna" }}
                alt="A happy group of trekkers in front of the Annapurna range"
                sizes="(max-width: 1024px) 100vw, 520px"
              />
            </div>
          </div>
          <ul className="flex flex-col gap-4">
            {reviews.map((r, i) => (
              <li key={i} className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-6">
                <span className="text-lg tracking-widest text-saffron" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <blockquote className="text-[16px] leading-relaxed text-navy">“{r.text}”</blockquote>
                <span className="text-sm text-muted">
                  <strong className="text-navy">{r.name}</strong>, {r.country} · {r.trip}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Travel inspiration & guides */}
      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-18">
        <SectionHeading
          eyebrow="Travel blog"
          title="Travel Inspiration & Guides"
          link={{ label: "Visit the blog", href: "/blog" }}
        />
        <ScrollRow label="Latest articles">
          {posts.slice(0, 6).map((post) => (
            <li key={post.slug} className="w-[78%] flex-none snap-start sm:w-[45%] lg:w-[31%]">
              <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-3 text-navy hover:text-navy">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-slate-200">
                  <Photo
                    src={findImage(post.image)}
                    art={post.art}
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 45vw, 400px"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="text-xs font-semibold tracking-[0.1em] text-saffron uppercase">{post.category}</span>
                <span className="font-display text-xl leading-snug font-bold group-hover:text-saffron">{post.title}</span>
                <span className="text-sm leading-relaxed text-muted">{post.excerpt}</span>
              </Link>
            </li>
          ))}
        </ScrollRow>
      </section>

      {/* 11. Final call to action */}
      <section className="px-6 pb-20">
        <div className="relative mx-auto flex min-h-[420px] max-w-7xl items-end overflow-hidden rounded-[24px] bg-forest-dark">
          <Photo
            src={findImage("cta-sunset")}
            art={{ shape: "A", palette: "sunrise" }}
            sizes="(max-width: 1280px) 100vw, 1232px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          <div className="relative flex max-w-2xl flex-col gap-4 p-8 text-white sm:p-12">
            <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              Your Himalayan Journey Starts Here.
            </h2>
            <p className="text-lg text-white/85">Tell us where you want to go. We&apos;ll help you plan your journey.</p>
            <div>
              <Link href="/contact#enquiry" className={`${btn.sand} tracking-wide uppercase`}>
                Plan Your Journey
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
