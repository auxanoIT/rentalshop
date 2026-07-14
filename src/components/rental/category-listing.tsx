"use client";

import { SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { LaunchProduct } from "@/lib/catalog";
import { cn, formatNaira } from "@/lib/utils";

type CategoryListingProps = {
  products: LaunchProduct[];
  initialRentalPlan?: string;
};

const rentalPlans = ["6", "12", "18", "24"];
const defaultVisibleCount = 12;

function getMonthlyPrice(product: LaunchProduct) {
  return product.monthlyRate && product.monthlyRate > 0 ? product.monthlyRate : product.dailyRate * 30;
}

function getUniqueValues(products: LaunchProduct[], getter: (product: LaunchProduct) => string | undefined) {
  return Array.from(new Set(products.map(getter).filter(Boolean) as string[])).sort((a, b) => a.localeCompare(b));
}

function FilterCheckbox({
  label,
  count,
  checked,
  onChange
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 accent-primary" />
      <span className="flex-1">{label}</span>
      {count !== undefined ? <span className="text-xs text-muted-foreground">{count}</span> : null}
    </label>
  );
}

export function CategoryListing({ products, initialRentalPlan = "24" }: CategoryListingProps) {
  const [rentalPlan, setRentalPlan] = useState(rentalPlans.includes(initialRentalPlan) ? initialRentalPlan : "24");
  const [sort, setSort] = useState("popular");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [dealsOnly, setDealsOnly] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedProcessors, setSelectedProcessors] = useState<string[]>([]);
  const [selectedRam, setSelectedRam] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(defaultVisibleCount);

  const facets = useMemo(() => {
    const brands = getUniqueValues(products, (product) => product.specs.brand);
    const processors = getUniqueValues(products, (product) => product.specs.processor);
    const ram = getUniqueValues(products, (product) => product.specs.ram);

    return {
      brands,
      processors,
      ram,
      brandCounts: Object.fromEntries(brands.map((brand) => [brand, products.filter((p) => p.specs.brand === brand).length])),
      processorCounts: Object.fromEntries(
        processors.map((processor) => [processor, products.filter((p) => p.specs.processor === processor).length])
      ),
      ramCounts: Object.fromEntries(ram.map((memory) => [memory, products.filter((p) => p.specs.ram === memory).length]))
    };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const minimum = minPrice ? Number(minPrice) : 0;
    const maximum = maxPrice ? Number(maxPrice) : Number.POSITIVE_INFINITY;

    return [...products]
      .filter((product) => {
        const monthlyPrice = getMonthlyPrice(product);
        const hasDeal = product.monthlyRate ? product.monthlyRate < product.dailyRate * 30 : false;

        return (
          monthlyPrice >= minimum &&
          monthlyPrice <= maximum &&
          (!dealsOnly || hasDeal) &&
          (!selectedBrands.length || selectedBrands.includes(product.specs.brand)) &&
          (!selectedProcessors.length || selectedProcessors.includes(product.specs.processor)) &&
          (!selectedRam.length || selectedRam.includes(product.specs.ram))
        );
      })
      .sort((a, b) => {
        if (sort === "price-low") return getMonthlyPrice(a) - getMonthlyPrice(b);
        if (sort === "price-high") return getMonthlyPrice(b) - getMonthlyPrice(a);
        if (sort === "new") return b.name.localeCompare(a.name);
        return b.availableQty - a.availableQty;
      });
  }, [dealsOnly, maxPrice, minPrice, products, selectedBrands, selectedProcessors, selectedRam, sort]);

  const toggleSelected = (value: string, selected: string[], setSelected: (values: string[]) => void) => {
    setVisibleCount(defaultVisibleCount);
    setSelected(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
  };

  const filters = (
    <div className="grid gap-7">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Rent for</p>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {rentalPlans.map((plan) => (
            <button
              key={plan}
              type="button"
              onClick={() => setRentalPlan(plan)}
              className={cn(
                "rounded-md border px-3 py-2 text-sm font-medium transition",
                rentalPlan === plan ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:bg-muted"
              )}
            >
              {plan} months
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Sort by</p>
        <Select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
          <option value="popular">Most popular</option>
          <option value="price-low">Price, low to high</option>
          <option value="price-high">Price, high to low</option>
          <option value="new">New arrivals</option>
        </Select>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Monthly price</p>
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={minPrice}
            onChange={(event) => setMinPrice(event.target.value)}
            type="number"
            min="0"
            placeholder="Min"
            aria-label="Minimum monthly price"
          />
          <Input
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            type="number"
            min="0"
            placeholder="Max"
            aria-label="Maximum monthly price"
          />
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Deals</p>
        <FilterCheckbox label="Deals" checked={dealsOnly} onChange={() => setDealsOnly((value) => !value)} />
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Brands</p>
        <div className="grid gap-2">
          {facets.brands.map((brand) => (
            <FilterCheckbox
              key={brand}
              label={brand}
              count={facets.brandCounts[brand]}
              checked={selectedBrands.includes(brand)}
              onChange={() => toggleSelected(brand, selectedBrands, setSelectedBrands)}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Processor</p>
        <div className="grid gap-2">
          {facets.processors.map((processor) => (
            <FilterCheckbox
              key={processor}
              label={processor}
              count={facets.processorCounts[processor]}
              checked={selectedProcessors.includes(processor)}
              onChange={() => toggleSelected(processor, selectedProcessors, setSelectedProcessors)}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">RAM</p>
        <div className="grid gap-2">
          {facets.ram.map((memory) => (
            <FilterCheckbox
              key={memory}
              label={memory}
              count={facets.ramCounts[memory]}
              checked={selectedRam.includes(memory)}
              onChange={() => toggleSelected(memory, selectedRam, setSelectedRam)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-lg border bg-card p-4">{filters}</div>
      </aside>

      <div>
        <details className="mb-4 rounded-lg border bg-card p-4 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold">
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              Filters
            </span>
            <span>{filteredProducts.length} items</span>
          </summary>
          <div className="mt-5">{filters}</div>
        </details>

        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>
          <p className="text-sm font-medium text-muted-foreground">{rentalPlan} month rental plan</p>
        </div>

        {visibleProducts.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product, index) => (
              <Link
                key={product.id}
                href={`/equipment/${product.categorySlug}/${product.slug}`}
                className="group overflow-hidden rounded-lg border bg-card transition hover:border-primary"
              >
                <div className="relative aspect-[4/3] bg-muted">
                  {product.monthlyRate ? (
                    <Badge className="absolute left-3 top-3 z-10 bg-primary text-primary-foreground">Deal</Badge>
                  ) : null}
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="grid gap-3 p-4">
                  <div>
                    <h2 className="line-clamp-2 min-h-12 font-semibold">{product.name}</h2>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.shortDesc}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <Badge variant="outline">{product.specs.processor}</Badge>
                    <Badge variant="outline">{product.specs.ram}</Badge>
                    <Badge variant="outline">{product.specs.storage}</Badge>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">from</p>
                    <p className="text-lg font-semibold">
                      {product.dailyRate > 0 ? formatNaira(getMonthlyPrice(product)) : "Custom pricing"}
                      {product.dailyRate > 0 ? (
                        <span className="text-sm font-normal text-muted-foreground">/month</span>
                      ) : null}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">
            No product matches these filters. Adjust the filter options to continue.
          </div>
        )}

        {filteredProducts.length > visibleCount ? (
          <div className="mt-8 flex justify-center">
            <Button type="button" variant="outline" onClick={() => setVisibleCount((count) => count + 6)}>
              Load next
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
