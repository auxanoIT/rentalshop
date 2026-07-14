import { UseCasePageTemplate } from "@/components/seo/use-case-page-template";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "IT Equipment Rental for NGOs and Institutions in Nigeria",
  description:
    "Rent laptops and IT equipment for NGOs, institutions, development projects, field research, community training, digital inclusion programmes, and donor-funded activities in Nigeria.",
  path: "/it-equipment-rental-for-ngos-institutions-nigeria",
});

export default function NgosInstitutionsRentalPage() {
  return (
    <UseCasePageTemplate
      heroH1="IT Equipment Rental for NGOs and Institutions in Nigeria"
      heroSubtext="Deliver your project without buying every device. ITShop supports NGOs, institutions, development organisations, and project teams with laptop and IT equipment rental for training, research, fieldwork, digital inclusion, and community programmes."
      heroPrimaryCta="Rent for Your Project"
      heroPrimaryCtaHref="/equipment/laptops"
      heroSecondaryCta="Request Institutional Quote"
      heroSecondaryCtaHref="/contact"
      heroImage="/images/use-cases/hero-ngos.webp"
      heroImageAlt="NGO digital inclusion programme in a Nigerian community centre with participants using rental laptops"
      section1Heading="Flexible Technology for Impact-Driven Work"
      section1Subheading="Equipment that serves your mission"
      section1Items={[
        "Laptop rental for development projects",
        "Devices for digital inclusion programmes",
        "Laptop rental for community training",
        "Equipment for field research and surveys",
        "Devices for donor-funded programmes",
        "Laptop rental for institutional workshops",
        "Technology for youth empowerment programmes",
        "IT equipment for public-sector projects",
        "Laptops for monitoring and evaluation teams",
      ]}
      section1Image="/images/use-cases/ngos.webp"
      section1ImageAlt="NGO community training session in Nigeria with participants using rental laptops"
      section2Eyebrow="Why rent with ITShop"
      section2Heading="Benefits for NGOs and Institutions"
      section2Benefits={[
        {
          title: "Protect Project Budget",
          description:
            "Rent devices instead of spending heavily on equipment purchase.",
          icon: "cost",
        },
        {
          title: "Support Field and Community Work",
          description:
            "Equip teams for training, research, surveys, and implementation.",
          icon: "support",
        },
        {
          title: "Flexible Rental Period",
          description:
            "Rent for a few days, weeks, months, or the full project cycle.",
          icon: "flexible",
        },
        {
          title: "Scale by Project Size",
          description:
            "Rent one device or bulk equipment depending on the number of staff, beneficiaries, or participants.",
          icon: "scale",
        },
        {
          title: "Improve Accountability",
          description:
            "Clear order records, invoices, verification, and rental documentation support organised project reporting.",
          icon: "secure",
        },
      ]}
      section4Steps={[
        {
          title: "Share project needs",
          description: "Share your organisation type and project need.",
        },
        {
          title: "Select devices",
          description: "Select devices and quantity.",
        },
        {
          title: "Choose dates",
          description: "Choose project dates and rental duration.",
        },
        {
          title: "Submit documents",
          description: "Submit organisation details and documents.",
        },
        {
          title: "Confirm payment",
          description: "Confirm payment and rental agreement.",
        },
        {
          title: "Receive equipment",
          description: "Receive equipment for project delivery.",
        },
        {
          title: "Return devices",
          description: "Return devices after the project period.",
        },
      ]}
      relatedPages={[
        {
          href: "/laptop-rental-for-training-centres-nigeria",
          label: "Training centre laptop rental",
        },
        {
          href: "/laptop-rental-for-schools-exams-nigeria",
          label: "School & exam laptop rental",
        },
        { href: "/bulk-laptop-rental", label: "Bulk laptop rental" },
        {
          href: "/it-equipment-rental-nigeria",
          label: "IT equipment rental Nigeria",
        },
        { href: "/equipment/laptops", label: "View laptop products" },
        { href: "/how-it-works", label: "How rental works" },
      ]}
      breadcrumbs={[
        { name: "Home", href: "/" },
        {
          name: "IT Equipment Rental for NGOs & Institutions",
          href: "/it-equipment-rental-for-ngos-institutions-nigeria",
        },
      ]}
    />
  );
}
