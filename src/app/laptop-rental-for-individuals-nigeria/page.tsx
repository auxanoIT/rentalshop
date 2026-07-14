import { UseCasePageTemplate } from "@/components/seo/use-case-page-template";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Laptop Rental for Individuals in Nigeria | Rent a Laptop for Work, Exams and Projects",
  description:
    "Rent a laptop in Nigeria for work, exams, interviews, freelance jobs, coding, design, business tasks, travel, and urgent personal use. Flexible daily, weekly, and monthly rental options.",
  path: "/laptop-rental-for-individuals-nigeria",
});

export default function IndividualsLaptopRentalPage() {
  return (
    <UseCasePageTemplate
      heroH1="Laptop Rental for Individuals in Nigeria"
      heroSubtext="Need a laptop but not ready to buy one? ITShop helps individuals rent reliable laptops for work, exams, interviews, freelance jobs, coding, design, business tasks, and urgent personal needs."
      heroPrimaryCta="Rent a Laptop Today"
      heroPrimaryCtaHref="/equipment/laptops"
      heroSecondaryCta="Request Special Specs"
      heroSecondaryCtaHref="/equipment/laptops/special-laptop-specification-request"
      heroImage="/images/use-cases/hero-individuals.webp"
      heroImageAlt="Young Nigerian professional using a rental laptop at a modern co-working space"
      section1Heading="Get the Laptop You Need Without Buying Immediately"
      section1Subheading="Rent for what matters, return when done"
      section1Items={[
        "Laptop rental for exams",
        "Laptop rental for online interviews",
        "Laptop rental for freelance jobs",
        "Laptop rental for coding",
        "Laptop rental for design work",
        "Laptop rental for business tasks",
        "Laptop rental for travel",
        "Laptop rental for urgent work",
        "Temporary laptop rental while repairing your own device",
      ]}
      section1Image="/images/use-cases/individuals.webp"
      section1ImageAlt="Young Nigerian freelancer using a rental laptop at a co-working space"
      section2Eyebrow="Why rent with ITShop"
      section2Heading="Benefits for Individuals"
      section2Benefits={[
        {
          title: "Avoid Emergency Purchase",
          description:
            "Rent a laptop when you need one urgently without spending heavily to buy.",
          icon: "cost",
        },
        {
          title: "Choose Based on Your Work",
          description:
            "Select the laptop specification that matches your task.",
          icon: "devices",
        },
        {
          title: "Flexible Rental Duration",
          description:
            "Rent for days, weeks, months, or longer depending on your need.",
          icon: "flexible",
        },
        {
          title: "Simple Guest Checkout",
          description:
            "You do not need to create an account before placing a rental order.",
          icon: "verified",
        },
        {
          title: "Clear Rental Process",
          description:
            "You see the price, select the rental period, submit your details, and complete the rental request.",
          icon: "secure",
        },
      ]}
      section4Steps={[
        {
          title: "Choose a laptop",
          description: "Choose the laptop specification you need.",
        },
        {
          title: "Select rental period",
          description: "Select your rental period.",
        },
        {
          title: "Fill in your details",
          description: "Fill in your name, phone number, email, and address.",
        },
        {
          title: "Upload documents",
          description: "Upload or send verification documents.",
        },
        { title: "Pay the fee", description: "Pay the rental fee." },
        { title: "Receive your laptop", description: "Receive your laptop." },
        {
          title: "Return on time",
          description: "Return it at the agreed date.",
        },
      ]}
      relatedPages={[
        {
          href: "/business-laptop-rental-nigeria",
          label: "Business laptop rental",
        },
        {
          href: "/remote-team-laptop-rental-nigeria",
          label: "Remote team laptop rental",
        },
        { href: "/laptop-rental-price", label: "Laptop rental prices" },
        { href: "/laptop-rental-lagos", label: "Laptop rental Lagos" },
        { href: "/equipment/laptops", label: "View laptop products" },
        { href: "/how-it-works", label: "How rental works" },
      ]}
      breadcrumbs={[
        { name: "Home", href: "/" },
        {
          name: "Individual Laptop Rental",
          href: "/laptop-rental-for-individuals-nigeria",
        },
      ]}
    />
  );
}
