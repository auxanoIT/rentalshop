import {
  ArrowRight,
  ChevronDown,
  CircleHelp,
  CreditCard,
  FileCheck2,
  Laptop,
  MessageCircle,
  PackageCheck,
  Users
} from "lucide-react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqGroup = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: readonly FaqItem[];
};

const faqGroups: readonly FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    description: "What to know before selecting a device and rental period.",
    icon: Laptop,
    items: [
      {
        question: "What is the minimum laptop rental period?",
        answer:
          "One laptop has a 7-day minimum rental period. Bulk rentals of 10 laptops or more can be reviewed from 2 days upward."
      },
      {
        question: "Do I need to create an account before renting?",
        answer:
          "No. ITShop uses guest checkout. We create the customer and rental records securely after you submit your order."
      },
      {
        question: "Who can rent equipment from ITShop?",
        answer:
          "Individuals aged 18 or older, businesses, schools, training centres, NGOs, institutions, event teams, and other organisations can submit rental orders."
      },
      {
        question: "Can I rent more than one laptop?",
        answer:
          "Yes. Choose the required quantity on the product page. For 10 or more laptops, you can also use the bulk rental request so delivery, specifications, and timing can be reviewed as one order."
      }
    ]
  },
  {
    id: "pricing-payment",
    title: "Pricing and payment",
    description: "How rental totals, stock requests, deposits, and payment work.",
    icon: CreditCard,
    items: [
      {
        question: "How is my laptop rental price calculated?",
        answer:
          "The rental total is based on the selected device, quantity, rental dates, and active pricing rules. Your checkout summary validates the amount before payment."
      },
      {
        question: "Is delivery included in the displayed product price?",
        answer:
          "The product price covers the equipment rental. Any delivery estimate is shown separately during checkout and may be reviewed against the final address."
      },
      {
        question: "Is a security deposit included in checkout?",
        answer:
          "No. A security deposit is not included by default. If one is required for your order, ITShop will communicate the amount and terms during admin review."
      },
      {
        question: "How do I pay for my rental?",
        answer:
          "Checkout uses Paystack for secure online payment. Manually arranged payment options may be available for approved business or bulk orders after you contact ITShop."
      },
      {
        question: "What happens if I request more units than are currently in stock?",
        answer:
          "The checkout marks the order as a stock request. ITShop will confirm availability, delivery timing, or suitable alternatives before the equipment is released."
      },
      {
        question: "What happens if a paid order cannot be approved?",
        answer:
          "If a paid order is declined during identity, document, stock, or fulfilment review, the payment is marked for refund and ITShop completes the refund through the applicable payment process."
      }
    ]
  },
  {
    id: "identity-documents",
    title: "Identity and documents",
    description: "Why verification is required and how your information is handled.",
    icon: FileCheck2,
    items: [
      {
        question: "Why does ITShop verify my identity?",
        answer:
          "Rental equipment remains the property of ITShop. Identity verification helps reduce fraud, protect the devices, and connect each rental to the correct customer."
      },
      {
        question: "What do individual customers need for verification?",
        answer:
          "Individuals provide their first and last name, date of birth, 11-digit NIN, consent, and a clear NIN slip or card. Customers must be at least 18 years old."
      },
      {
        question: "Does ITShop store my complete NIN?",
        answer:
          "No. ITShop does not store your complete NIN. We retain a protected hash and the last four digits for security and audit purposes. When automated verification is enabled, the complete number is sent securely to the identity provider only for the lookup."
      },
      {
        question: "Why do I need to upload my NIN document?",
        answer:
          "The NIN slip or card supports identity confirmation and helps protect rental equipment. ITShop will contact you if a clearer or corrected document is needed before delivery."
      },
      {
        question: "What documents do companies and institutions provide?",
        answer:
          "Organisation rentals require registration evidence, a representative ID, and an authorisation letter connecting the representative to the rental."
      },
      {
        question: "Which identity-document file formats are accepted?",
        answer:
          "You can upload PDF, JPG, PNG, or WebP files up to 8 MB each. Files should be complete, readable, and free from glare or heavy cropping."
      }
    ]
  },
  {
    id: "delivery-returns",
    title: "Delivery, tracking, and returns",
    description: "What happens after payment and while the equipment is with you.",
    icon: PackageCheck,
    items: [
      {
        question: "Does payment mean my equipment is immediately dispatched?",
        answer:
          "Payment reserves the order for review. Identity documents, stock, delivery details, and any required deposit must be approved before equipment enters delivery preparation."
      },
      {
        question: "How can I track my order without an account?",
        answer:
          "After checkout, ITShop displays and emails a private tracking link. It shows payment, preparation, delivery, active rental, and return updates."
      },
      {
        question: "How long does delivery take?",
        answer:
          "Delivery timing depends on stock, quantity, device preparation, document approval, and your address. ITShop confirms the delivery window after reviewing the completed order."
      },
      {
        question: "Can someone else receive the equipment for me?",
        answer:
          "Tell ITShop before dispatch if an authorised representative will receive the order. Additional confirmation or identification may be requested before handover."
      },
      {
        question: "Can I extend my rental period?",
        answer:
          "Contact ITShop before the return date. Extensions depend on availability and become active only after the new dates and additional rental charge are confirmed."
      },
      {
        question: "What happens when my return date is close?",
        answer:
          "Your tracking page and email notifications remind you about the return date. ITShop will coordinate the return or approved extension with you."
      },
      {
        question: "What should I do if equipment is damaged, lost, or stolen?",
        answer:
          "Contact ITShop immediately and do not attempt an unauthorised repair. The rental agreement and inspection record determine the next steps and any applicable cost."
      }
    ]
  },
  {
    id: "business-bulk",
    title: "Business and bulk rentals",
    description: "Planning larger orders, custom specifications, and temporary projects.",
    icon: Users,
    items: [
      {
        question: "Can ITShop supply laptops for training or CBT exams?",
        answer:
          "Yes. Submit the quantity, dates, venue, required applications, and preferred specifications early so stock, setup, and delivery can be planned together."
      },
      {
        question: "Can I request a special laptop specification?",
        answer:
          "Yes. Use the special specification request for custom RAM, storage, processor, operating system, software, quantity, or another device type."
      },
      {
        question: "Can required software be installed before delivery?",
        answer:
          "Add the software and configuration requirements to your order notes or bulk request. ITShop will confirm licensing, compatibility, setup time, and any additional charge."
      },
      {
        question: "How early should I book a bulk rental?",
        answer:
          "Book as early as possible, especially for large quantities or fixed event dates. More notice gives ITShop time to align stock, prepare devices, and confirm one delivery window."
      }
    ]
  }
] as const;

