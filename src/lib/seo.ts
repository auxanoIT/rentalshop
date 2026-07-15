import type { Metadata } from "next";

import { getSiteUrl } from "@/lib/utils";

type SeoOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  openGraphType?: "website" | "article";
  publishedTime?: string;
};

export function buildMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex,
  openGraphType = "website",
  publishedTime
}: SeoOptions): Metadata {
  const siteUrl = getSiteUrl();
  const canonical = new URL(path, siteUrl).toString();
  const ogImage = image
    ? new URL(image, siteUrl).toString()
    : new URL("/opengraph-image", siteUrl).toString();

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "ITShop Equipment Leasing",
      images: [{ url: ogImage, width: 1200, height: 630 }],
      locale: "en_NG",
      ...(openGraphType === "article"
        ? { type: "article" as const, ...(publishedTime ? { publishedTime } : {}) }
        : { type: "website" as const })
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage]
    }
  };
}

export function organizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "ITShop Equipment Leasing",
    url: siteUrl,
    logo: new URL("/itshop_logo.svg", siteUrl).toString(),
    email: "support@itshop.ng",
    telephone: "+2348062218546",
    address: {
      "@type": "PostalAddress",
      streetAddress: "26A Adeshina Street, Off Oluwole Phillips, Obafemi Awolowo Way",
      addressLocality: "Ikeja",
      addressRegion: "Lagos",
      addressCountry: "NG"
    },
    parentOrganization: {
      "@type": "Organization",
      name: "ITShop.ng",
      url: "https://itshop.ng"
    },
    areaServed: "Nigeria",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "support@itshop.ng",
      telephone: "+2348062218546",
      areaServed: "NG"
    }
  };
}

export function websiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "ITShop Equipment Leasing",
    url: siteUrl,
    inLanguage: "en-NG",
    publisher: {
      "@id": `${siteUrl}/#organization`
    }
  };
}

export function productJsonLd(product: {
  name: string;
  description: string;
  image: string;
  categorySlug: string;
  slug: string;
  dailyRate: number;
  availableQty?: number;
  status?: string;
  specs?: { brand?: string };
}) {
  const url = `${getSiteUrl()}/equipment/${product.categorySlug}/${product.slug}`;
  const image = new URL(product.image, getSiteUrl()).toString();
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image,
    url,
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: product.specs?.brand || "ITShop"
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: product.dailyRate,
      availability:
        product.status === "ACTIVE" && (product.availableQty ?? 0) > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      businessFunction: "https://purl.org/goodrelations/v1#LeaseOut",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: product.dailyRate,
        priceCurrency: "NGN",
        unitText: "DAY"
      },
      url
    }
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  path: string;
  author?: string;
  publishedAt?: string;
  image?: string;
}) {
  const siteUrl = getSiteUrl();
  const url = new URL(article.path, siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-NG",
    ...(article.image ? { image: new URL(article.image, siteUrl).toString() } : {}),
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    author:
      article.author && article.author !== "ITShop Team"
        ? { "@type": "Person", name: article.author }
        : { "@type": "Organization", name: "ITShop Team", url: siteUrl },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "ITShop Equipment Leasing",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: new URL("/itshop_logo.svg", siteUrl).toString()
      }
    }
  };
}

export function faqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.href, getSiteUrl()).toString()
    }))
  };
}
