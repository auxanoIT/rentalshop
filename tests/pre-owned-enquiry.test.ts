import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";
import { createPreOwnedEnquiry, preOwnedEnquirySchema } from "../src/lib/server/modules/contact/pre-owned-enquiry.service";
import { salesEnquiryUrl, shopProducts } from "../src/lib/shop";

const env={database:process.env.DATABASE_URL,key:process.env.RESEND_API_KEY,from:process.env.RESEND_FROM_EMAIL};
const originalFetch=globalThis.fetch;
const input={submissionId:"349ef819-3ab8-45aa-9cd4-ab367f54ea28",name:"Test Buyer",email:"buyer@example.com",phone:"+234 800 000 0000",city:"Lagos",productId:shopProducts[0].id,quantity:1,preferredContact:"WhatsApp",message:"Please confirm this laptop is available.",website:""};
beforeEach(()=>{delete process.env.DATABASE_URL;delete process.env.RESEND_API_KEY;delete process.env.RESEND_FROM_EMAIL;globalThis.fetch=async()=>{throw new Error("Unexpected outbound network request");};});
after(()=>{globalThis.fetch=originalFetch;for(const [key,value] of Object.entries({DATABASE_URL:env.database,RESEND_API_KEY:env.key,RESEND_FROM_EMAIL:env.from})){if(value===undefined)delete process.env[key];else process.env[key]=value;}});

test("validates lead fields and rejects honeypot, invalid phone and unreasonable quantity",()=>{
  assert.ok(preOwnedEnquirySchema.safeParse(input).success);
  for(const patch of [{website:"spam"},{email:"bad"},{phone:"-------"},{quantity:0},{quantity:51},{message:" "}])assert.equal(preOwnedEnquirySchema.safeParse({...input,...patch}).success,false);
});
test("does not claim success when neither storage nor email is configured",async()=>{
  await assert.rejects(()=>createPreOwnedEnquiry(input),(error:unknown)=>error instanceof Error && "statusCode" in error && error.statusCode===503);
});
test("rejects unknown products before making outbound requests",async()=>{
  await assert.rejects(()=>createPreOwnedEnquiry({...input,productId:"unknown-device"}),/no longer listed/);
});
test("sends one support alert and a separate customer acknowledgement with stable idempotency",async()=>{
  process.env.RESEND_API_KEY="re_test_local_mock";process.env.RESEND_FROM_EMAIL="ITshop <sales@itshop.ng>";
  const messages:{body:Record<string,unknown>;headers:Headers}[]=[];
  globalThis.fetch=async(url,options)=>{
    assert.equal(String(url),"https://api.resend.com/emails");
    messages.push({body:JSON.parse(String(options?.body)),headers:new Headers(options?.headers)});
    return new Response(JSON.stringify({id:"mock-email-id"}),{status:200,headers:{"Content-Type":"application/json"}});
  };
  const result=await createPreOwnedEnquiry({...input,to:"attacker@example.com",price:1});
  assert.equal(result.notificationSent,true);
  assert.equal(result.acknowledgementSent,true);
  assert.equal(messages.length,2);
  const [alert,ack]=messages;
  assert.equal(alert.body.to,"support@itshop.ng");
  assert.equal(alert.body.reply_to,input.email);
  assert.ok(String(alert.body.text).includes(shopProducts[0].stockId));
  assert.ok(String(alert.body.text).includes(input.phone));
  assert.equal(alert.headers.get("idempotency-key"),`preowned-${input.submissionId}`);
  assert.equal(ack.body.to,input.email);
  assert.equal(ack.body.from,"ITshop Sales <support@itshop.ng>");
  assert.equal(ack.body.reply_to,"support@itshop.ng");
  assert.ok(String(ack.body.text).includes("as soon as possible"));
  assert.equal(ack.headers.get("idempotency-key"),`preowned-${input.submissionId}-acknowledgement`);
  assert.ok(!JSON.stringify(messages).includes("elijaho@auxanosolutions.net"));
});
test("customer acknowledgement failure does not discard an accepted enquiry",async()=>{
  process.env.RESEND_API_KEY="re_test_local_mock";process.env.RESEND_FROM_EMAIL="ITshop <sales@itshop.ng>";
  let calls=0;
  globalThis.fetch=async()=>{calls++;return calls===1 ? new Response(JSON.stringify({id:"accepted-alert"}),{status:200}) : new Response(JSON.stringify({name:"validation_error",message:"Mock sender failure"}),{status:422});};
  const result=await createPreOwnedEnquiry(input);
  assert.equal(result.notificationSent,true);assert.equal(result.acknowledgementSent,false);
});
test("returns an error when email provider fails and no database is available",async()=>{
  process.env.RESEND_API_KEY="re_test_local_mock";process.env.RESEND_FROM_EMAIL="ITshop <sales@itshop.ng>";
  globalThis.fetch=async()=>new Response(JSON.stringify({name:"validation_error",message:"Mock failure"}),{status:422,headers:{"Content-Type":"application/json"}});
  await assert.rejects(()=>createPreOwnedEnquiry(input),/could not be sent/);
});
test("all sales WhatsApp links use the new number",()=>{
  for(const product of shopProducts)assert.ok(salesEnquiryUrl(product).startsWith("https://wa.me/2348179793275?"));
});
