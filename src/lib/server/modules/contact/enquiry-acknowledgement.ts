import { SALES_EMAIL, SALES_PHONE } from "@/lib/shop";

function escapeHtml(value:string) {
  return value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]!));
}

export function enquiryAcknowledgement({name,reference,model}: {name:string;reference:string;model?:string}) {
  const text=`Hello ${name},\n\nThank you for contacting ITshop. We have received your enquiry${model ? ` about the ${model}` : ""}. Our team will review your request and reach out to you as soon as possible using your preferred contact method.\n\nEnquiry reference: ${reference}\n\nIf you have anything to add, simply reply to this email.\n\nITshop Sales Team\n${SALES_EMAIL}\n${SALES_PHONE}`;
  const html=`<!doctype html><html lang="en"><body style="margin:0;background:#f4f9f6;font-family:Arial,sans-serif;color:#111812"><div style="max-width:560px;margin:32px auto;padding:32px;background:#fff;border:1px solid #d9e2dc;border-radius:12px"><p style="font-size:24px;font-weight:bold;color:#087443;margin:0 0 28px">ITshop</p><h1 style="font-size:26px;line-height:1.3">We’ve received your enquiry</h1><p style="line-height:1.8">Hello ${escapeHtml(name)},</p><p style="line-height:1.8">Thank you for contacting ITshop. We have received your enquiry${model ? ` about the <strong>${escapeHtml(model)}</strong>` : ""}.</p><p style="line-height:1.8">Our team will review your request and reach out to you as soon as possible using your preferred contact method.</p><div style="margin:24px 0;padding:16px;background:#edf7f1;border-radius:8px"><p style="font-size:12px;color:#647067;margin:0 0 6px">ENQUIRY REFERENCE</p><p style="font-size:12px;word-break:break-all;margin:0">${escapeHtml(reference)}</p></div><p style="line-height:1.8">If you have anything to add, simply reply to this email.</p><p style="line-height:1.8">ITshop Sales Team<br /><a href="mailto:${SALES_EMAIL}" style="color:#087443">${SALES_EMAIL}</a><br />${SALES_PHONE}</p></div></body></html>`;
  return {text,html};
}
