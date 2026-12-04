import { CheckCircle2, ChevronDown, ClipboardList, PackageCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { ProductImageGallery } from "@/components/rental/product-image-gallery";
import { RecentlyViewedTracker } from "@/components/rental/recently-viewed-tracker";
import { RentalFlowPanel } from "@/components/rental/rental-flow-panel";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, productJsonLd } from "@/lib/seo";
import {
  getPublicProduct,
  getPublicProductParams,
  getPublicProducts
} from "@/lib/server/modules/products/product.service";
import { formatNaira } from "@/lib/utils";

type ProductForPage = Awaited<ReturnType<typeof getPublicProduct>>;

const specLabels: Record<string, string> = {
  brand: "Brand",
  model: "Model",
  processor: "Processor",
  ram: "Memory",
  storage: "Storage",
  operatingSystem: "Operating system",
  screenSize: "Screen size",
  condition: "Condition"
};

function getGalleryImages(product: ProductForPage) {
  const images = product.galleryImages?.length
    ? product.galleryImages
    : [{ src: product.image, alt: product.imageAlt }];
  const hasPrimary = images.some((image) => image.src === product.image);

  return hasPrimary ? images : [{ src: product.image, alt: product.imageAlt }, ...images];
}

function getProductDetails(product: ProductForPage) {
  if (product.productDetails?.length) return product.productDetails;

  return Object.entries(product.specs)
    .map(([key, value]) => ({
      label: specLabels[key] ?? key,
      value
    }))
    .filter((detail): detail is { label: string; value: string } => Boolean(detail.value));
}

function getScopeOfDelivery(product: ProductForPage) {
  if (product.scopeOfDelivery?.length) return product.scopeOfDelivery;

  return [
    product.categorySlug === "laptops" ? "Rental laptop" : "Selected rental equipment",
    "Power adapter or required power cable",
    "Basic working accessories confirmed before dispatch",
    "Admin-reviewed rental document and return checklist"
  ];
}

function getProductFaqs(product: ProductForPage) {
  if (product.faqs?.length) return product.faqs;

  return [
    {
      question: `Can I rent ${product.name} for short-term work?`,
      answer:
        "Yes. ITShop supports short-term rentals for training, exams, events, business projects, and temporary team setups across Nigeria."
    },
    {
      question: "Is delivery included in the displayed rental price?",
      answer:
        "Delivery is reviewed separately after checkout based on location, quantity, rental dates, and handling requirements."
    },
    {
      question: "Can I request more units than the available quantity shown?",
      answer:
        "Yes. Submit the rental request with your quantity and dates. Admin will confirm available stock or suggest a close alternative."
    },
    {
      question: "What happens before the order is approved?",
      answer:
        "ITShop reviews the selected device, rental dates, customer details, payment preference, and any required document before confirming the rental."
    }
  ];
}

function getRelatedProducts(product: ProductForPage, products: ProductForPage[]) {
  const sameCategory = products.filter(
    (item) => item.id !== product.id && item.categorySlug === product.categorySlug
  );
  const otherProducts = products.filter(
    (item) => item.id !== product.id && item.categorySlug !== product.categorySlug
  );

  return [...sameCategory, ...otherProducts].slice(0, 6);
}

export async function generateStaticParams() {
  return getPublicProductParams();
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ categorySlug: string; productSlug: string }>;
}) {
  const { categorySlug, productSlug } = await params;
  try {
    const product = await getPublicProduct(productSlug);
    if (product.categorySlug !== categorySlug) return {};

    return buildMetadata({
      title: product.seoTitle,
      description: product.seoDescription,
      path: `/equipment/${product.categorySlug}/${product.slug}`,
      image: product.image,
      noIndex: ["INACTIVE", "COMING_SOON"].includes(product.status)
    });
  } catch {
    return {};
  }
}

