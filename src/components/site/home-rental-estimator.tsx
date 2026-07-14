"use client";

import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Laptop,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { LaunchProduct } from "@/lib/catalog";
import { useCartStore } from "@/lib/client/stores/cart.store";
import { useCheckoutStore } from "@/lib/client/stores/checkout.store";
import { cn, daysBetween, formatNaira } from "@/lib/utils";

type HomeRentalEstimatorProps = {
  products: LaunchProduct[];
  defaultStartDate: string;
  defaultReturnDate: string;
};

export function HomeRentalEstimator({
  products,
  defaultStartDate,
  defaultReturnDate,
}: HomeRentalEstimatorProps) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const { setDates, setPurpose } = useCheckoutStore();
  const pricedProducts = products.filter((product) => product.dailyRate > 0);
  const [selectedProductId, setSelectedProductId] = useState(
    pricedProducts[0]?.id ?? "",
  );
  const [quantity, setQuantity] = useState(1);
  const [startDate, setStartDate] = useState(defaultStartDate);
  const [returnDate, setReturnDate] = useState(defaultReturnDate);

  const selectedProduct =
    pricedProducts.find((product) => product.id === selectedProductId) ??
    pricedProducts[0];
  const rentalDays = daysBetween(startDate, returnDate);
  const safeQuantity = Math.max(1, quantity || 1);
  const estimatedCost =
    selectedProduct && rentalDays > 0
      ? selectedProduct.dailyRate * safeQuantity * rentalDays
      : 0;
  const canProceed = Boolean(selectedProduct && rentalDays > 0);

  function changeQuantity(nextQuantity: number) {
    setQuantity(Math.max(1, nextQuantity));
  }

  function proceedToCheckout() {
    if (!selectedProduct) return;

    setDates(startDate, returnDate);
    setPurpose("Homepage instant estimate");
    addItem({
      productId: selectedProduct.id,
      slug: selectedProduct.slug,
      variantSlug: selectedProduct.variants[0]?.slug ?? selectedProduct.slug,
      variantName: selectedProduct.variants[0]?.name ?? selectedProduct.name,
      name: selectedProduct.name,
      dailyRate: selectedProduct.dailyRate,
      image: selectedProduct.image,
      quantity: safeQuantity,
    });
    router.push("/checkout");
  }

  if (pricedProducts.length === 0) return null;

  return (
    <section className="bg-[#f7faf8]">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-8 rounded-lg border bg-white p-5 shadow-[0_24px_70px_rgba(23,25,28,0.12)] sm:p-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10 lg:p-12">
          <div className="min-w-0 self-center">
            <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-[#111812] md:text-5xl">
              See Your Rental Cost at a{" "}
              <span className="relative inline-block text-primary">
                Glance
                <span
                  className="absolute -bottom-1 left-1/2 h-1.5 w-[92%] -translate-x-1/2 rounded-full bg-gradient-to-r from-primary via-[#7fcf9f] to-primary/10"
                  aria-hidden
                />
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
              Get a quick estimate based on your equipment, quantity, and rental
              dates. Plan smarter before checkout.
            </p>

            <div className="mt-8 border-t pt-7">
              <div className="grid gap-5 md:grid-cols-[1.12fr_0.88fr]">
                <div className="grid gap-2">
                  <Label htmlFor="home-equipment-type">Equipment type</Label>
                  <div className="relative">
                    <Laptop
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
                      aria-hidden
                    />
                    <Select
                      id="home-equipment-type"
                      value={selectedProduct?.id ?? ""}
                      onChange={(event) =>
                        setSelectedProductId(event.target.value)
                      }
                      className="h-14 appearance-none rounded-lg border-[#d9e2dc] bg-white pl-12 pr-11 text-base shadow-sm"
                    >
                      {pricedProducts.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.name}
                        </option>
                      ))}
                    </Select>
                    <ChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
                      aria-hidden
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="home-rental-quantity">Quantity</Label>
                  <div className="flex h-14 items-center rounded-lg border border-[#d9e2dc] bg-white px-4 shadow-sm">
                    <Package
                      className="mr-3 h-5 w-5 text-primary"
                      aria-hidden
                    />
                    <Input
                      id="home-rental-quantity"
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(event) =>
                        changeQuantity(Number(event.target.value))
                      }
                      className="h-auto border-0 bg-transparent px-0 py-0 text-base shadow-none focus-visible:outline-none focus-visible:ring-0"
                    />
                    <div className="ml-auto flex items-center gap-2">
                      <button
                        type="button"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary/10 focus-ring"
                        onClick={() => changeQuantity(safeQuantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-4 w-4" aria-hidden />
                      </button>
                      <button
                        type="button"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary/10 focus-ring"
                        onClick={() => changeQuantity(safeQuantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="home-rental-start">Start date</Label>
                  <div className="relative">
                    <CalendarDays
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
                      aria-hidden
                    />
                    <Input
                      id="home-rental-start"
                      type="date"
                      value={startDate}
                      onChange={(event) => setStartDate(event.target.value)}
                      className="h-14 rounded-lg border-[#d9e2dc] bg-white pl-12 text-base shadow-sm"
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="home-rental-return">Return date</Label>
                  <div className="relative">
                    <CalendarDays
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
                      aria-hidden
                    />
                    <Input
                      id="home-rental-return"
                      type="date"
                      value={returnDate}
                      onChange={(event) => setReturnDate(event.target.value)}
                      className="h-14 rounded-lg border-[#d9e2dc] bg-white pl-12 text-base shadow-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-4 rounded-lg border border-[#d9e2dc] bg-white px-5 py-4 text-sm leading-6 text-muted-foreground shadow-sm">
                <ShieldCheck
                  className="mt-0.5 h-6 w-6 shrink-0 text-primary"
                  aria-hidden
                />
                <p>
                  Excluding delivery, and final delivery details may be reviewed
                  separately by admin.
                </p>
              </div>
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-lg bg-[linear-gradient(145deg,#2b8f5a_0%,#087443_45%,#004d2f_100%)] p-5 text-primary-foreground shadow-[0_24px_55px_rgba(8,116,67,0.24)] sm:p-7">
            <div
              className="absolute right-10 top-12 h-28 w-28 rounded-full bg-white/10 blur-3xl"
              aria-hidden
            />
            <div
              className="absolute bottom-16 right-12 h-24 w-40 bg-[radial-gradient(circle,#ffffff33_1.5px,transparent_2px)] [background-size:14px_14px]"
              aria-hidden
            />

            <div className="relative flex h-full flex-col">
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-white/20 bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]">
                {selectedProduct ? (
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                ) : null}
                <div className="absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                  <Star className="h-5 w-5 fill-current" aria-hidden />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-lg border border-white/20 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur">
                <div className="flex items-center gap-3 p-4 sm:p-5">
                  <CalendarDays
                    className="h-7 w-7 shrink-0 text-white"
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm text-white/75">Rental duration</p>
                    <p className="text-2xl font-semibold">
                      {rentalDays > 0 ? `${rentalDays} days` : "Choose dates"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-l border-white/20 p-4 sm:p-5">
                  <Package
                    className="h-7 w-7 shrink-0 text-white"
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm text-white/75">Quantity</p>
                    <p className="text-2xl font-semibold">{safeQuantity}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-white/20 bg-white/10 p-5 shadow-[inset_0_-18px_34px_rgba(255,255,255,0.08)] backdrop-blur">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-white/78">
                      Estimated rental cost
                    </p>
                    <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-2xl">
                      {estimatedCost > 0 ? formatNaira(estimatedCost) : "--"}
                    </p>
                  </div>
                  <Sparkles
                    className="mt-2 h-6 w-6 text-white/40"
                    aria-hidden
                  />
                </div>
              </div>

              <Button
                type="button"
                size="lg"
                variant="secondary"
                className={cn(
                  "mt-5 h-14 w-full justify-between rounded-full bg-white px-6 text-base font-semibold text-primary hover:bg-[#e9f5ef]",
                  !canProceed && "opacity-60",
                )}
                onClick={proceedToCheckout}
                disabled={!canProceed}
              >
                Proceed to Checkout
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Button>

              <div className="mt-5 flex items-center gap-2 text-sm text-white/75">
                <Laptop className="h-4 w-4" aria-hidden />
                <span>
                  Use this estimate for quick planning before order review.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
