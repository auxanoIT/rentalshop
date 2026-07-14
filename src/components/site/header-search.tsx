"use client";

import { ChevronDown, Search } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import type { LaunchProduct } from "@/lib/catalog";
import type { RentalCategoryConfig } from "@/lib/rental-categories";
import { formatNaira } from "@/lib/utils";

type HeaderSearchProps = {
  products: LaunchProduct[];
  categories: RentalCategoryConfig[];
};

const popularSearches = [
  "Core i5 laptop",
  "Core i7 laptop",
  "Bulk laptop rental",
  "Projector rental",
  "Printer rental",
];

function productHref(product: LaunchProduct) {
  return `/equipment/${product.categorySlug}/${product.slug}`;
}

export function HeaderSearch({ products, categories }: HeaderSearchProps) {
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [categorySlug, setCategorySlug] = useState("all");
  const [open, setOpen] = useState(false);

  const selectedCategory = categories.find((category) => category.slug === categorySlug);
  const normalizedQuery = query.trim().toLowerCase();

  const results = useMemo(() => {
    const categorySlugs =
      categorySlug === "all"
        ? []
        : categories.find((category) => category.slug === categorySlug)?.productCategorySlugs ?? [categorySlug];

    return products
      .filter((product) => {
        if (categorySlugs.length && !categorySlugs.includes(product.categorySlug)) return false;
        if (!normalizedQuery) return true;

        const haystack = [
          product.name,
          product.shortDesc,
          product.specs.brand,
          product.specs.model,
          product.specs.processor,
          product.specs.ram,
          product.specs.storage,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return haystack.includes(normalizedQuery);
      })
      .slice(0, 5);
  }, [categories, categorySlug, normalizedQuery, products]);

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    function closeOnOutsidePointer(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [open]);

  function submitSearch(nextQuery = query) {
    const searchTerm = nextQuery.trim();
    const firstResult = results[0];

    setOpen(false);

    if (firstResult && searchTerm) {
      router.push(productHref(firstResult));
      return;
    }

    if (selectedCategory) {
      router.push(selectedCategory.href);
      return;
    }

    router.push("/equipment/computers?filter=rentalPlan%3D24");
  }

  return (
    <div ref={wrapperRef} className="relative z-50 w-full max-w-2xl">
      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-40 hidden cursor-default bg-foreground/35 lg:block"
          aria-label="Close search"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <form
        className="relative z-50 flex h-14 overflow-hidden rounded-lg bg-[#eef1f2] shadow-sm ring-1 ring-border focus-within:ring-primary"
        onSubmit={(event) => {
          event.preventDefault();
          submitSearch();
        }}
      >
        <label className="sr-only" htmlFor="site-search-category">
          Search category
        </label>
        <div className="relative hidden min-w-[170px] sm:block">
          <select
            id="site-search-category"
            value={categorySlug}
            onChange={(event) => setCategorySlug(event.target.value)}
            onFocus={() => setOpen(true)}
            className="h-full w-full appearance-none bg-transparent pl-5 pr-10 text-sm font-semibold outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2"
            aria-hidden
          />
        </div>

        <div className="my-3 hidden w-px bg-border sm:block" aria-hidden />

        <label className="sr-only" htmlFor="site-search">
          Search for rental products
        </label>
        <input
          id="site-search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search for product"
          className="min-w-0 flex-1 bg-transparent px-4 text-base outline-none placeholder:text-muted-foreground"
        />

        <button
          type="submit"
          className="m-1 flex w-14 shrink-0 items-center justify-center rounded-md bg-[#050505] text-white transition hover:bg-primary"
          aria-label="Search"
        >
          <Search className="h-6 w-6" aria-hidden />
        </button>
      </form>

      {open ? (
        <div className="absolute left-1/2 top-[calc(100%+12px)] z-50 w-[min(92vw,520px)] -translate-x-1/2 rounded-lg bg-white p-5 shadow-2xl ring-1 ring-border">
          <p className="text-sm font-semibold">Popular search</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {popularSearches.map((term) => (
              <button
                key={term}
                type="button"
                className="rounded-md border bg-white px-4 py-2 text-sm transition hover:border-primary hover:text-primary"
                onClick={() => {
                  setQuery(term);
                  submitSearch(term);
                }}
              >
                {term}
              </button>
            ))}
          </div>

          <div className="mt-5 divide-y">
            {results.length ? (
              results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  className="grid w-full grid-cols-[74px_1fr] gap-4 py-4 text-left transition hover:text-primary"
                  onClick={() => {
                    setOpen(false);
                    router.push(productHref(product));
                  }}
                >
                  <span className="relative h-16 overflow-hidden rounded-md bg-muted">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="74px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="line-clamp-1 font-semibold">{product.name}</span>
                    <span className="mt-1 block line-clamp-1 text-sm text-muted-foreground">
                      {product.specs.processor}, {product.specs.ram}, {product.specs.storage}
                    </span>
                    <span className="mt-1 block text-sm font-semibold">
                      {product.dailyRate > 0 ? `${formatNaira(product.dailyRate)} / day` : "Custom quote"}
                    </span>
                  </span>
                </button>
              ))
            ) : (
              <div className="py-5 text-sm text-muted-foreground">
                No exact match yet. Search all equipment or request a custom specification.
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
