import { UseCasePageTemplate } from "@/components/seo/use-case-page-template";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Laptop Rental for Training Centres in Nigeria | Bulk Laptops for Workshops",
  description:
    "Rent laptops for training centres, bootcamps, workshops, seminars, and digital skills programmes in Nigeria. ITShop provides bulk laptop rental with flexible duration and reliable delivery.",
  path: "/laptop-rental-for-training-centres-nigeria",
});

export default function TrainingCentresLaptopRentalPage() {
  return (
    <UseCasePageTemplate
      heroH1="Laptop Rental for Training Centres in Nigeria"
      heroSubtext="Run your training without worrying about devices. ITShop provides laptops for training centres, bootcamps, workshops, corporate learning sessions, software classes, and digital skills programmes across Nigeria."
      heroPrimaryCta="Rent Laptops for Training"
      heroPrimaryCtaHref="/equipment/laptops"
      heroSecondaryCta="Request Bulk Training Quote"
      heroSecondaryCtaHref="/contact"
      heroImage="/images/use-cases/hero-training.webp"
      heroImageAlt="Training centre in Lagos Nigeria with participants using rental laptops during a coding bootcamp"
      section1Heading="Why Training Centres Rent from ITShop"
     section1Subheading="Whether you're training 10 or 1,000 participants, we've got the equipment you need for:"
      section1Items={[
        "Coding bootcamp laptop rental",
        "Digital skills training devices",
        "Microsoft Office and productivity training",
        "Data analysis and business intelligence classes",
        "UI/UX, design, and creative training",
        "Corporate staff training",
        "Short courses and certification programmes",
        "Youth empowerment and skill acquisition training",
        "Bulk laptops for workshops and seminars",
      ]}
      section1Image="/images/use-cases/training.webp"
      section1ImageAlt="Young professionals using rental laptops at a training bootcamp in Nigeria"
      section2Eyebrow="Why rent with ITShop"
      section2Heading="Benefits for Training Centres"
      section2Benefits={[
        {
          title: "Avoid Buying Devices for Every Cohort",
          description: "Rent laptops only when a training programme is active.",
          icon: "cost",
        },
        {
          title: "Support More Participants",
          description:
            "Get bulk devices for classes, workshops, and large training groups.",
          icon: "scale",
        },
        {
          title: "Match Devices to the Programme",
          description:
            "Use standard laptops for basic training or higher-spec devices for coding, design, analytics, and technical classes.",
          icon: "devices",
        },
        {
          title: "Reduce Setup Stress",
          description:
            "Participants can focus on learning while the required devices are available and ready.",
          icon: "support",
        },
        {
          title: "Grow Your Training Capacity",
          description:
            "Offer more digital programmes without waiting to buy all the equipment.",
          icon: "growth",
        },
      ]}
      section4Steps={[
        {
          title: "Share your training details",
          description: "Tell us your training type and number of participants.",
        },
        {
          title: "Choose specs & quantity",
          description:
            "Choose laptop specifications and quantity for your class.",
        },
        {
          title: "Select training dates",
          description: "Select training start and end dates.",
        },
        {
          title: "Confirm pricing",
          description: "Confirm pricing and payment method.",
        },
        {
          title: "Submit verification",
          description: "Submit centre or company verification details.",
        },
        {
          title: "Receive laptops",
          description: "Receive laptops before the programme begins.",
        },
        {
          title: "Return devices",
          description: "Return devices after the training period.",
        },
      ]}
      relatedPages={[
        {
          href: "/business-laptop-rental-nigeria",
          label: "Business laptop rental",
        },
        {
          href: "/laptop-rental-for-schools-exams-nigeria",
          label: "School & exam laptop rental",
        },
        { href: "/bulk-laptop-rental", label: "Bulk laptop rental" },
        { href: "/laptop-rental-price", label: "Laptop rental prices" },
        { href: "/equipment/laptops", label: "View laptop products" },
        { href: "/how-it-works", label: "How rental works" },
      ]}
      breadcrumbs={[
        { name: "Home", href: "/" },
        {
          name: "Laptop Rental for Training Centres",
          href: "/laptop-rental-for-training-centres-nigeria",
        },
      ]}
    />
  );
}
