import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { LaunchProduct } from "@/lib/catalog";
import { formatNaira } from "@/lib/utils";

type HomePopularProductsProps = {
  products: LaunchProduct[];
};

const showAllHref = "/equipment/computers?filter=rentalPlan%3D24";

export function HomePopularProducts({ products }: HomePopularProductsProps) {
  return (
    <section className="bg-background">
      <div className="container-page py-12 md:py-16">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Most popular
        </h2>

        <div className="-mx-4 mt-5 flex snap-x gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:px-0 [&::-webkit-scrollbar]:hidden">
          {products.map((product, index) => (
            <Link
              key={product.id}
              href={`/equipment/${product.categorySlug}/${product.slug}`}
              className="group relative flex min-w-[245px] snap-start flex-col overflow-hidden rounded-lg border bg-card transition hover:border-primary md:min-w-0"
            >
              <span
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-muted-foreground shadow-sm transition group-hover:text-primary"
                aria-hidden
              >
                <Heart className="h-4 w-4" aria-hidden />
              </span>

              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 768px) 245px, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="grid gap-1.5 p-3">
                <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5">
                  {product.name}
                </h3>
                <p className="line-clamp-2 min-h-9 text-xs leading-4 text-muted-foreground">
                  {[
                    product.specs.processor,
                    product.specs.ram,
                    product.specs.storage,
                    product.specs.screenSize,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </p>
                <p className="pt-1 text-xs font-medium">
                  from{" "}
                  <span className="font-semibold text-foreground">
                    {product.dailyRate > 0
                      ? `${formatNaira(product.dailyRate)}/day`
                      : "Custom quote"}
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href={showAllHref}
          className="mt-3 inline-flex h-9 items-center rounded-full bg-secondary px-4 text-sm font-semibold transition hover:bg-primary hover:text-primary-foreground"
        >
          Show all
        </Link>
      </div>
    </section>
  );
}
