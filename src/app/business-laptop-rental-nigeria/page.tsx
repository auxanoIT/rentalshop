import { UseCasePageTemplate } from "@/components/seo/use-case-page-template";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Business Laptop Rental in Nigeria | Rent Laptops for Corporate Projects",
  description:
    "Rent laptops and IT equipment for businesses in Nigeria. ITShop supports corporate projects, temporary staff, office expansion, meetings, onboarding, and bulk laptop rental with flexible rental periods.",
  path: "/business-laptop-rental-nigeria",
});

export default function BusinessLaptopRentalPage() {
  return (
    <UseCasePageTemplate
      heroH1="Business Laptop Rental in Nigeria"
      heroSubtext="Need laptops for your team without buying new devices? ITShop helps Nigerian businesses rent reliable laptops and IT equipment for short-term projects, temporary staff, training, meetings, onboarding, and office expansion."
      heroPrimaryCta="Rent Laptops for Business"
      heroPrimaryCtaHref="/equipment/laptops"
      heroSecondaryCta="Request Bulk Quote"
      heroSecondaryCtaHref="/contact"
      heroImage="/images/use-cases/hero-businesses.webp"
      heroImageAlt="Nigerian business professionals in a modern corporate boardroom using rental laptops"
      section1Heading="Why Businesses Rent from ITShop"
      section1Subheading="Businesses trust ITShop for reliable IT equipment rentals in situations like these:"
      section1Items={[
        "Temporary staff laptop rental",
        "Laptop rental for corporate projects",
        "Office expansion without buying equipment",
        "Short-term laptop rental for meetings and presentations",
        "Devices for consultants and contract staff",
        "Laptops for onboarding and staff training",
        "Backup devices during IT downtime",
        "Business laptops for field operations",
      ]}
      section1Image="/images/use-cases/businesses.webp"
      section1ImageAlt="Nigerian business team in a meeting using rental laptops"
      section2Eyebrow="Why rent with ITShop"
      section2Heading="Benefits for Businesses"
      section2Benefits={[
        {
          title: "Reduce Upfront Cost",
          description:
            "Avoid heavy capital spending on devices that may only be needed for a short period.",
          icon: "cost",
        },
        {
          title: "Scale Quickly",
          description:
            "Rent 1 laptop or bulk devices depending on the size of your team or project.",
          icon: "scale",
        },
        {
          title: "Stay Flexible",
          description:
            "Choose daily, weekly, monthly, or long-term rental depending on your business need.",
          icon: "flexible",
        },
        {
          title: "Get Work-Ready Devices",
          description:
            "Rent laptops with clear specifications, tested condition, and business-friendly configurations.",
          icon: "devices",
        },
        {
          title: "Support Future Growth",
          description:
            "As your technology needs expand, ITShop can also support monitors, projectors, printers, scanners, desktops, and other office equipment.",
          icon: "growth",
        },
      ]}
      section4Steps={[
        {
          title: "Select equipment",
          description:
            "Select the laptop or equipment you need from the catalogue.",
        },
        {
          title: "Choose quantity & duration",
          description: "Choose the quantity and your rental duration.",
        },
        {
          title: "Submit business details",
          description: "Submit your business details through guest checkout.",
        },
        {
          title: "Pay the rental fee",
          description: "Pay the rental fee online or by bank transfer.",
        },
        {
          title: "Provide verification",
          description: "Provide required verification documents for review.",
        },
        {
          title: "Receive delivery",
          description: "Receive delivery and start using your devices.",
        },
        {
          title: "Return equipment",
          description: "Return the equipment at the end of the rental period.",
        },
      ]}
      relatedPages={[
        {
          href: "/laptop-rental-for-training-centres-nigeria",
          label: "Laptop rental for training centres",
        },
        {
          href: "/remote-team-laptop-rental-nigeria",
          label: "Remote team laptop rental",
        },
        { href: "/bulk-laptop-rental", label: "Bulk laptop rental" },
        { href: "/laptop-rental-price", label: "Laptop rental prices" },
        { href: "/equipment/laptops", label: "View laptop products" },
        { href: "/how-it-works", label: "How rental works" },
      ]}
      breadcrumbs={[
        { name: "Home", href: "/" },
        {
          name: "Business Laptop Rental",
          href: "/business-laptop-rental-nigeria",
        },
      ]}
    />
  );
}
