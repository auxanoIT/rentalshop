export type PolicyBlock = {
  style?: string;
  listItem?: string;
  text: string;
};

export type PolicyPageContent = {
  title: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  body: PolicyBlock[];
  lastUpdated?: string;
  version?: string;
  noIndex?: boolean;
};

export const fallbackPolicyPages: Record<string, PolicyPageContent> = {
  "terms-and-conditions": {
    title: "Terms and Conditions",
    slug: "terms-and-conditions",
    seoTitle: "Terms and Conditions | ITShop Equipment Leasing",
    seoDescription:
      "Read the terms and conditions for renting laptops and IT equipment from ITShop Equipment Leasing in Nigeria.",
    lastUpdated: "2026-07-07",
    version: "1.0",
    body: [
      {
        style: "h2",
        text: "Use of ITShop rental services"
      },
      {
        text:
          "By using ITShop Equipment Leasing, requesting a quote, submitting checkout details, or renting equipment, you agree to provide accurate contact, delivery, rental-purpose, and payment information."
      },
      {
        text:
          "ITShop may review each order before approval. Availability, delivery schedule, payment confirmation, document review, security deposit, and device suitability may be confirmed by admin before release."
      },
      {
        style: "h2",
        text: "Rental pricing and payment"
      },
      {
        text:
          "Prices displayed on the website are rental estimates unless expressly confirmed in writing. Delivery fees, security deposits, damage fees, special configuration charges, and overdue fees may be reviewed separately where applicable."
      },
      {
        text:
          "Orders are not considered confirmed until payment, stock, rental dates, customer details, and any required documents have been reviewed and accepted."
      },
      {
        style: "h2",
        text: "Customer responsibility"
      },
      {
        text:
          "Customers are responsible for using rented equipment carefully, keeping it secure, and returning it on or before the agreed return date in the same working condition, subject to normal usage."
      },
      {
        text:
          "Loss, avoidable damage, late return, missing accessories, or unauthorised transfer of equipment may attract additional charges after inspection."
      },
      {
        style: "h2",
        text: "Returns, inspection, and order closure"
      },
      {
        text:
          "Returned devices may be inspected before an order is fully closed. ITShop may record device condition, missing items, damage, overdue days, or final settlement notes before confirming closure."
      },
      {
        style: "h2",
        text: "Changes to these terms"
      },
      {
        text:
          "ITShop may update these terms as the service grows. The latest version published on this page applies to website use and new rental requests."
      }
    ]
  },
  "rental-agreement": {
    title: "Rental Agreement",
    slug: "rental-agreement",
    seoTitle: "Rental Agreement | ITShop Equipment Leasing",
    seoDescription:
      "Read ITShop's laptop and IT equipment rental agreement, including customer responsibilities, payment, equipment care, returns, inspection, and fees.",
    lastUpdated: "2026-07-07",
    version: "1.0",
    body: [
      {
        text:
          "Customers must provide accurate rental details, contact information, delivery address, and verification documents when requested. Equipment remains the property of ITShop.ng or its equipment partners during the rental period."
      },
      {
        text:
          "Checkout totals estimate rental charges. Security deposit, delivery charges, damage fees, loss fees, and special configuration charges may be reviewed and communicated separately by admin."
      },
      {
        text:
          "Customers must return equipment on or before the return date in the same condition received, subject to normal usage. Admin inspection determines final closure."
      }
    ]
  },
  "delivery-return-policy": {
    title: "Delivery and Return Policy",
    slug: "delivery-return-policy",
    seoTitle: "Delivery and Return Policy | ITShop Equipment Leasing",
    seoDescription:
      "Read ITShop delivery and return policy for laptop and IT equipment rentals in Nigeria, including timing, inspection, overdue returns, and order closure.",
    lastUpdated: "2026-07-07",
    version: "1.0",
    body: [
      {
        text:
          "Delivery availability, schedule, and delivery fee are confirmed during admin review. Orders are not considered ready for delivery until payment, documents, inventory, and deposit notes are resolved."
      },
      {
        text:
          "Return schedules are tracked by admin. Returned devices may be marked as returned, under inspection, cleared, damaged, or lost depending on inspection outcome."
      },
      {
        text:
          "Overdue, damaged, or missing equipment can attract additional charges according to the final agreement communicated for the order."
      }
    ]
  },
  "privacy-policy": {
    title: "Privacy Policy",
    slug: "privacy-policy",
    seoTitle: "Privacy Policy | ITShop Equipment Leasing",
    seoDescription:
      "Learn how ITShop protects rental customer data, identity documents, payment records, and contact details for laptop and IT equipment orders in Nigeria.",
    lastUpdated: "2026-07-14",
    version: "1.0",
    body: [
      {
        style: "h2",
        text: "Information used for rental verification"
      },
      {
        text: "ITShop collects contact, delivery, rental, payment, and identity information needed to review rental requests, prevent fraud, deliver equipment, manage returns, and meet legal obligations. Individuals may provide a NIN and date of birth. Companies and institutions provide representative and registration documents."
      },
      {
        style: "h2",
        text: "NIN verification and document storage"
      },
      {
        text: "The complete NIN is sent securely to Dojah for a one-time government-record lookup and is not stored in the ITShop database. ITShop retains only a protected hash, the final four digits, match results, and review history. Uploaded identity documents are kept in private Cloudflare R2 storage and are available only through short-lived administrative links."
      },
      {
        style: "h2",
        text: "Sharing and purpose limitation"
      },
      {
        text: "Identity information is used only for rental verification, fraud prevention, payment and refund handling, delivery approval, dispute resolution, and lawful compliance. ITShop does not sell identity information. Service providers receive only the data necessary to perform their contracted function."
      },
      {
        style: "h2",
        text: "Retention and customer rights"
      },
      {
        text: "ITShop retains order and verification records only for the operational, security, accounting, and legal period that applies to the rental. Customers may contact ITShop to request access, correction, or deletion where the law permits. Some records may need to be retained for active rentals, disputes, fraud prevention, or legal obligations."
      },
      {
        style: "h2",
        text: "Security and contact"
      },
      {
        text: "ITShop uses access controls, private object storage, masked identifiers, signed links, and audit records to protect customer data. Privacy requests or concerns can be submitted through the ITShop contact page."
      }
    ]
  }
};

export function getFallbackPolicyPage(slug: string) {
  return fallbackPolicyPages[slug] ?? null;
}
