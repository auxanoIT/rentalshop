export type ProductStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "REQUEST_ONLY"
  | "COMING_SOON";
export type CategoryStatus =
  | "ACTIVE"
  | "REQUEST_ONLY"
  | "COMING_SOON"
  | "HIDDEN";

export type LaunchProductVariant = {
  id: string;
  name: string;
  slug: string;
  brand?: string;
  model?: string;
  processor?: string;
  ram?: string;
  storage?: string;
  operatingSystem?: string;
  screenSize?: string;
  condition?: string;
  dailyRate: number;
  weeklyRate?: number;
  monthlyRate?: number;
  availableQty: number;
};

export type ProductGalleryImage = {
  src: string;
  alt: string;
};

export type ProductDetail = {
  label: string;
  value: string;
};

export type ProductFaq = {
  question: string;
  answer: string;
};

export type LaunchProduct = {
  id: string;
  categorySlug: string;
  name: string;
  slug: string;
  shortDesc: string;
  description: string;
  status: ProductStatus;
  rentable: boolean;
  sellable: boolean;
  image: string;
  imageAlt: string;
  galleryImages?: ProductGalleryImage[];
  dailyRate: number;
  weeklyRate?: number;
  monthlyRate?: number;
  availableQty: number;
  variants: LaunchProductVariant[];
  specs: {
    brand: string;
    model: string;
    processor: string;
    ram: string;
    storage: string;
    operatingSystem?: string;
    screenSize: string;
    condition: string;
  };
  productDetails?: ProductDetail[];
  scopeOfDelivery?: string[];
  faqs?: ProductFaq[];
  seoTitle: string;
  seoDescription: string;
};

export type LaunchCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  status: CategoryStatus;
  seoTitle: string;
  seoDescription: string;
};

