"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getCartItemKey, useCartStore } from "@/lib/client/stores/cart.store";
import { formatNaira } from "@/lib/utils";

export function CartPageClient() {
  const { items, updateQuantity, removeItem } = useCartStore();

  const estimatedDailyTotal = items.reduce((sum, item) => sum + item.dailyRate * item.quantity, 0);
  const hasStockRequest = items.some((item) => item.availableQty !== undefined && item.quantity > item.availableQty);

  if (items.length === 0) {
    return (
      <main className="container-page py-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold">Cart</h1>
          <p className="mt-3 text-muted-foreground">Your rental cart is empty.</p>
          <Button asChild className="mt-6">
            <Link href="/equipment/laptops">Browse laptops</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="container-page py-12">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold">Cart</h1>
          <p className="mt-2 text-muted-foreground">Review quantities before checkout.</p>
          {hasStockRequest ? (
            <p className="mt-2 text-sm leading-6 text-destructive">
              One or more quantities are above current stock. You can continue; admin will confirm availability before delivery.
            </p>
          ) : null}
        </div>
        <Button asChild>
          <Link href="/checkout">{hasStockRequest ? "Continue stock request" : "Continue to checkout"}</Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-4">
          {items.map((item) => {
            const itemKey = getCartItemKey(item);
            const exceedsStock = item.availableQty !== undefined && item.quantity > item.availableQty;
            const outOfStock = item.availableQty !== undefined && item.availableQty <= 0;

            return (
              <Card key={itemKey}>
                <CardContent className="grid gap-4 p-4 sm:grid-cols-[120px_1fr_auto] sm:items-center">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="120px" />
                  </div>
                  <div>
                    <Link href={`/equipment/laptops/${item.slug}`} className="font-semibold hover:underline">
                      {item.name}
                    </Link>
                    {item.variantName && item.variantName !== item.name ? (
                      <p className="mt-1 text-xs text-muted-foreground">{item.variantName}</p>
                    ) : null}
                    <p className="mt-1 text-sm text-muted-foreground">{formatNaira(item.dailyRate)} per day</p>
                    {outOfStock ? (
                      <p className="mt-2 text-sm leading-6 text-destructive">
                        Currently out of stock. This will be submitted as an availability request.
                      </p>
                    ) : exceedsStock ? (
                      <p className="mt-2 text-sm leading-6 text-destructive">
                        Only {item.availableQty} {item.availableQty === 1 ? "unit is" : "units are"} currently shown in
                        stock. Extra units will be reviewed by admin.
                      </p>
                    ) : item.availableQty !== undefined ? (
                      <p className="mt-2 text-xs text-muted-foreground">
                        {item.availableQty} {item.availableQty === 1 ? "unit" : "units"} currently in stock.
                      </p>
                    ) : null}
                    <div className="mt-4 flex items-center gap-2">
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        onClick={() => updateQuantity(itemKey, item.quantity - 1)}
                      >
                        <Minus aria-hidden />
                        <span className="sr-only">Decrease quantity</span>
                      </Button>
                      <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        onClick={() => updateQuantity(itemKey, item.quantity + 1)}
                      >
                        <Plus aria-hidden />
                        <span className="sr-only">Increase quantity</span>
                      </Button>
                    </div>
                  </div>
                  <Button type="button" size="icon" variant="ghost" onClick={() => removeItem(itemKey)}>
                    <Trash2 aria-hidden />
                    <span className="sr-only">Remove item</span>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <aside className="rounded-lg border bg-card p-5">
          <h2 className="font-semibold">Estimated daily total</h2>
          <p className="mt-3 text-3xl font-semibold">{formatNaira(estimatedDailyTotal)}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Final checkout total depends on rental dates, quantity rules, discounts, and delivery estimate.
          </p>
          {hasStockRequest ? (
            <p className="mt-3 text-sm leading-6 text-destructive">
              Extra quantity requests are accepted for admin review and confirmation.
            </p>
          ) : null}
          <Button asChild className="mt-5 w-full">
            <Link href="/checkout">{hasStockRequest ? "Checkout stock request" : "Checkout"}</Link>
          </Button>
        </aside>
      </div>
    </main>
  );
}
