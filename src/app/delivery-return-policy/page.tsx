import { buildMetadata } from "@/lib/seo";
import { PolicyPageTemplate } from "@/components/site/policy-page-template";
import { getFallbackPolicyPage } from "@/lib/policies";
import { getPolicyPageFromSanity } from "@/lib/sanity/queries";

const slug = "delivery-return-policy";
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

export default async function DeliveryReturnPolicyPage() {
  if (!fallback) return null;
  const page = await getPolicyPageFromSanity(slug, fallback);

  return <PolicyPageTemplate page={page} />;
}
