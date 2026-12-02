import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-24 text-center">
      <span className="inline-flex items-center rounded-full bg-[#e6f4f5] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#097883]">
        404 — Page Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-base text-slate-600">
        The link you followed may be outdated. Return to Vape Shop Jaipur to
        browse authentic vapes, pod systems, and Jaipur delivery zones.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#097883] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#065860]"
      >
        Back to Homepage
      </Link>
    </main>
  );
}