export default async function ProductPage({
  params
}: {
  params: Promise<{ categorySlug: string; productSlug: string }>;
}) {
  const { categorySlug, productSlug } = await params;
  const [product, allProducts] = await Promise.all([
    getPublicProduct(productSlug).catch(() => null),
    getPublicProducts()
  ]);
  if (!product || product.categorySlug !== categorySlug) notFound();

  const productDetails = getProductDetails(product);
  const scopeOfDelivery = getScopeOfDelivery(product);
  const productFaqs = getProductFaqs(product);
  const relatedProducts = getRelatedProducts(product, allProducts);

  return (
    <>
      <RecentlyViewedTracker product={product} />
      {product.status === "ACTIVE" && product.dailyRate > 0 ? <JsonLd data={productJsonLd(product)} /> : null}
      <JsonLd data={faqJsonLd(productFaqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: product.categorySlug === "laptops" ? "Laptops" : "Equipment", href: `/equipment/${product.categorySlug}` },
          { name: product.name, href: `/equipment/${product.categorySlug}/${product.slug}` }
        ])}
      />
      <main className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_430px]">
          <div className="min-w-0">
            <ProductImageGallery images={getGalleryImages(product)} priority />

            {product.variants.length > 0 ? (
              <section className="mt-8">
                <h2 className="text-2xl font-semibold">Rental options</h2>
                <p className="mt-3 leading-7 text-muted-foreground">
                  Confirmed configurations and rates available for this product.
                </p>
                <div className="mt-5 rounded-lg border bg-card">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Variant</TableHead>
                        <TableHead>Specs</TableHead>
                        <TableHead>Daily</TableHead>
                        <TableHead>Weekly</TableHead>
                        <TableHead>Monthly</TableHead>
                        <TableHead>Stock</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {product.variants.map((variant) => (
                        <TableRow key={variant.id}>
                          <TableCell className="min-w-56 font-medium">{variant.name}</TableCell>
                          <TableCell className="min-w-52 text-muted-foreground">
                            {[variant.processor, variant.ram, variant.storage].filter(Boolean).join(" / ")}
                          </TableCell>
                          <TableCell>
                            {variant.dailyRate > 0 ? formatNaira(variant.dailyRate) : "Custom"}
                          </TableCell>
                          <TableCell>
                            {variant.weeklyRate ? formatNaira(variant.weeklyRate) : "By request"}
                          </TableCell>
                          <TableCell>
                            {variant.monthlyRate ? formatNaira(variant.monthlyRate) : "By request"}
                          </TableCell>
                          <TableCell>
                            {product.status === "ACTIVE" ? `${variant.availableQty} units` : "Custom"}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </section>
            ) : null}
          </div>

          <aside className="grid h-fit gap-5">
            <div className="sticky top-28 rounded-lg border bg-card p-5 shadow-sm">
              <Badge variant={product.status === "ACTIVE" ? "success" : "warning"}>
                {product.status === "ACTIVE" ? "Available" : "Request only"}
              </Badge>
              <h1 className="mt-4 text-3xl font-semibold">{product.name}</h1>
              <p className="mt-3 text-muted-foreground">{product.shortDesc}</p>
              <div className="mt-5">
                <p className="text-sm text-muted-foreground">Daily rate</p>
                <p className="text-3xl font-semibold">
                  {product.dailyRate > 0 ? formatNaira(product.dailyRate) : "Custom pricing"}
                </p>
              </div>
              <div className="mt-5 grid gap-2 text-sm">
                {[
                  "Minimum 7 days for 1 unit",
                  "Bulk review from 10 laptops",
                                 ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden />
                    {item}
                  </div>
                ))}
              </div>
              {product.dailyRate > 0 ? <RentalFlowPanel product={product} /> : null}
            </div>
          </aside>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-lg border bg-card p-6">
            <div className="flex items-center gap-3">
              <ClipboardList className="h-5 w-5 text-primary" aria-hidden />
              <h2 className="text-2xl font-semibold">Product details</h2>
            </div>
            <p className="mt-4 leading-7 text-muted-foreground">{product.description}</p>
            <div className="mt-6 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
              {productDetails.map((detail) => (
                <div key={detail.label} className="bg-card p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{detail.label}</dt>
                  <dd className="mt-1 text-base font-semibold">{detail.value}</dd>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border bg-card p-6">
            <div className="flex items-center gap-3">
              <PackageCheck className="h-5 w-5 text-primary" aria-hidden />
              <h2 className="text-2xl font-semibold">Scope of delivery</h2>
            </div>
            <ul className="mt-5 grid gap-3">
              {scopeOfDelivery.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-10 rounded-lg border bg-card p-6">
          <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>
          <div className="mt-5 divide-y">
            {productFaqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 max-w-4xl leading-7 text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {relatedProducts.length ? (
          <section className="mt-12">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">You might also like</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Other rental options customers often compare before checkout.
                </p>
              </div>
              <Link href={`/equipment/${product.categorySlug}`} className="text-sm font-semibold text-primary hover:underline">
                Show all
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/equipment/${item.categorySlug}/${item.slug}`}
                  className="group overflow-hidden rounded-lg border bg-card transition hover:border-primary"
                >
                  <div className="relative aspect-[4/3] bg-muted">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="grid gap-2 p-4">
                    <h3 className="line-clamp-2 min-h-12 font-semibold">{item.name}</h3>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{item.shortDesc}</p>
                    <p className="text-sm font-semibold">
                      {item.dailyRate > 0 ? `${formatNaira(item.dailyRate)}/day` : "Custom pricing"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
