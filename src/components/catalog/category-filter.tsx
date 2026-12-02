"use client";

import Link from "next/link";

type CategoryFilterProps = {
  categories: string[];
  selectedCategory?: string;
  searchQuery?: string;
};

export function CategoryFilter({
  categories,
  selectedCategory,
  searchQuery,
}: CategoryFilterProps) {
  const queryParam = searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : "";
  const allCategoriesHref = searchQuery
    ? `/?q=${encodeURIComponent(searchQuery)}`
    : "/";
  const selectedClassName =
    "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all bg-indigo-600 text-white shadow-sm";
  const unselectedClassName =
    "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all bg-white text-slate-600 hover:bg-slate-100 border border-slate-200";

  return (
    <div className="flex flex-wrap items-center gap-2 py-4">
      {/* Botão para limpar o filtro ("Todos") */}
      {!selectedCategory ? (
        <span aria-current="page" className={selectedClassName}>
          Todos
        </span>
      ) : (
        <Link href={allCategoriesHref} className={unselectedClassName}>
          Todos
        </Link>
      )}

      {/* Botões para cada categoria vinda do MongoDB */}
      {categories.map((category) => {
        const isSelected = selectedCategory === category;
        return isSelected ? (
          <span
            key={category}
            aria-current="page"
            className={selectedClassName}
          >
            {category}
          </span>
        ) : (
          <Link
            key={category}
            href={`/?category=${encodeURIComponent(category)}${queryParam}`}
            className={unselectedClassName}
          >
            {category}
          </Link>
        );
      })}
    </div>
  );
}