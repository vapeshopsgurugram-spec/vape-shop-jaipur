"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import { blogPosts, type BlogCategory } from "@/config/pages-data";

const blogCategories: BlogCategory[] = [
  "All",
  "Buying Guides",
  "Device Reviews",
  "Jaipur Delivery",
  "E-Liquids",
];

export function BlogListing() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(
    blogPosts[0]?.id ?? null
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      {/* Filter Bar + Search */}
      <div className="mt-8 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Blog Categories"
          className="flex flex-wrap gap-2"
        >
          {blogCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "border-[#097883] bg-[#097883] text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#097883] hover:text-[#097883]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="w-full md:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search guides
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides..."
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#097883] focus:outline-none focus:ring-2 focus:ring-[#097883]/20"
            />
          </div>
        </div>
      </div>

      {/* Article Cards */}
      {filteredPosts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No guides matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-3 rounded-xl bg-[#097883] px-4 py-2 text-xs font-semibold text-white"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {filteredPosts.map((post) => {
            const isExpanded = expandedId === post.id;
            return (
              <article
                key={post.id}
                className={`rounded-2xl border bg-white p-6 transition ${
                  isExpanded
                    ? "border-[#097883] shadow-sm"
                    : "border-slate-200 hover:border-[#097883]/60"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{post.date}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span>{post.readTime}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span className="font-bold text-[#097883]">
                    {post.category}
                  </span>
                </div>

                <h2 className="mt-2 text-xl font-extrabold text-[#097883] sm:text-2xl">
                  {post.title}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {post.excerpt}
                </p>

                {isExpanded && (
                  <ul className="mt-4 space-y-2 rounded-xl border border-[#097883]/20 bg-[#f2fbfb] p-4">
                    {post.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#097883]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : post.id)
                    }
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#097883] underline-offset-4 hover:underline"
                  >
                    <span>{isExpanded ? "Hide guide" : "Read guide"}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
