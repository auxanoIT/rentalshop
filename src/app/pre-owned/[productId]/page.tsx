import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductContent } from "@/components/shop/product-content";
import { buildMetadata } from "@/lib/seo";
import { salesEnquiryUrl, shopProducts, shopSpecs, SALES_PHONE, SALES_PHONE_HREF } from "@/lib/shop";
import { formatNaira } from "@/lib/utils";

export function generateStaticParams() {
  return shopProducts.map(product => ({productId: product.id}));
}

export async function generateMetadata({params}: {params: Promise<{productId: string}>}) {
  const {productId} = await params;
  const product = shopProducts.find(product=>product.id===productId);
  if (!product) return {};
  return buildMetadata({title: `${product.model} for Sale | ${product.stockId} | ITshop`, description: `${product.model}, ${formatNaira(product.price)}. ${product.description.slice(0,160)}`, path: `/pre-owned/${product.id}`, image: product.image});
}

export default async function SalesProductPage({params}: {params: Promise<{productId: string}>}) {
  const {productId} = await params;
  const product = shopProducts.find(product=>product.id===productId);
  if (!product) notFound();
  return <main className="container-page py-8 md:py-12">
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground"><Link href="/">Home</Link> / <Link href="/pre-owned">ITshop</Link> / <span aria-current="page">{product.model}</span></nav>
    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
      <div><div className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-white"><Image src={product.image} alt={`${product.model} — AI-generated model illustration`} fill priority sizes="(max-width: 1024px) 100vw, 580px" className="object-contain p-6" /></div></div>
      <div><p className="text-sm font-semibold text-primary">Pre-owned{product.touchscreen ? " · Touchscreen" : ""}</p><h1 className="mt-3 text-3xl font-semibold md:text-4xl">{product.model}</h1><p className="mt-3 text-sm text-muted-foreground">Stock reference: {product.stockId}</p><p className="my-6 text-3xl font-semibold text-primary">{formatNaira(product.price)}</p>
        <dl className="grid grid-cols-2 gap-3">{shopSpecs(product).map(spec=><div key={spec.label} className="rounded-md border bg-white p-4"><dt className="text-xs text-muted-foreground">{spec.label}</dt><dd className="mt-1 font-semibold">{spec.value}</dd></div>)}</dl>
        {product.notes && <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><h2 className="font-semibold">Device condition notes</h2><p className="mt-1 whitespace-pre-line">{product.notes}</p></div>}
        <Link href={`/pre-owned/enquire?product=${product.id}`} className="mt-6 block rounded-md bg-primary px-6 py-4 text-center font-semibold text-white">Send a purchase enquiry</Link>
        <a href={salesEnquiryUrl(product)} target="_blank" rel="noreferrer" className="mt-3 block rounded-md border bg-white px-6 py-3 text-center font-semibold">Enquire on WhatsApp</a><a href={SALES_PHONE_HREF} className="mt-3 block px-6 py-3 text-center text-sm font-semibold text-primary">Call sales: {SALES_PHONE}</a>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">Sales confirms availability, final specifications, charger and warranty coverage before payment. This is a purchase enquiry; no rental booking is created.</p>
      </div>
    </div>
    <section className="mt-10 max-w-3xl rounded-lg border bg-white p-6 md:p-8"><h2 className="text-2xl font-semibold">Specifications & condition</h2><p className="mt-4 whitespace-pre-line leading-7 text-muted-foreground">{product.description}</p></section>
    <Link href="/pre-owned" className="mt-8 inline-block font-semibold text-primary">← Browse all laptops</Link>
    <ProductContent product={product} />
  </main>;
}

