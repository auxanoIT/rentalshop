import { UseCasePageTemplate } from "@/components/seo/use-case-page-template";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Remote Team Laptop Rental in Nigeria | Rent Devices for Staff and Field Teams",
  description:
    "Rent laptops for remote teams, temporary staff, freelancers, consultants, and field workers in Nigeria. ITShop helps businesses equip distributed teams with flexible device rental.",
  path: "/remote-team-laptop-rental-nigeria",
});

export default function RemoteTeamLaptopRentalPage() {
  return (
    <UseCasePageTemplate
      heroH1="Remote Team Laptop Rental in Nigeria"
      heroSubtext="Equip your remote staff without buying new laptops for every hire. ITShop helps businesses rent laptops and work devices for remote teams, temporary staff, field workers, consultants, and project-based teams across Nigeria."
      heroPrimaryCta="Equip Your Remote Team"
      heroPrimaryCtaHref="/equipment/laptops"
      heroSecondaryCta="Request Team Quote"
      heroSecondaryCtaHref="/contact"
      heroImage="/images/use-cases/hero-remote-clean.webp"
      heroImageAlt="Nigerian remote workers using rental laptops at various home office setups"
      section1Heading="Why Remote Teams Rent from ITShop"
      section1Subheading="Remote teams, distributed workforces, and project-based teams rely on ITShop for IT equipment for:"
      section1Items={[
        "Laptop rental for remote employees",
        "Devices for temporary staff",
        "Laptops for consultants and freelancers",
        "Field team device rental",
        "Project team laptop rental",
        "Work-from-home equipment support",
        "Short-term staff onboarding",
        "Devices for distributed operations",
      ]}
      section1Image="/images/use-cases/remote.webp"
      section1ImageAlt="Nigerian remote worker using a rental laptop at a home office"
      section2Eyebrow="Why rent with ITShop"
      section2Heading="Benefits for Remote Teams"
      section2Benefits={[
        {
          title: "Equip Staff Faster",
          description:
            "Provide laptops for team members when work needs to start immediately.",
          icon: "delivery",
        },
        {
          title: "Control Hardware Cost",
          description:
            "Rent devices for the project period instead of buying for every worker.",
          icon: "cost",
        },
        {
          title: "Support Flexible Hiring",
          description:
            "Great for contract staff, temporary staff, and project teams.",
          icon: "support",
        },
        {
          title: "Keep Operations Moving",
          description:
            "When a staff laptop fails or a team grows suddenly, rental devices help you continue work.",
          icon: "verified",
        },
        {
          title: "Match Device Specs to Workload",
          description:
            "Choose lighter specs for admin work or higher specs for heavy productivity tasks.",
          icon: "devices",
        },
      ]}
      section4Steps={[
        {
          title: "Share requirements",
          description: "Share your team size and device requirement.",
        },
        {
          title: "Choose specs & duration",
          description: "Choose laptop specifications and rental duration.",
        },
        {
          title: "Submit details",
          description: "Submit staff or company details.",
        },
        {
          title: "Complete payment",
          description: "Complete payment and verification.",
        },
        {
          title: "Receive devices",
          description: "Receive devices for your team.",
        },
        {
          title: "Extend or return",
          description: "Extend or return at the end of the rental period.",
        },
      ]}
      relatedPages={[
        {
          href: "/business-laptop-rental-nigeria",
          label: "Business laptop rental",
        },
        {
          href: "/laptop-rental-for-individuals-nigeria",
          label: "Individual laptop rental",
        },
        { href: "/bulk-laptop-rental", label: "Bulk laptop rental" },
        { href: "/laptop-rental-price", label: "Laptop rental prices" },
        { href: "/equipment/laptops", label: "View laptop products" },
        { href: "/how-it-works", label: "How rental works" },
      ]}
      breadcrumbs={[
        { name: "Home", href: "/" },
        {
          name: "Remote Team Laptop Rental",
          href: "/remote-team-laptop-rental-nigeria",
        },
      ]}
    />
  );
}
