import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { CategoryListing } from "@/components/rental/category-listing";
import { RecentlyViewedProducts } from "@/components/rental/recently-viewed-products";
import type { LaunchProduct } from "@/lib/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getRentalCategoryBySlug, rentalCategoryCards } from "@/lib/rental-categories";
import {
  getPublicCategory,
  getPublicCategoryParams
} from "@/lib/server/modules/categories/category.service";
import { getPublicProducts } from "@/lib/server/modules/products/product.service";

export async function generateStaticParams() {
  const publicParams = await getPublicCategoryParams();
  const categoryParams = rentalCategoryCards.map((category) => ({ categorySlug: category.slug }));
  const seen = new Set<string>();

  return [...publicParams, ...categoryParams].filter((item) => {
    if (seen.has(item.categorySlug)) return false;
    seen.add(item.categorySlug);
    return true;
  });
}

export async function generateMetadata({ params }: { params: Promise<{ categorySlug: string }> }) {
  const { categorySlug } = await params;
  const rentalCategory = getRentalCategoryBySlug(categorySlug);
  const category = await getPublicCategory(categorySlug);
  if (!category && !rentalCategory) return {};

  return buildMetadata({
    title: rentalCategory?.seoTitle ?? category?.seoTitle ?? "Equipment Rental in Nigeria",
    description:
      rentalCategory?.seoDescription ??
      category?.seoDescription ??
      "Rent IT equipment in Nigeria with flexible terms and admin-reviewed fulfilment.",
    path: `/equipment/${rentalCategory?.slug ?? category?.slug}`,
    noIndex: category ? ["COMING_SOON", "HIDDEN"].includes(category.status) : false
  });
}

function getRentalPlan(searchParams: Record<string, string | string[] | undefined>) {
  const filter = typeof searchParams.filter === "string" ? searchParams.filter : "";
  const directPlan = typeof searchParams.rentalPlan === "string" ? searchParams.rentalPlan : "";
  const filterPlan = filter.match(/rentalPlan=(\d+)/)?.[1] ?? "";

  return directPlan || filterPlan || "24";
}

function getRecentlyViewedProducts(products: LaunchProduct[], cookieValue?: string) {
  if (!cookieValue) return [];

  try {
    const parsed = JSON.parse(decodeURIComponent(cookieValue));
    if (!Array.isArray(parsed)) return [];

    return parsed
      .map((item) => products.find((product) => product.id === item?.id))
      .filter((product): product is LaunchProduct => Boolean(product));
  } catch {
    return [];
  }
}

export default async function CategoryPage({
  params,
  searchParams
}: {
  params: Promise<{ categorySlug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { categorySlug } = await params;
  const resolvedSearchParams = await searchParams;
  const cookieStore = await cookies();
  const rentalCategory = getRentalCategoryBySlug(categorySlug);
  const category = await getPublicCategory(categorySlug);
  if (!category && !rentalCategory) notFound();

  const allProducts = await getPublicProducts();
  const categoryProductSlugs = rentalCategory?.productCategorySlugs ?? [category?.slug ?? categorySlug];
  const matchedProducts = allProducts.filter((product) => categoryProductSlugs.includes(product.categorySlug));
  const products = rentalCategory && matchedProducts.length === 0 ? allProducts : matchedProducts;
  const recentlyViewedProducts = getRecentlyViewedProducts(
    allProducts,
    cookieStore.get("itshop_recently_viewed")?.value
  );
  const title = rentalCategory?.title ?? `${category?.name ?? "Equipment"} rental`;
  const description = rentalCategory?.description ?? category?.description ?? "";
  const routeSlug = rentalCategory?.slug ?? category?.slug ?? categorySlug;
  const seoSections =
    rentalCategory?.seoSections ??
    [
      {
        title: `${category?.name ?? "Equipment"} rental for Nigerian teams`,
        body:
          "Rent verified IT equipment for trainings, temporary offices, CBT exams, events, field teams, and project work. The page uses admin-managed products so pricing, stock, images, and specifications can be updated without changing the customer experience."
      },
      {
        title: "Flexible rental planning",
        body:
          "Choose products, compare specifications, review rental pricing, and continue into checkout or request review for quantities, delivery details, documents, and custom support requirements."
      }
    ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Equipment", href: "/equipment" },
          { name: rentalCategory?.name ?? category?.name ?? "Equipment", href: `/equipment/${routeSlug}` }
        ])}
      />
      <main>
        <section className="border-b bg-[#f6fbf8]">
          <div className="container-page py-10">
            <div className="max-w-3xl">
              <LinkBack />
              <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{title}</h1>
              <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{description}</p>
            </div>
          </div>
        </section>

        <section className="container-page py-8">
          <CategoryListing products={products} initialRentalPlan={getRentalPlan(resolvedSearchParams)} />
        </section>

        <section className="container-page py-12">
          <div className="max-w-4xl space-y-8">
            {seoSections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-semibold">{section.title}</h2>
                <div className="mt-3 space-y-4 leading-7 text-muted-foreground">
                  {(Array.isArray(section.body) ? section.body : [section.body]).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <RecentlyViewedProducts products={recentlyViewedProducts} />
      </main>
    </>
  );
}

function LinkBack() {
  return (
    <Link href="/equipment" className="text-sm font-medium text-muted-foreground hover:text-primary">
      All products
    </Link>
  );
}
