"use client";

import Script from "next/script";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function ChatWidget() {
  const pathname = usePathname();
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(()=>{
    const onReady = ()=>setReady(true);
    const onFailed = ()=>setFailed(true);
    window.addEventListener("itshop-chat-ready",onReady);
    window.addEventListener("itshop-chat-failed",onFailed);
    return ()=>{window.removeEventListener("itshop-chat-ready",onReady);window.removeEventListener("itshop-chat-failed",onFailed);};
  },[]);
  if(pathname === "/pre-owned/enquire") return null;
  return <>
    {!ready && !failed && <button type="button" disabled={requested} onClick={()=>setRequested(true)} className="fixed bottom-5 right-5 z-40 flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#06633a] disabled:opacity-80"><MessageCircle className="h-5 w-5" aria-hidden />{requested ? "Loading chat…" : "Chat with us"}</button>}
    {failed && <div role="status" className="fixed bottom-20 right-5 z-40 max-w-xs rounded-lg border bg-white p-4 text-sm shadow-lg">Chat could not load. <a href="/contact" className="font-semibold text-primary underline">Contact our team</a>.</div>}
    {requested && <Script id="tawk-loader" strategy="afterInteractive">{`
      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_API.onLoad = function () { window.Tawk_API.maximize(); window.dispatchEvent(new Event('itshop-chat-ready')); };
      var chatScript = document.createElement('script');
      chatScript.async = true;
      chatScript.src = 'https://embed.tawk.to/6a589a29e816a01d46391fce/1jtl1kd3n';
      chatScript.charset = 'UTF-8';
      chatScript.setAttribute('crossorigin', '*');
      chatScript.onerror = function () { window.dispatchEvent(new Event('itshop-chat-failed')); };
      document.head.appendChild(chatScript);
    `}</Script>}
  </>;
}
