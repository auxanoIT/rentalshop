import { UseCasePageTemplate } from "@/components/seo/use-case-page-template";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Laptop Rental for Schools and Exams in Nigeria | CBT Laptop Rental",
  description:
    "Rent laptops for schools, CBT exams, university programmes, e-learning, digital assessments, and academic projects in Nigeria. ITShop supports flexible laptop rental for education.",
  path: "/laptop-rental-for-schools-exams-nigeria",
});

export default function SchoolsExamsLaptopRentalPage() {
  return (
    <UseCasePageTemplate
      heroH1="Laptop Rental for Schools and Exams in Nigeria"
      heroSubtext="Give students and exam candidates the technology they need. ITShop provides laptop rental for schools, CBT exams, digital assessments, academic training, university programmes, and e-learning projects."
      heroPrimaryCta="Rent Laptops for Exams"
      heroPrimaryCtaHref="/equipment/laptops"
      heroSecondaryCta="Request Education Quote"
      heroSecondaryCtaHref="/contact"
      heroImage="/images/use-cases/hero-schools.webp"
      heroImageAlt="Nigerian students taking CBT exams on rental laptops in a bright school classroom"
      section1Heading="Why Schools Rent from ITShop"
      section1Subheading="Schools, colleges, and universities rely on ITShop for reliable IT equipment for programmes and activities like these:"
      section1Items={[
        "CBT exam laptop rental",
        "Laptops for school computer-based tests",
        "Devices for university training programmes",
        "Laptops for e-learning classes",
        "Academic workshop equipment",
        "Student project device rental",
        "Digital assessment support",
        "Laptops for education NGOs and intervention programmes",
        "Temporary ICT lab setup",
      ]}
      section1Image="/images/use-cases/schools.webp"
      section1ImageAlt="Nigerian school students using rental laptops during CBT exams"
      section2Eyebrow="Why rent with ITShop"
      section2Heading="Benefits for Schools and Exam Centres"
      section2Benefits={[
        {
          title: "Support Digital Learning",
          description:
            "Provide students with access to laptops for exams, practice, and learning.",
          icon: "devices",
        },
        {
          title: "Avoid Large Capital Spending",
          description:
            "Rent devices only for the duration of the academic programme or exam period.",
          icon: "cost",
        },
        {
          title: "Prepare for CBT and Assessments",
          description:
            "Use laptops for digital exams, online tests, aptitude tests, and screening exercises.",
          icon: "verified",
        },
        {
          title: "Serve More Learners",
          description:
            "Bulk laptop rental helps schools and centres support larger groups.",
          icon: "scale",
        },
        {
          title: "Flexible Rental Periods",
          description:
            "Rent for a few days, weeks, months, or longer depending on the academic calendar.",
          icon: "flexible",
        },
      ]}
      section4Steps={[
        {
          title: "Share student numbers",
          description: "Share the number of students or candidates.",
        },
        {
          title: "Select specs & quantity",
          description: "Select laptop specifications and quantity.",
        },
        {
          title: "Choose exam dates",
          description: "Choose exam or programme dates.",
        },
        {
          title: "Confirm rental cost",
          description: "Confirm rental cost and logistics.",
        },
        {
          title: "Submit school details",
          description: "Submit school or organisation details.",
        },
        {
          title: "Receive laptops",
          description: "Receive laptops before the scheduled activity.",
        },
        {
          title: "Return devices",
          description: "Return devices after completion.",
        },
      ]}
      relatedPages={[
        {
          href: "/laptop-rental-for-training-centres-nigeria",
          label: "Training centre laptop rental",
        },
        { href: "/bulk-laptop-rental", label: "Bulk laptop rental" },
        {
          href: "/laptop-rental-for-schools-exams-nigeria",
          label: "School and exam laptop rental",
        },
        { href: "/laptop-rental-price", label: "Laptop rental prices" },
        { href: "/equipment/laptops", label: "View laptop products" },
        { href: "/how-it-works", label: "How rental works" },
      ]}
      breadcrumbs={[
        { name: "Home", href: "/" },
        {
          name: "Laptop Rental for Schools & Exams",
          href: "/laptop-rental-for-schools-exams-nigeria",
        },
      ]}
    />
  );
}
