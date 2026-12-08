"use client";

import { SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { shopProducts, shopSpecs } from "@/lib/shop";
import { formatNaira } from "@/lib/utils";

const products = shopProducts.map(product => {
  const specs = shopSpecs(product);
  return {...product, brand: product.model.split(" ")[0], processor: specs.find(s=>s.label==="Processor")?.value.match(/i[3579]/i)?.[0]?.toUpperCase() ?? "Other", ram: specs.find(s=>s.label==="Memory")?.value.replace(/\s+/g, "").toUpperCase() ?? "Other"};
});
const facets = [
  {key: "brand", title: "Brands"},
  {key: "processor", title: "Processor"},
  {key: "ram", title: "RAM"},
] as const;

export function ShopCatalogue() {
  const [query, setQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [sort, setSort] = useState("price-low");
  const [minimum, setMinimum] = useState("");
  const [maximum, setMaximum] = useState("");
  const [selected, setSelected] = useState<Record<string,string[]>>({brand:[], processor:[], ram:[]});
  const [touchOnly, setTouchOnly] = useState(false);
  const [limit, setLimit] = useState(12);
  const filtered = products.filter(p=>p.price >= Number(minimum || 0) && p.price <= (maximum ? Number(maximum) : Infinity) && (!touchOnly || p.touchscreen) && facets.every(f=>!selected[f.key].length || selected[f.key].includes(p[f.key])) && `${p.model} ${p.stockId} ${p.description}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>sort==="price-high" ? b.price-a.price : sort==="name" ? a.model.localeCompare(b.model) : a.price-b.price);
  function clear() {setQuery("");setSearchInput("");setMinimum("");setMaximum("");setSelected({brand:[],processor:[],ram:[]});setTouchOnly(false);setLimit(12);}
  const filters = <div className="grid gap-7">
    <form onSubmit={e=>{e.preventDefault();setQuery(searchInput);setLimit(12);}}><p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Search</p><Input aria-label="Search laptops" placeholder="Model or specification" value={searchInput} onChange={e=>setSearchInput(e.target.value)} /><Button type="submit" className="mt-2 w-full">Search</Button></form>
    <div><p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Sort by</p><Select aria-label="Sort laptops" value={sort} onChange={e=>setSort(e.target.value)}><option value="price-low">Price, low to high</option><option value="price-high">Price, high to low</option><option value="name">Model name</option></Select></div>
    <div><p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Purchase price</p><div className="grid grid-cols-2 gap-2"><Input type="number" min="0" aria-label="Minimum price" placeholder="Min" value={minimum} onChange={e=>{setMinimum(e.target.value);setLimit(12);}} /><Input type="number" min="0" aria-label="Maximum price" placeholder="Max" value={maximum} onChange={e=>{setMaximum(e.target.value);setLimit(12);}} /></div></div>
    {facets.map(f=><div key={f.key}><p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{f.title}</p><div className="grid gap-2">{[...new Set(products.map(p=>p[f.key]))].sort().map(value=><label key={value} className="flex cursor-pointer items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 accent-primary" checked={selected[f.key].includes(value)} onChange={()=>{setSelected({...selected,[f.key]:selected[f.key].includes(value) ? selected[f.key].filter(v=>v!==value) : [...selected[f.key],value]});setLimit(12);}} /><span className="flex-1">{value}</span><span className="text-xs text-muted-foreground">{products.filter(p=>p[f.key]===value).length}</span></label>)}</div></div>)}
    <label className="flex cursor-pointer items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 accent-primary" checked={touchOnly} onChange={e=>{setTouchOnly(e.target.checked);setLimit(12);}} />Touchscreen only</label>
    <Button variant="outline" onClick={clear}>Clear filters</Button>
  </div>;
  return <section className="container-page py-8" aria-label="Laptops for sale">
    <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
      <aside className="hidden lg:block"><div className="sticky top-[180px] max-h-[calc(100dvh-196px)] overflow-y-auto overscroll-contain rounded-lg border bg-card p-4 xl:top-[108px] xl:max-h-[calc(100dvh-124px)]">{filters}</div></aside>
      <div className="min-w-0">
        <details className="mb-4 rounded-lg border bg-card p-4 lg:hidden"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold"><span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4" aria-hidden />Filters</span><span>{filtered.length} items</span></summary><div className="mt-5">{filters}</div></details>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted-foreground" aria-live="polite">{filtered.length} products</p><Link href="/pre-owned/enquire" className="text-sm font-semibold text-primary">Need help choosing? Send an enquiry →</Link></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.slice(0,limit).map(p=><Link key={p.id} href={`/pre-owned/${p.id}`} prefetch={false} className="group overflow-hidden rounded-lg border bg-card transition hover:border-primary">
            <div className="relative aspect-[4/3] bg-muted"><Badge className="absolute left-3 top-3 z-10 bg-primary text-primary-foreground">Pre-owned</Badge><Image src={p.image.replace('/shop/', '/shop/thumbnails/')} alt={`${p.model} — model illustration`} fill loading="eager" unoptimized sizes="(max-width: 768px) 100vw, 30vw" className="object-contain p-3 transition duration-300 group-hover:scale-105" /></div>
            <div className="grid gap-3 p-4"><div><h2 className="line-clamp-2 min-h-12 font-semibold">{p.model}{p.touchscreen ? " Touchscreen" : ""}</h2><p className="mt-1 text-xs text-muted-foreground">Stock: {p.stockId}</p></div><div className="flex flex-wrap gap-2 text-xs">{shopSpecs(p).slice(0,3).map(s=><Badge key={s.label} variant="outline">{s.value}</Badge>)}</div><div><p className="text-xs text-muted-foreground">Purchase price</p><p className="text-lg font-semibold">{formatNaira(p.price)}</p></div>{p.notes && <p className="line-clamp-2 text-xs leading-5 text-amber-900">Condition: {p.notes}</p>}<p className="text-xs font-medium text-primary">View specifications & condition →</p></div>
          </Link>)}
        </div>
        {!filtered.length && <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">No product matches these filters. Adjust the filters or <button onClick={clear} className="font-semibold text-primary underline">clear filters</button>.</div>}
        {filtered.length>limit && <div className="mt-8 flex justify-center"><Button variant="outline" onClick={()=>setLimit(limit+12)}>Load next</Button></div>}
      </div>
    </div>
  </section>;
}