const faqs = faqGroups.flatMap((group) => [...group.items]);

export const metadata = buildMetadata({
  title: "Laptop Rental FAQ Nigeria | ITShop Equipment Leasing",
  description:
    "Answers about laptop rental prices, NIN verification, payment, delivery, tracking, bulk orders, documents, and returns in Nigeria.",
  path: "/faq"
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <main>
        <section className="border-b bg-secondary/35">
          <div className="container-page py-14 text-center sm:py-18">
            <div className="mx-auto grid h-11 w-11 place-items-center rounded-md bg-primary text-primary-foreground">
              <CircleHelp className="h-5 w-5" aria-hidden />
            </div>
            <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold sm:text-4xl">
              Questions about renting from ITShop
            </h1>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">
              Clear answers about prices, identity checks, payment, delivery, tracking, returns, and bulk laptop rentals in Nigeria.
            </p>

            <nav aria-label="FAQ categories" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium">
              {faqGroups.map((group) => (
                <a key={group.id} href={`#${group.id}`} className="border-b border-transparent pb-1 hover:border-primary hover:text-primary">
                  {group.title}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <div className="container-page grid gap-12 py-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:py-16">
          <aside className="h-fit lg:sticky lg:top-28">
            <p className="text-sm font-semibold text-primary">Need personal help?</p>
            <h2 className="mt-2 text-2xl font-semibold">Talk to the rental team</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Send your device, quantity, dates, and location. We will help you choose the right rental route.
            </p>
            <div className="mt-5 grid gap-3">
              <a
                href="https://wa.me/2348062218546"
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants(), "w-full")}
              >
                <MessageCircle aria-hidden />
                Chat on WhatsApp
              </a>
              <Link href="/contact" className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
                Contact ITShop
              </Link>
            </div>
          </aside>

          <div className="min-w-0 divide-y">
            {faqGroups.map((group) => {
              const Icon = group.icon;
              return (
                <section key={group.id} id={group.id} className="scroll-mt-32 py-10 first:pt-0">
                  <div className="flex items-start gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold">{group.title}</h2>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{group.description}</p>
                    </div>
                  </div>

                  <div className="mt-6 border-t">
                    {group.items.map((faq) => (
                      <details key={faq.question} className="group border-b">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold marker:content-none">
                          <span>{faq.question}</span>
                          <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden />
                        </summary>
                        <p className="max-w-3xl pb-5 pr-10 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        <section className="border-y bg-primary text-primary-foreground">
          <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Ready to choose your rental laptop?</h2>
              <p className="mt-2 text-sm text-primary-foreground/80">Compare available devices, dates, and daily rental prices.</p>
            </div>
            <Link href="/equipment/laptops" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "shrink-0")}>
              Browse laptops
              <ArrowRight aria-hidden />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
