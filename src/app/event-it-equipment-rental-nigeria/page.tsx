import { UseCasePageTemplate } from "@/components/seo/use-case-page-template";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Event IT Equipment Rental in Nigeria | Laptops, Projectors, Monitors and Printers",
  description:
    "Rent laptops, projectors, monitors, printers, scanners, and event IT equipment in Nigeria. ITShop supports conferences, seminars, exhibitions, registrations, and corporate events.",
  path: "/event-it-equipment-rental-nigeria",
});

export default function EventEquipmentRentalPage() {
  return (
    <UseCasePageTemplate
      heroH1="Event IT Equipment Rental in Nigeria"
      heroSubtext="Your event should not be slowed down by poor technology. ITShop helps event organisers rent laptops, monitors, projectors, printers, scanners, and other IT equipment for conferences, seminars, exhibitions, registrations, and corporate events."
      heroPrimaryCta="Rent Event Equipment"
      heroPrimaryCtaHref="/equipment/laptops"
      heroSecondaryCta="Request Event Quote"
      heroSecondaryCtaHref="/contact"
      heroImage="/images/use-cases/hero-events.webp"
      heroImageAlt="Professional tech conference in Lagos Nigeria with registration desks using rental laptops and monitors"
      section1Heading="Why Event Organisers Rent from ITShop"
      section1Subheading="From conferences to exhibitions, event organisers trust ITShop for reliable IT equipment for:"
      section1Items={[
        "Laptop rental for conferences",
        "Projector rental for seminars",
        "Monitors for exhibitions and booths",
        "Printers and scanners for registration",
        "Devices for ticketing and check-in",
        "Laptops for event media teams",
        "IT equipment for corporate events",
        "Temporary event office setup",
        "Devices for speakers and facilitators",
      ]}
      section1Image="/images/use-cases/events.webp"
      section1ImageAlt="Conference event registration desk with rental laptops in Lagos"
      section2Eyebrow="Why rent with ITShop"
      section2Heading="Benefits for Event Organisers"
      section2Benefits={[
        {
          title: "Reduce Event Setup Pressure",
          description: "Get the devices you need before the event starts.",
          icon: "delivery",
        },
        {
          title: "Rent Only for Event Duration",
          description:
            "Avoid buying equipment for a one-day, two-day, or weekly event.",
          icon: "flexible",
        },
        {
          title: "Support Multiple Event Roles",
          description:
            "Provide laptops for registration, media, speakers, vendors, and operations teams.",
          icon: "support",
        },
        {
          title: "Improve Guest Experience",
          description:
            "Reliable devices help check-in, presentations, and event coordination run smoothly.",
          icon: "verified",
        },
        {
          title: "Expand Beyond Laptops",
          description:
            "Rent projectors, monitors, printers, scanners, networking devices, and other event technology as the platform grows.",
          icon: "growth",
        },
      ]}
      section4Steps={[
        {
          title: "Share event details",
          description: "Tell us your event type, location, and date.",
        },
        {
          title: "Choose equipment",
          description: "Choose the equipment you need from the catalogue.",
        },
        {
          title: "Select quantity & duration",
          description: "Select quantity and rental duration.",
        },
        {
          title: "Confirm delivery",
          description: "Confirm delivery and return arrangement.",
        },
        { title: "Pay securely", description: "Pay online or by transfer." },
        {
          title: "Receive equipment",
          description: "Receive the equipment before the event.",
        },
        {
          title: "Return after event",
          description: "Return after the event ends.",
        },
      ]}
      relatedPages={[
        {
          href: "/business-laptop-rental-nigeria",
          label: "Business laptop rental",
        },
        { href: "/bulk-laptop-rental", label: "Bulk laptop rental" },
        {
          href: "/it-equipment-rental-nigeria",
          label: "IT equipment rental Nigeria",
        },
        { href: "/laptop-rental-price", label: "Laptop rental prices" },
        { href: "/equipment/laptops", label: "View laptop products" },
        { href: "/how-it-works", label: "How rental works" },
      ]}
      breadcrumbs={[
        { name: "Home", href: "/" },
        {
          name: "Event IT Equipment Rental",
          href: "/event-it-equipment-rental-nigeria",
        },
      ]}
    />
  );
}
