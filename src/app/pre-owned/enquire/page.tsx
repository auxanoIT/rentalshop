import Link from "next/link";
import { EnquiryForm } from "@/components/shop/enquiry-form";
import { buildMetadata } from "@/lib/seo";
import { shopProducts, SALES_EMAIL, SALES_PHONE, SALES_PHONE_HREF } from "@/lib/shop";
import { formatNaira } from "@/lib/utils";

export const metadata=buildMetadata({title:"Enquire About a Pre-owned Laptop | ITshop",description:"Send the ITshop sales team your laptop requirements and contact details.",path:"/pre-owned/enquire",noIndex:true});
export default async function EnquirePage({searchParams}: {searchParams:Promise<{product?:string}>}) {
  const {product}=await searchParams;
  const selected=shopProducts.find(item=>item.id===product);
  return <main className="container-page py-8 md:py-12"><Link href="/pre-owned" className="text-sm font-medium text-primary">← Pre-owned laptops</Link><div className="mt-6 grid items-start gap-8 lg:grid-cols-[0.7fr_1.3fr]"><div><p className="text-sm font-semibold text-primary">ITshop sales</p><h1 className="mt-3 text-3xl font-semibold md:text-4xl">Let’s find your next laptop</h1><p className="mt-4 leading-7 text-muted-foreground">Ask about a specific device or tell us what you need. We’ll help you compare options and confirm availability.</p>{selected && <div className="mt-6 rounded-lg border bg-white p-5"><h2 className="font-semibold">{selected.model}</h2><p className="mt-2 text-sm text-muted-foreground">Stock: {selected.stockId}</p><p className="mt-3 text-xl font-semibold text-primary">{formatNaira(selected.price)}</p></div>}<div className="mt-6 space-y-3 text-sm"><a className="block font-medium text-primary" href={SALES_PHONE_HREF}>{SALES_PHONE}</a><a className="block font-medium text-primary" href={`mailto:${SALES_EMAIL}`}>{SALES_EMAIL}</a><a className="inline-block font-semibold text-primary underline" href="https://wa.me/2348179793275" target="_blank" rel="noreferrer">Chat on WhatsApp</a></div></div><EnquiryForm options={shopProducts.map(item=>({id:item.id,label:`${item.model} · ${formatNaira(item.price)} · ${item.stockId}`}))} selectedProduct={selected?.id} /></div></main>;
}
