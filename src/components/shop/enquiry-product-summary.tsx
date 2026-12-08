import Image from "next/image";
import { type ShopProduct, shopSpecs } from "@/lib/shop";
import { formatNaira } from "@/lib/utils";

export function EnquiryProductSummary({product,compact=false}: {product:ShopProduct;compact?:boolean}) {
  if(compact) return <div className="flex flex-wrap items-center gap-4 rounded-xl border bg-[#fbfdfb] p-4 sm:flex-nowrap sm:gap-5"><div className="relative h-20 w-28 shrink-0"><Image src={product.image} alt={product.model} fill unoptimized sizes="112px" className="object-contain" /></div><div className="min-w-0 flex-1 sm:border-l sm:pl-5"><p className="font-semibold">{product.model}</p><p className="mt-1 text-sm text-muted-foreground">Stock {product.stockId}</p></div><p className="text-xl font-semibold text-primary">{formatNaira(product.price)}</p></div>;
  return <div><div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-lg bg-[#eaf3e9]"><Image src={product.image} alt={product.model} fill priority sizes="(max-width: 640px) 90vw, 340px" className="object-contain p-3 mix-blend-multiply" /></div><h2 className="text-xl font-semibold leading-tight sm:text-2xl">{product.model}</h2><p className="mt-3 text-sm text-muted-foreground">Pre-owned · Stock {product.stockId}</p><p className="mt-4 text-3xl font-semibold tracking-tight text-primary">{formatNaira(product.price)}</p><div className="mt-4 flex flex-wrap gap-2">{shopSpecs(product).slice(0,3).map(spec=><span key={spec.label} className="rounded-md bg-[#e8f2e7] px-2.5 py-1.5 text-xs font-medium">{spec.value}</span>)}</div></div>;
}
