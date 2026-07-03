import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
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
import { breadcrumbJsonLd, buildMetadata, productJsonLd } from "@/lib/seo";
import {
  getPublicProduct,
  getPublicProductParams
} from "@/lib/server/modules/products/product.service";
import { formatNaira } from "@/lib/utils";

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
      noIndex: product.status !== "ACTIVE"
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
  const product = await getPublicProduct(productSlug).catch(() => null);
  if (!product || product.categorySlug !== categorySlug) notFound();

  return (
    <>
      <RecentlyViewedTracker product={product} />
      {product.status === "ACTIVE" && product.dailyRate > 0 ? <JsonLd data={productJsonLd(product)} /> : null}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: product.categorySlug === "laptops" ? "Laptops" : "Equipment", href: `/equipment/${product.categorySlug}` },
          { name: product.name, href: `/equipment/${product.categorySlug}/${product.slug}` }
        ])}
      />
      <main className="container-page py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-muted">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>
            <section className="mt-8">
              <h2 className="text-2xl font-semibold">Rental details</h2>
              <p className="mt-3 leading-7 text-muted-foreground">{product.description}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="rounded-lg border bg-card p-4">
                    <dt className="text-xs uppercase text-muted-foreground">{key}</dt>
                    <dd className="mt-1 font-medium">{value}</dd>
                  </div>
                ))}
              </div>
            </section>

            {product.variants.length > 0 ? (
              <section className="mt-8">
                <h2 className="text-2xl font-semibold">Rental variants</h2>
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
            <div className="rounded-lg border bg-card p-5">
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
                  "Security deposit handled by admin"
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
      </main>
    </>
  );
}
