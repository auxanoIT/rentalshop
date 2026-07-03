import Image from "next/image";
import Link from "next/link";

import type { LaunchProduct } from "@/lib/catalog";
import { formatNaira } from "@/lib/utils";

export function RecentlyViewedProducts({ products }: { products: LaunchProduct[] }) {
  if (!products.length) return null;

  return (
    <section className="container-page py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-primary">Recently viewed</p>
          <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Your last viewed equipment</h2>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.slice(0, 6).map((product) => {
          const monthlyPrice =
            product.monthlyRate && product.monthlyRate > 0 ? product.monthlyRate : product.dailyRate * 30;

          return (
            <Link
              key={product.id}
              href={`/equipment/${product.categorySlug}/${product.slug}`}
              className="group flex gap-4 rounded-lg border bg-card p-3 hover:border-primary"
            >
              <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-md bg-muted">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="112px"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <h3 className="line-clamp-2 text-sm font-semibold">{product.name}</h3>
                {monthlyPrice > 0 ? (
                  <p className="mt-2 text-sm text-muted-foreground">
                    from <span className="font-semibold text-foreground">{formatNaira(monthlyPrice)}</span>/month
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-muted-foreground">Custom pricing</p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
