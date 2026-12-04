import { ShopCatalogue } from "@/components/shop/shop-catalogue";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "ITshop | Pre-owned Laptops for Sale in Nigeria",
  description: "Browse pre-owned Dell, HP, Lenovo and Apple laptops for sale at ITshop. Compare specifications, prices and individual device condition.",
  path: "/itshop",
});

export default function ShopPage() {
  return (
    <main>
      <section className="border-b bg-[#edf7f1]">
        <div className="container-page py-12 md:py-16">
          <p className="text-sm font-semibold text-primary">ITshop · Buy your next laptop</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">Good tech. A fresh start.</h1>
          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">Shop pre-owned laptops for work, study and everything in between. Compare each device’s specifications and condition, then contact our sales team to confirm availability.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
            <span className="rounded-full border bg-white px-4 py-2">90-day warranty</span>
            <span className="rounded-full border bg-white px-4 py-2">Charger included*</span>
            <span className="rounded-full border bg-white px-4 py-2">Individual device condition listed</span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">*Check individual device notes for exceptions. Sales team confirms the final specification and accessories.</p>
        </div>
      </section>
      <ShopCatalogue />
    </main>
  );
}
