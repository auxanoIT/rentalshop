import { PolicyPageTemplate } from "@/components/site/policy-page-template";
import { getFallbackPolicyPage } from "@/lib/policies";
import { getPolicyPageFromSanity } from "@/lib/sanity/queries";
import { buildMetadata } from "@/lib/seo";

const slug = "privacy-policy";
const fallback = getFallbackPolicyPage(slug);

export async function generateMetadata() {
  if (!fallback) return {};
  const page = await getPolicyPageFromSanity(slug, fallback);
  return buildMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: `/${slug}`,
    noIndex: page.noIndex
  });
}

export default async function PrivacyPolicyPage() {
  if (!fallback) return null;
  const page = await getPolicyPageFromSanity(slug, fallback);
  return <PolicyPageTemplate page={{...page, body: [...page.body, {
    style: "h2", text: "Website analytics"
  }, {
    text: "We use Google Analytics to understand visits to our public laptop sales and rental landing pages, successful enquiry submissions, and clicks to call or open WhatsApp. Google Analytics may use cookies and process technical information about your browser and device. We do not include the name, email address, phone number, or message you enter in the enquiry form in our analytics events. Contact support@itshop.ng with questions about this use of data."
  }]}} />;
}
