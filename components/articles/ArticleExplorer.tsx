"use client";

import { useState } from "react";
import ArticleCard from "@/components/articles/ArticleCard";
import type { ArticleCategory, ArticleCategoryId, ArticleSummary } from "@/data/articles/types";
import { cn } from "@/lib/cn";

interface ArticleExplorerProps {
  articles: ArticleSummary[];
  /** Only categories that contain at least one article. */
  categories: ArticleCategory[];
}

type Filter = ArticleCategoryId | "all";

/**
 * Category filters and article grid. Filtering happens entirely in the
 * browser; the server renders the full list, so all articles remain
 * available without JavaScript.
 */
export default function ArticleExplorer({ articles, categories }: ArticleExplorerProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? articles : articles.filter((article) => article.category === filter);

  const options: Array<{ id: Filter; label: string; count: number }> = [
    { id: "all", label: "All Articles", count: articles.length },
    ...categories.map((category) => ({
      id: category.id,
      label: category.label,
      count: articles.filter((article) => article.category === category.id).length,
    })),
  ];

  return (
    <section aria-labelledby="all-articles-heading" className="bg-white py-16 md:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-8 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Browse by Topic</p>
            <h2 id="all-articles-heading" className="heading-section mt-5">
              All articles
            </h2>
          </div>

          <div role="group" aria-label="Filter articles by category" className="-mx-1 flex flex-wrap gap-2">
            {options.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.id)}
                  className={cn(
                    "inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border px-4 text-[14px] transition-colors duration-300",
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-line bg-white text-ink/80 hover:border-navy/50 hover:text-navy",
                  )}
                >
                  {option.label}
                  <span className={cn("text-[12px]", active ? "text-gold-light" : "text-muted")}>{option.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p aria-live="polite" className="mt-6 text-[14px] text-muted">
          Showing {visible.length} {visible.length === 1 ? "article" : "articles"}
          {filter === "all" ? "" : ` in ${options.find((option) => option.id === filter)?.label}`}
        </p>

        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
