import { EnquiryForm } from "@/components/shop/enquiry-form";
import { buildMetadata } from "@/lib/seo";
import { shopProducts } from "@/lib/shop";
import { formatNaira } from "@/lib/utils";

export const metadata=buildMetadata({title:"Enquire About a Pre-owned Laptop | ITshop",description:"Send the ITshop sales team your laptop requirements and contact details.",path:"/pre-owned/enquire",noIndex:true});
export default async function EnquirePage({searchParams}: {searchParams:Promise<{product?:string}>}) {
  const {product}=await searchParams;
  const selected=shopProducts.find(item=>item.id===product);
  return <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 md:py-12"><EnquiryForm products={shopProducts} options={shopProducts.map(item=>({id:item.id,label:`${item.model} · ${formatNaira(item.price)} · ${item.stockId}`}))} selectedProduct={selected?.id} /></main>;
}
