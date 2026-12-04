import type { MetadataRoute } from "next";
import { shopProducts } from "@/lib/shop";

import { guideArticles, staticSeoRoutes } from "@/lib/catalog";
import { rentalCategoryCards } from "@/lib/rental-categories";
import { getPublishedIndexableSanityPaths } from "@/lib/sanity/queries";
import { getActiveCategoryPaths } from "@/lib/server/modules/categories/category.service";
import { getActiveProductPaths } from "@/lib/server/modules/products/product.service";
import { getSiteUrl } from "@/lib/utils";

export const revalidate = 3600;

type SitemapEntry = MetadataRoute.Sitemap[number];

const routeImages: Record<string, string[]> = {
  "/": [
    "/images/hero/rent-laptops-training.webp",
    "/images/hero/delivered-when-needed.webp",
    "/images/hero/power-heavy-work-v3.png",
    "/images/promos/custom-spec-whatsapp-clean.webp"
  ],
  "/equipment": ["/images/categories/computers.webp"],
  "/equipment/laptops": ["/images/categories/computers.webp"],
  "/laptop-rental-lagos": [
    "/images/seo-banners/laptop-rental-lagos.png",
    "/images/categories/computers.webp",
    "/images/how-it-works/step-delivery-clean.webp"
  ],
  "/laptop-rental-price": [
    "/images/seo-banners/laptop-rental-price.png",
    "/images/how-it-works/hero-rental-flow.webp",
    "/images/categories/computers.webp"
  ],
  "/bulk-laptop-rental": [
    "/images/seo-banners/bulk-laptop-rental.png",
    "/images/use-cases/training.webp",
    "/images/categories/computers.webp"
  ],
  "/it-equipment-rental-nigeria": [
    "/images/seo-banners/bulk-laptop-rental.png",
    "/images/categories/computers.webp",
    "/images/categories/printer.webp",
    "/images/categories/tv-projector.webp"
  ],
  "/how-it-works": [
    "/images/how-it-works/hero-rental-flow.webp",
    "/images/how-it-works/step-choose-clean.webp",
    "/images/how-it-works/step-checkout-clean.webp",
    "/images/how-it-works/step-delivery-clean.webp",
    "/images/how-it-works/step-return-clean.webp"
  ],
  "/sustainability": ["/images/hero/rent-laptops-training.webp"],
  "/business-laptop-rental-nigeria": [
    "/images/use-cases/hero-businesses.webp",
    "/images/use-cases/businesses.webp"
  ],
  "/laptop-rental-for-training-centres-nigeria": [
    "/images/use-cases/hero-training.webp",
    "/images/use-cases/training.webp"
  ],
  "/laptop-rental-for-schools-exams-nigeria": [
    "/images/use-cases/hero-schools.webp",
    "/images/use-cases/schools.webp"
  ],
  "/event-it-equipment-rental-nigeria": [
    "/images/use-cases/hero-events.webp",
    "/images/use-cases/events.webp"
  ],
  "/remote-team-laptop-rental-nigeria": [
    "/images/use-cases/hero-remote-clean.webp",
    "/images/use-cases/remote.webp"
  ],
  "/laptop-rental-for-individuals-nigeria": [
    "/images/use-cases/hero-individuals.webp",
    "/images/use-cases/individuals.webp"
  ],
  "/it-equipment-rental-for-ngos-institutions-nigeria": [
    "/images/use-cases/hero-ngos.webp",
    "/images/use-cases/ngos.webp"
  ],
  "/guides/how-to-rent-laptops-for-training-in-nigeria": [
    "/images/use-cases/training.webp",
    "/images/how-it-works/step-delivery-clean.webp"
  ],
  "/guides/bulk-laptop-rental-checklist": [
    "/images/use-cases/training.webp",
    "/images/categories/computers.webp"
  ]
};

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

function absoluteImages(images: string[] = []) {
  return [...new Set(images.filter(Boolean).map((image) => absoluteUrl(image)))];
}

function imagesForRoute(route: string) {
  return absoluteImages(routeImages[route]);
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

  for (const product of shopProducts) {
    addEntry(entries, {url: absoluteUrl(`/pre-owned/${product.id}`), lastModified: new Date("2026-12-01"), changeFrequency: "weekly", priority: 0.7, images: absoluteImages([product.image])});
  }

  for (const route of staticSeoRoutes) {
    const images = imagesForRoute(route);
    addEntry(entries, {
      url: absoluteUrl(route),
      lastModified: now,
      changeFrequency: route === "/" ? "daily" : "weekly",
      priority: route === "/" ? 1 : 0.8,
      ...(images.length ? { images } : {})
    });
  }

  for (const category of rentalCategoryCards) {
    const images = absoluteImages([category.image]);
    addEntry(entries, {
      url: absoluteUrl(`/equipment/${category.slug}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
      ...(images.length ? { images } : {})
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
    const images = absoluteImages(product.images);
    addEntry(entries, {
      url: absoluteUrl(`/equipment/${product.categorySlug}/${product.productSlug}`),
      lastModified: product.lastModified ? new Date(product.lastModified) : now,
      changeFrequency: "weekly",
      priority: 0.75,
      ...(images.length ? { images } : {})
    });
  }

  for (const guide of guideArticles) {
    const path = `/guides/${guide.slug}`;
    const images = imagesForRoute(path);
    addEntry(entries, {
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
      ...(images.length ? { images } : {})
    });
  }

  for (const page of sanityPaths) {
    const images = imagesForRoute(page.path);
    addEntry(entries, {
      url: absoluteUrl(page.path),
      ...(page.lastModified ? { lastModified: page.lastModified } : {}),
      changeFrequency: page.path.startsWith("/guides/") ? "monthly" : "weekly",
      priority: page.path.startsWith("/guides/") ? 0.65 : 0.75,
      ...(images.length ? { images } : {})
    });
  }

  return [...entries.values()].sort((a, b) => a.url.localeCompare(b.url));
}
