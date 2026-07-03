import type { LaunchProduct } from "@/lib/catalog";

const storageKey = "itshop:recently-viewed-products";
const maxItems = 6;

function serializeForInlineScript(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function RecentlyViewedTracker({ product }: { product: LaunchProduct }) {
  const item = {
    id: product.id,
    name: product.name,
    href: `/equipment/${product.categorySlug}/${product.slug}`,
    image: product.image,
    imageAlt: product.imageAlt,
    price: product.monthlyRate && product.monthlyRate > 0 ? product.monthlyRate : product.dailyRate * 30
  };

  const script = `
    (() => {
      try {
        const key = ${serializeForInlineScript(storageKey)};
        const item = ${serializeForInlineScript(item)};
        const raw = window.localStorage.getItem(key);
        const current = raw ? JSON.parse(raw) : [];
        const next = [item, ...current.filter((entry) => entry && entry.id !== item.id)].slice(0, ${maxItems});
        const value = JSON.stringify(next);
        window.localStorage.setItem(key, value);
        document.cookie = "itshop_recently_viewed=" + encodeURIComponent(value) + "; path=/; max-age=2592000; SameSite=Lax";
        window.dispatchEvent(new Event("itshop-recently-viewed"));
      } catch {}
    })();
  `;

  return <script id={`recently-viewed-${product.id}`} dangerouslySetInnerHTML={{ __html: script }} />;
}
