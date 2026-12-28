import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-extrabold">We couldn&apos;t find that trail</h1>
      <p className="text-body">The page you were looking for doesn&apos;t exist or has moved.</p>
      <Link
        href="/experiences"
        className="inline-flex min-h-11 items-center rounded-lg bg-navy px-5 font-semibold text-white hover:bg-forest hover:text-white"
      >
        Browse all experiences
      </Link>
    </main>
  );
}
