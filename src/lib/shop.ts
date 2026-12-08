import products from "@/data/shop-products.json";
import { formatNaira } from "@/lib/utils";

export { products as shopProducts };
export type ShopProduct = (typeof products)[number];
export const SALES_PHONE = "+234 817 979 3275";
export const SALES_PHONE_HREF = "tel:+2348179793275";
export const SALES_EMAIL = "support@itshop.ng";

export function salesEnquiryUrl(product: ShopProduct) {
  return `https://wa.me/2348179793275?text=${encodeURIComponent(`Hello ITshop, I am interested in buying the ${product.model}, stock reference ${product.stockId}, listed at ${formatNaira(product.price)}. Please confirm availability, condition and share actual device photos.`)}`;
}

export function shopSpecs(product: ShopProduct) {
  const text = product.description;
  return [
    { label: "Processor", value: text.match(/i[3579]\s*-?\s*\d{4,5}[A-Z0-9]*/i)?.[0]?.replace(/\s+/g, "") },
    { label: "Memory", value: text.match(/\d+\s*GB\s*RAM/i)?.[0] },
    { label: "Storage", value: text.match(/(?:\d+\s*(?:GB|TB)\s*(?:SSD|NVMe)|(?:SSD|NVMe)\s*:?\s*\d+\s*(?:GB|TB))/i)?.[0] },
    { label: "Display", value: text.match(/\d+(?:\.\d+)?\s*(?:-?inch(?:es)?)/i)?.[0] },
  ].filter((spec): spec is {label: string; value: string} => Boolean(spec.value));
}
