import type { MetadataRoute } from "next";

import { guideArticles, staticSeoRoutes } from "@/lib/catalog";
import { rentalCategoryCards } from "@/lib/rental-categories";
import { getPublishedIndexableSanityPaths } from "@/lib/sanity/queries";
import { getActiveCategoryPaths } from "@/lib/server/modules/categories/category.service";
import { getActiveProductPaths } from "@/lib/server/modules/products/product.service";
import { getSiteUrl } from "@/lib/utils";

export const revalidate = 3600;

type SitemapEntry = MetadataRoute.Sitemap[number];

async function resolveWithin<T>(promise: Promise<T>, fallback: T, timeoutMs = 5_000) {
  let timeout: ReturnType<typeof setTimeout> | undefined;

  try {
    return await Promise.race([
      promise,
      new Promise<T>((resolve) => {
        timeout = setTimeout(() => resolve(fallback), timeoutMs);
      })
    ]);
  } catch {
    return fallback;
  } finally {
    if (timeout) clearTimeout(timeout);
  }
}

function absoluteUrl(path: string) {
  return new URL(path, getSiteUrl()).toString();
}

function addEntry(entries: Map<string, SitemapEntry>, entry: SitemapEntry) {
  const existing = entries.get(entry.url);
  if (!existing) {
    entries.set(entry.url, entry);
    return;
  }

  const existingDate = existing.lastModified ? new Date(existing.lastModified).getTime() : 0;
  const nextDate = entry.lastModified ? new Date(entry.lastModified).getTime() : 0;
  entries.set(entry.url, nextDate > existingDate ? { ...existing, ...entry } : existing);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [productPaths, categoryPaths, sanityPaths] = await Promise.all([
    resolveWithin(getActiveProductPaths(), []),
    resolveWithin(getActiveCategoryPaths(), []),
    resolveWithin(getPublishedIndexableSanityPaths(), [])
  ]);
  const entries = new Map<string, SitemapEntry>();
  const now = new Date();

  for (const route of staticSeoRoutes) {
    addEntry(entries, {
      url: absoluteUrl(route),
      lastModified: now,
      changeFrequency: route === "/" ? "daily" : "weekly",
      priority: route === "/" ? 1 : 0.8
    });
  }

  for (const category of rentalCategoryCards) {
    addEntry(entries, {
      url: absoluteUrl(`/equipment/${category.slug}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75
    });
  }

  for (const category of categoryPaths) {
    addEntry(entries, {
      url: absoluteUrl(`/equipment/${category.categorySlug}`),
      lastModified: category.lastModified ? new Date(category.lastModified) : now,
      changeFrequency: "weekly",
      priority: 0.75
    });
  }

  for (const product of productPaths) {
    addEntry(entries, {
      url: absoluteUrl(`/equipment/${product.categorySlug}/${product.productSlug}`),
      lastModified: product.lastModified ? new Date(product.lastModified) : now,
      changeFrequency: "weekly",
      priority: 0.75
    });
  }

  for (const guide of guideArticles) {
    addEntry(entries, {
      url: absoluteUrl(`/guides/${guide.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65
    });
  }

  for (const page of sanityPaths) {
    addEntry(entries, {
      url: absoluteUrl(page.path),
      ...(page.lastModified ? { lastModified: page.lastModified } : {}),
      changeFrequency: page.path.startsWith("/guides/") ? "monthly" : "weekly",
      priority: page.path.startsWith("/guides/") ? 0.65 : 0.75
    });
  }

  return [...entries.values()].sort((a, b) => a.url.localeCompare(b.url));
}