export type SeoLandingPage = {
  slug: string;
  title: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
  sections: Array<{
    title: string;
    body: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  links: Array<{
    href: string;
    label: string;
  }>;
};

export const launchCategories: LaunchCategory[] = [
  {
    id: "cat_laptops",
    name: "Laptops",
    slug: "laptops",
    description:
      "Business-ready Dell Latitude laptops for training, exams, events, field teams, and temporary staff.",
    status: "ACTIVE",
    seoTitle: "Laptop Rental in Nigeria | ITShop Equipment Leasing",
    seoDescription:
      "Rent verified Dell Latitude laptops in Nigeria with flexible daily pricing, delivery support, and bulk rental options.",
  },
  {
    id: "cat_projectors",
    name: "Projectors",
    slug: "projectors",
    description:
      "Projectors for meetings, classes, and events. Available by request.",
    status: "REQUEST_ONLY",
    seoTitle: "Projector Rental in Nigeria | ITShop Equipment Leasing",
    seoDescription:
      "Request projectors for business meetings, classrooms, events, and presentations.",
  },
  {
    id: "cat_networking",
    name: "Networking",
    slug: "networking-devices",
    description:
      "Routers, switches, and Wi-Fi equipment for temporary deployments.",
    status: "REQUEST_ONLY",
    seoTitle:
      "Networking Equipment Rental in Nigeria | ITShop Equipment Leasing",
    seoDescription:
      "Request networking equipment for temporary offices, training rooms, and events.",
  },
];

const laptopGalleryFallbacks = {
  desk: {
    src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    alt: "Business laptop on a desk ready for rental use",
  },
  open: {
    src: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    alt: "Open laptop on a clean work desk",
  },
  workstation: {
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    alt: "Laptop workstation prepared for productivity work",
  },
  team: {
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    alt: "Multiple laptops arranged for business rental",
  },
};

export const launchProducts: LaunchProduct[] = [
  {
    id: "prod_dell_i5_8gb",
    categorySlug: "laptops",
    name: "Dell Latitude Core i5, 8GB RAM, 256GB SSD",
    slug: "dell-latitude-core-i5-8gb-256gb",
    shortDesc:
      "Reliable daily-use laptop for training rooms, offices, and field teams.",
    description:
      "A dependable Dell Latitude laptop suitable for browser-based work, Microsoft Office, CBT practice, training classes, and temporary business teams.",
    status: "ACTIVE",
    rentable: true,
    sellable: false,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Dell-style business laptop on a desk ready for rental use",
    galleryImages: [
      laptopGalleryFallbacks.desk,
      laptopGalleryFallbacks.open,
      laptopGalleryFallbacks.team,
    ],
    dailyRate: 5000,
    weeklyRate: 31500,
    monthlyRate: 120000,
    availableQty: 24,
    variants: [
      {
        id: "var_dell_i5_8gb",
        name: "Dell Latitude Core i5, 8GB RAM, 256GB SSD",
        slug: "dell-latitude-core-i5-8gb-256gb",
        brand: "Dell",
        model: "Latitude",
        processor: "Intel Core i5",
        ram: "8GB",
        storage: "256GB SSD",
        operatingSystem: "Windows 10/11 Pro",
        screenSize: "14 inches",
        condition: "Verified business-grade",
        dailyRate: 5000,
        weeklyRate: 31500,
        monthlyRate: 120000,
        availableQty: 24,
      },
    ],
    specs: {
      brand: "Dell",
      model: "Latitude",
      processor: "Intel Core i5",
      ram: "8GB",
      storage: "256GB SSD",
      operatingSystem: "Windows 10/11 Pro",
      screenSize: "14 inches",
      condition: "Verified business-grade",
    },
    seoTitle: "Dell Latitude Core i5 8GB Laptop Rental in Nigeria",
    seoDescription:
      "Rent Dell Latitude Core i5 laptops with 8GB RAM and 256GB SSD for training, office, and temporary business use in Nigeria.",
  },
  {
    id: "prod_dell_i5_16gb",
    categorySlug: "laptops",
    name: "Dell Latitude Core i5, 16GB RAM, 256GB SSD",
    slug: "dell-latitude-core-i5-16gb-256gb",
    shortDesc:
      "Extra memory for heavier browsing, office tools, and productivity workflows.",
    description:
      "A stronger Core i5 rental laptop with 16GB RAM for teams that need smoother multitasking, training software, browser tabs, and admin tools.",
    status: "ACTIVE",
    rentable: true,
    sellable: false,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Open laptop with productivity software on a clean desk",
    galleryImages: [
      laptopGalleryFallbacks.open,
      laptopGalleryFallbacks.workstation,
      laptopGalleryFallbacks.desk,
    ],
    dailyRate: 7500,
    weeklyRate: 47250,
    monthlyRate: 180000,
    availableQty: 18,
    variants: [
      {
        id: "var_dell_i5_16gb",
        name: "Dell Latitude Core i5, 16GB RAM, 256GB SSD",
        slug: "dell-latitude-core-i5-16gb-256gb",
        brand: "Dell",
        model: "Latitude",
        processor: "Intel Core i5",
        ram: "16GB",
        storage: "256GB SSD",
        operatingSystem: "Windows 11 Pro",
        screenSize: "14 inches",
        condition: "Verified business-grade",
        dailyRate: 7500,
        weeklyRate: 47250,
        monthlyRate: 180000,
        availableQty: 18,
      },
    ],
    specs: {
      brand: "Dell",
      model: "Latitude",
      processor: "Intel Core i5",
      ram: "16GB",
      storage: "256GB SSD",
      operatingSystem: "Windows 11 Pro",
      screenSize: "14 inches",
      condition: "Verified business-grade",
    },
    seoTitle: "Dell Latitude Core i5 16GB Laptop Rental in Nigeria",
    seoDescription:
      "Rent Dell Latitude Core i5 laptops with 16GB RAM, 256GB SSD, and Windows 11 Pro for business and training in Nigeria.",
  },
  {
    id: "prod_dell_i7_16gb",
    categorySlug: "laptops",
    name: "Dell Latitude Core i7, 16GB RAM, 512GB SSD",
    slug: "dell-latitude-core-i7-16gb-512gb",
    shortDesc:
      "Higher-performance laptop for demanding teams, labs, and technical sessions.",
    description:
      "A performance-focused Dell Latitude rental laptop for technical training, analytics sessions, advanced office tasks, and teams needing more processing headroom.",
    status: "ACTIVE",
    rentable: true,
    sellable: false,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "High performance laptop workstation used for technical work",
    galleryImages: [
      laptopGalleryFallbacks.workstation,
      laptopGalleryFallbacks.open,
      laptopGalleryFallbacks.team,
    ],
    dailyRate: 10000,
    weeklyRate: 63000,
    monthlyRate: 240000,
    availableQty: 12,
    variants: [
      {
        id: "var_dell_i7_16gb",
        name: "Dell Latitude Core i7, 16GB RAM, 512GB SSD",
        slug: "dell-latitude-core-i7-16gb-512gb",
        brand: "Dell",
        model: "Latitude",
        processor: "Intel Core i7",
        ram: "16GB",
        storage: "512GB SSD",
        operatingSystem: "Windows 11 Pro",
        screenSize: "14/15 inches",
        condition: "Verified business-grade",
        dailyRate: 10000,
        weeklyRate: 63000,
        monthlyRate: 240000,
        availableQty: 12,
      },
    ],
    specs: {
      brand: "Dell",
      model: "Latitude",
      processor: "Intel Core i7",
      ram: "16GB",
      storage: "512GB SSD",
      operatingSystem: "Windows 11 Pro",
      screenSize: "14/15 inches",
      condition: "Verified business-grade",
    },
    seoTitle: "Dell Latitude Core i7 Laptop Rental in Nigeria",
    seoDescription:
      "Rent Dell Latitude Core i7 laptops with 16GB RAM and 512GB SSD for technical training, business teams, and events.",
  },
  {
    id: "prod_special_spec",
    categorySlug: "laptops",
    name: "Special Laptop Specification Request",
    slug: "special-laptop-specification-request",
    shortDesc:
      "Request custom processors, RAM, storage, operating systems, and quantities.",
    description:
      "Use this option when your project needs MacBooks, workstations, unusual software requirements, large quantities, or custom billing terms.",
    status: "REQUEST_ONLY",
    rentable: true,
    sellable: false,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Multiple laptops arranged for a custom equipment rental request",
    galleryImages: [
      laptopGalleryFallbacks.team,
      laptopGalleryFallbacks.workstation,
      laptopGalleryFallbacks.open,
    ],
    dailyRate: 0,
    availableQty: 0,
    variants: [
      {
        id: "var_special_spec",
        name: "Special Laptop Specification Request",
        slug: "special-laptop-specification-request",
        brand: "Custom",
        model: "By request",
        processor: "Custom",
        ram: "Custom",
        storage: "Custom",
        operatingSystem: "Windows, macOS, or Linux by request",
        screenSize: "Custom",
        condition: "Subject to availability",
        dailyRate: 0,
        availableQty: 0,
      },
    ],
    specs: {
      brand: "Custom",
      model: "By request",
      processor: "Custom",
      ram: "Custom",
      storage: "Custom",
      operatingSystem: "Windows, macOS, or Linux by request",
      screenSize: "Custom",
      condition: "Subject to availability",
    },
    seoTitle: "Special Laptop Rental Specification Request in Nigeria",
    seoDescription:
      "Request custom laptop rental specifications, bulk quantities, operating systems, and project requirements from ITShop Equipment Leasing.",
  },
];

export const staticSeoRoutes = [
  "/pre-owned",
  "/",
  "/equipment",
  "/equipment/laptops",
  "/laptop-rental-lagos",
  "/bulk-laptop-rental",
  "/laptop-rental-price",
  "/it-equipment-rental-nigeria",
  "/how-it-works",
  "/sustainability",
  "/faq",
  "/guides",
  "/rental-agreement",
  "/terms-and-conditions",
  "/delivery-return-policy",
  "/privacy-policy",
  "/contact",
  "/business-laptop-rental-nigeria",
  "/laptop-rental-for-training-centres-nigeria",
  "/laptop-rental-for-schools-exams-nigeria",
  "/event-it-equipment-rental-nigeria",
  "/remote-team-laptop-rental-nigeria",
  "/laptop-rental-for-individuals-nigeria",
  "/it-equipment-rental-for-ngos-institutions-nigeria",
];

export const seoLandingPages: Record<string, SeoLandingPage> = {
  "laptop-rental-lagos": {
    slug: "laptop-rental-lagos",
    title: "Laptop Rental Lagos",
    eyebrow: "Laptop rental Nigeria",
    h1: "Rent Laptops in Lagos Without the Guesswork",
    metaTitle: "Laptop Rental Lagos | Fast Delivery to Lekki, VI & Ikeja",
    metaDescription:
      "Rent laptops in Lagos with fast delivery to Lekki, Victoria Island, and Ikeja. Transparent pricing, no hidden deposit, flexible daily to monthly plans.",
    intro:
      "Buying laptops for a two-week project is like buying a generator for one blackout. When you rent laptops in Lagos through ITShop, you pay for exactly the days you use, nothing more.",
    primaryCta: "Check it out",
    secondaryCta: "Request bulk rental",
    sections: [
      {
        title: "Rent Laptops in Lagos Without the Guesswork",
        body: "Buying laptops for a two-week project is like buying a generator for one blackout. When you rent laptops in Lagos through ITShop, you pay for exactly the days you use, nothing more.",
      },
      {
        title: "We Deliver Across Lagos",
        body: "ITShop supports laptop hire in high-demand Lagos areas including Ikeja, Lekki, Victoria Island, Ajah, and Yaba, with delivery timing confirmed honestly before fulfilment.",
      },
    ],
    faqs: [
      {
        question: "Do you deliver laptop rentals across all of Lagos, or just certain areas?",
        answer:
          "We deliver across Lagos, with dedicated turnaround for high-demand areas like Ikeja, Lekki, Victoria Island, Ajah, and Yaba. Outside these, get in touch and we will confirm delivery.",
      },
      {
        question: "What is the minimum rental period for laptop hire in Lagos?",
        answer:
          "Seven days for single-unit orders. Orders of 10 or more units can drop to a 2-day minimum.",
      },
      {
        question: "Is the deposit included in the price shown online?",
        answer:
          "No. The online price is the rental cost only. Deposit and delivery are confirmed separately based on your order and delivery location, and we tell you that before you pay, not after.",
      },
      {
        question: "Can I rent just one laptop, or is this only for bulk orders?",
        answer:
          "Both. Single units and bulk orders of 10 or more are welcome. Bulk orders can also unlock a 5% discount.",
      },
      {
        question: "Do I need to create an account to rent a laptop in Lagos?",
        answer: "No. Guest checkout is available for every order.",
      },
      {
        question: "How fast can you deliver in Lagos?",
        answer:
          "Delivery timing depends on your location and order size. Get in touch with your details and we will confirm the fastest realistic window.",
      },
      {
        question: "Can I get a MacBook or a specific spec instead of the standard Dell models?",
        answer:
          "Yes. Special specification requests, including MacBooks and custom builds, go through a quick dedicated request flow.",
      },
    ],
    links: [
      { href: "/equipment/laptops", label: "View laptop rental products" },
      { href: "/bulk-laptop-rental", label: "Bulk laptop rental" },
      { href: "/laptop-rental-price", label: "Laptop rental prices" },
    ],
  },
  "laptop-rental-for-training": {
    slug: "laptop-rental-for-training",
    title: "Laptop Rental for Training",
    eyebrow: "Training centres and corporate classes",
    h1: "Laptop rental for training in Nigeria",
    metaTitle: "Laptop Rental for Training in Nigeria | ITShop",
    metaDescription:
      "Rent laptops for corporate training, bootcamps, school programmes, NGO workshops, and short courses in Nigeria.",
    intro:
      "Equip training rooms quickly with verified laptops, consistent specifications, and rental periods matched to your programme schedule.",
    primaryCta: "Choose training laptops",
    secondaryCta: "Send training request",
    sections: [
      {
        title: "Consistent device specs",
        body: "Core i5 and Core i7 Dell Latitude options help you keep class participants on similar hardware for smoother facilitation.",
      },
      {
        title: "Suitable for recurring programmes",
        body: "The system supports repeatable rental records, document review, order notes, and admin-managed delivery and return tracking.",
      },
    ],
    faqs: [
      {
        question: "Can I rent laptops for a weekend training?",
        answer:
          "Bulk training rentals of 10 laptops or more can qualify for a shorter minimum rental period, subject to admin review.",
      },
      {
        question: "Do you support training centres outside Lagos?",
        answer:
          "The platform is built for Lagos and major Nigerian cities. Delivery terms are confirmed per order.",
      },
    ],
    links: [
      { href: "/equipment/laptops", label: "Laptop catalogue" },
      {
        href: "/laptop-rental-for-training-centres-nigeria",
        label: "Training centre solutions",
      },
      { href: "/how-it-works", label: "How rental works" },
    ],
  },
  "bulk-laptop-rental": {
    slug: "bulk-laptop-rental",
    title: "Bulk Laptop Rental",
    eyebrow: "10+ laptops and one order",
    h1: "Bulk Laptop Rental in Nigeria, Handled as One Order",
    metaTitle: "Bulk Laptop Rental Nigeria | Discounts for 10+ Units",
    metaDescription:
      "Rent laptops in bulk across Nigeria for teams, training centres, and events. Lower per-unit pricing, 2-day minimum, one point of contact throughout.",
    intro:
      "Renting one laptop is simple. Renting forty for a training cohort, a project team, or an event weekend usually is not, until it is one order, one delivery window, and one person to call if something is off. That is bulk laptop rental done properly.",
    primaryCta: "Check it out",
    secondaryCta: "View laptop prices",
    sections: [
      {
        title: "Bulk Laptop Rental in Nigeria, Handled as One Order - Not Twenty",
        body: "Renting one laptop is simple. Renting forty for a training cohort, a project team, or an event weekend usually is not, until it is one order, one delivery window, and one person to call if something is off. That is bulk laptop rental done properly.",
      },
      {
        title: "Bulk Laptop Rental Pricing",
        body: "The 5% discount and lower 2-day minimum apply automatically once your order crosses 10 units. Delivery fee still apply.",
      },
    ],
    faqs: [
      {
        question: "What counts as bulk laptop rental?",
        answer: "10 or more units. Below that, standard single-unit pricing and the 7-day minimum apply.",
      },
      {
        question: "What discount do I get on bulk laptop rental?",
        answer:
          "A 5% discount off the standard rate, applied automatically once your order reaches 10 units.",
      },
      {
        question: "What is the minimum rental period for bulk orders?",
        answer:
          "Just 2 days for orders of 10 or more units, compared to the standard 7-day minimum for single units.",
      },
      {
        question: "Is delivery handled as one batch, or separately per unit?",
        answer:
          "As one batch. Bulk orders are delivered together to one location, on one confirmed window.",
      },
      {
        question: "Is the deposit different for bulk orders?",
        answer:
          "The deposit and delivery fee still apply, scaled to your order size, and are confirmed separately from the rental price.",
      },
      {
        question: "Do I need an account to place a bulk order?",
        answer:
          "No. Guest checkout applies to bulk orders the same way it does for single units.",
      },
      {
        question: "Can I mix laptop specs in one bulk order?",
        answer:
          "Yes. A bulk order can combine different specs, such as i5 and i7 models, as long as the total unit count qualifies for bulk pricing.",
      },
      {
        question: "What if I need more than laptops, like projectors or networking gear too?",
        answer:
          "Those are available on request alongside your laptop order. Mention it when you reach out and we will confirm availability for your dates.",
      },
    ],
    links: [
      { href: "/laptop-rental-price", label: "Laptop rental price" },
      { href: "/business-laptop-rental-nigeria", label: "Business laptop rental Nigeria" },
      { href: "/laptop-rental-for-training-centres-nigeria", label: "Laptop rental for training centres" },
    ],
  },
  "laptop-rental-for-cbt-exams": {
    slug: "laptop-rental-for-cbt-exams",
    title: "Laptop Rental for CBT Exams",
    eyebrow: "Exam centres and assessment teams",
    h1: "Laptop rental for CBT exams in Nigeria",
    metaTitle: "Laptop Rental for CBT Exams in Nigeria | ITShop",
    metaDescription:
      "Rent laptops for CBT exams, assessments, registration desks, and temporary testing centres in Nigeria.",
    intro:
      "Support assessments with verified laptops, predictable specifications, and an order process that records quantities, dates, location, and admin review notes.",
    primaryCta: "Request CBT laptops",
    secondaryCta: "View laptop catalogue",
    sections: [
      {
        title: "Exam-period rentals",
        body: "Bulk CBT rentals can be reviewed for short exam windows while keeping document checks, payment status, and device return steps traceable.",
      },
      {
        title: "Specification clarity",
        body: "Core i5 and Core i7 options help match browser-based testing, assessment portals, and exam support tools.",
      },
    ],
    faqs: [
      {
        question: "Can the laptops be prepared for exam software?",
        answer:
          "Software and configuration requests should be submitted through the special request form for admin review.",
      },
      {
        question: "Can you handle large CBT quantities?",
        answer:
          "The platform captures bulk demand and routes it to admin for inventory, delivery, and risk review.",
      },
    ],
    links: [
      { href: "/bulk-laptop-rental", label: "Bulk laptop rental" },
      { href: "/equipment/laptops", label: "Available laptop specs" },
      { href: "/faq", label: "Rental FAQs" },
    ],
  },
  "laptop-rental-price": {
    slug: "laptop-rental-price",
    title: "Laptop Rental Price",
    eyebrow: "Transparent starting rates",
    h1: "Laptop rental price in Nigeria",
    metaTitle: "Laptop Rental Price in Nigeria | ITShop",
    metaDescription:
      "Compare laptop rental prices in Nigeria. Dell Latitude Core i5 starts from ₦5,000 daily and Core i7 starts from ₦10,000 daily.",
    intro:
      "Use the public catalogue and calculator to estimate rental totals. Final delivery costs are reviewed separately by admin.",
    primaryCta: "Calculate rental cost",
    secondaryCta: "Request custom pricing",
    sections: [
      {
        title: "What affects the total?",
        body: "The total uses daily rate, quantity, rental days, discount, and estimated delivery fee. Security deposit is not included in checkout by default.",
      },
      {
        title: "Standard launch rates",
        body: "Core i5 8GB starts at ₦5,000 daily, Core i5 16GB at ₦7,500 daily, and Core i7 16GB at ₦10,000 daily.",
      },
    ],
    faqs: [
      {
        question: "Is the security deposit included?",
        answer:
          "No. The admin team calculates and communicates deposit requirements separately.",
      },
      {
        question: "Can bulk orders get a discount?",
        answer:
          "Bulk discounts can apply from 10 laptops upward and are reviewed by admin.",
      },
    ],
    links: [
      { href: "/equipment/laptops", label: "Laptop products" },
      { href: "/bulk-laptop-rental", label: "Bulk rental" },
      { href: "/rental-agreement", label: "Rental agreement" },
    ],
  },
  "it-equipment-rental-nigeria": {
    slug: "it-equipment-rental-nigeria",
    title: "IT Equipment Rental Nigeria",
    eyebrow: "Laptops first, broader IT equipment next",
    h1: "IT equipment rental in Nigeria",
    metaTitle: "IT Equipment Rental in Nigeria | ITShop Equipment Leasing",
    metaDescription:
      "Rent laptops and request other IT equipment including projectors, networking devices, monitors, printers, UPS units, and accessories.",
    intro:
      "ITShop Equipment Leasing starts with laptop rental and is structured to support wider equipment categories for organisations across Nigeria.",
    primaryCta: "Browse equipment",
    secondaryCta: "Request equipment",
    sections: [
      {
        title: "Built beyond laptops",
        body: "The catalogue supports request-only categories so customers can ask for projectors, monitors, networking devices, tablets, UPS devices, and accessories.",
      },
      {
        title: "Operational controls",
        body: "The backend tracks products, variants, inventory status, orders, documents, payments, delivery, returns, and admin audit logs.",
      },
    ],
    faqs: [
      {
        question: "Can I request equipment that is not listed?",
        answer:
          "Yes. Use the contact or special request form and admin will review availability.",
      },
      {
        question: "Are customer accounts required?",
        answer:
          "No. Phase one uses guest checkout with backend customer profile creation.",
      },
    ],
    links: [
      { href: "/equipment", label: "Equipment categories" },
      { href: "/equipment/laptops", label: "Laptop rental" },
      { href: "/contact", label: "Contact team" },
    ],
  },
};

Object.assign(seoLandingPages, {
  "laptop-rental-price": {
    slug: "laptop-rental-price",
    title: "Laptop Rental Price",
    eyebrow: "Transparent daily, weekly, and monthly rates",
    h1: "Laptop Rental Price in Nigeria, Without the Guesswork",
    metaTitle: "Laptop Rental Price Nigeria | Daily, Weekly & Monthly",
    metaDescription:
      "See real laptop rental prices in Nigeria - daily, weekly, and monthly rates, no hidden deposit. Compare plans and get a quote in minutes.",
    intro:
      "Most rental sites make you request a quote just to see a number. Here, the price is the first thing you see, and the last thing that changes.",
    primaryCta: "Check it out",
    secondaryCta: "Request custom pricing",
    sections: [
      {
        title: "Laptop Rental Price in Nigeria, Without the Guesswork",
        body: "Most rental sites make you request a quote just to see a number. Here, the price is the first thing you see, and the last thing that changes.",
      },
      {
        title: "What affects the final laptop rental price?",
        body: "Four things affect the final price: duration, quantity, specification, and delivery location. Security deposit and delivery are confirmed separately before payment.",
      },
    ],
    faqs: [
      {
        question: "How much does it cost to rent a laptop in Nigeria?",
        answer:
          "Daily rates start from NGN 5,000, depending on spec. Weekly and monthly plans bring the effective daily cost down, and bulk orders of 10 or more units unlock a further discount.",
      },
      {
        question: "Is delivery included in the laptop rental price?",
        answer:
          "No. Delivery fee is confirmed separately based on your location. The rental price you see online is for the laptop itself.",
      },
      {
        question: "Do I need to pay a deposit upfront?",
        answer:
          "A security deposit applies, but it is not included in the online price. It is reviewed and confirmed separately once we have your order details, and you will know the amount before you pay.",
      },
      {
        question: "Is there a discount for renting in bulk?",
        answer:
          "Yes. Orders of 10 or more units qualify for a bulk discount, along with a lower 2-day minimum rental period instead of the standard 7 days.",
      },
      {
        question: "Do I need an account to see or lock in pricing?",
        answer:
          "No. Guest checkout is available for every order. No login is required to see prices or place an order.",
      },
      {
        question: "Can I get a custom quote for a longer rental period?",
        answer:
          "Yes. For extended or non-standard rental periods, get in touch and we will work out a rate that fits.",
      },
      {
        question: "What affects the final laptop rental price?",
        answer:
          "Four things: duration, quantity, specification, and delivery location. Delivery fee is quoted separately.",
      },
    ],
    links: [
      { href: "/equipment/laptops", label: "Laptop products" },
      { href: "/bulk-laptop-rental", label: "Bulk rental" },
      { href: "/business-laptop-rental-nigeria", label: "Business laptop rental Nigeria" },
      { href: "/it-equipment-rental-nigeria", label: "IT equipment rental Nigeria" },
    ],
  },
} satisfies Record<string, SeoLandingPage>);

export const solutionPages = {
  businesses: {
    title: "Laptop rental for businesses",
    body: "Equip temporary staff, project teams, onboarding classes, and branch activations without buying hardware.",
  },
  "training-centres": {
    title: "Laptop rental for training centres",
    body: "Prepare classrooms with consistent Dell Latitude devices for bootcamps, corporate training, and certification programmes.",
  },
  schools: {
    title: "Laptop rental for schools",
    body: "Support short-term school programmes, assessments, computer-based lessons, and temporary labs.",
  },
  events: {
    title: "Laptop rental for events",
    body: "Rent laptops for registration desks, media teams, event operations, check-in stations, and exhibitor support.",
  },
  ngos: {
    title: "Laptop rental for NGOs",
    body: "Support field projects, data collection, workshops, training, and temporary office operations.",
  },
};

export const locationPages = {
  lagos: {
    title: "Laptop rental in Lagos",
    body: "Rent laptops for Lagos offices, schools, training centres, exam centres, events, and temporary teams.",
  },
  abuja: {
    title: "Laptop rental in Abuja",
    body: "Request laptop rental support for Abuja teams, programmes, and business projects.",
  },
  "port-harcourt": {
    title: "Laptop rental in Port Harcourt",
    body: "Request verified laptops for temporary teams, training, and events in Port Harcourt.",
  },
};

export const guideArticles = [
  {
    slug: "how-to-rent-laptops-for-training-in-nigeria",
    title: "How to rent laptops for training in Nigeria",
    excerpt:
      "Plan laptop quantities, specifications, rental dates, documents, payment, delivery, and returns for a smooth training programme.",
  },
  {
    slug: "bulk-laptop-rental-checklist",
    title: "Bulk laptop rental checklist",
    excerpt:
      "Use this bulk laptop rental checklist to plan quantities, specs, delivery, documents, power, internet, and returns for trainings, exams, and events in Nigeria.",
  },
];

export function getActiveProducts() {
  return launchProducts.filter((product) => product.status === "ACTIVE");
}

export function getProductBySlug(slug: string) {
  return launchProducts.find((product) => product.slug === slug);
}

export function getCategoryBySlug(slug: string) {
  return launchCategories.find((category) => category.slug === slug);
}

export function getProductsByCategory(categorySlug: string) {
  return launchProducts.filter(
    (product) => product.categorySlug === categorySlug,
  );
}
