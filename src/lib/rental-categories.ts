export type RentalCategoryConfig = {
  name: string;
  slug: string;
  href: string;
  image: string;
  imageAlt: string;
  productCategorySlugs: string[];
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  seoSections: Array<{
    title: string;
    body: string | string[];
  }>;
};

export const rentalCategoryCards: RentalCategoryConfig[] = [
  {
    name: "Computer",
    slug: "computers",
    href: "/equipment/computers?filter=rentalPlan%3D24",
    image: "/images/categories/computers.webp",
    imageAlt: "Business laptops available for computer rental in Nigeria",
    productCategorySlugs: ["computers", "laptops"],
    title: "Computer rentals in Nigeria",
    description:
      "Rent laptops and business computers for trainings, offices, exams, events, and short-term teams across Nigeria.",
    seoTitle: "Computer Rental in Nigeria | ITShop Equipment Leasing",
    seoDescription:
      "Rent laptops and business computers in Nigeria for trainings, offices, CBT exams, events, and project teams with flexible terms.",
    seoSections: [
      {
        title: "Renting a Computer Instead of Buying: Why Choose ITShop?",
        body: [
          "Buying a new computer can be expensive, especially when you only need it for a short period. Whether you need a laptop for office work, training, exams, a business project, or a temporary team setup, purchasing may not always be the smartest option.",
          "With ITShop, you can rent the computer or IT equipment you need, use it for the period that suits you, and return it when the job is done.",
          "This gives you more flexibility, better cost control, and easier access to reliable devices without tying down money in equipment you may not need permanently.",
          "If your work changes, your project ends, your training closes, or your team size reduces, you are not stuck with unused devices. You simply rent based on your current need.",
          "ITShop makes technology access easier for businesses, schools, training centres, event organisers, NGOs, remote teams, and individuals across Nigeria."
        ]
      },
      {
        title: "For Work, Training, Exams, Events, and Everyday Use",
        body: [
          "Technology now supports almost every part of work, learning, and business. But not everyone needs to buy a laptop or computer permanently. Sometimes, you only need devices for a project, exam, training, conference, seminar, onboarding, or temporary office setup.",
          "That is where ITShop helps.",
          "Businesses can rent laptops for temporary staff, remote teams, consultants, corporate projects, meetings, and office expansion. Training centres can rent bulk laptops for bootcamps, digital skills classes, coding programmes, software training, and workshops.",
          "Schools and exam centres can use ITShop for CBT exams, academic programmes, e-learning, student projects, and digital assessments. Event organisers can rent laptops, projectors, monitors, printers, scanners, and other IT equipment for registration desks, speaker support, presentations, exhibitions, and event operations.",
          "Individuals are also covered. Whether you need a laptop for an online interview, freelance work, exams, travel, coding, design, or urgent office tasks, ITShop gives you access to the right device without the pressure of buying immediately.",
          "From one laptop to bulk rental, ITShop is designed to support different needs with flexible rental periods and clear pricing."
        ]
      },
      {
        title: "Laptops, Monitors, Projectors, Printers, and More",
        body: [
          "ITShop is starting with laptop rental as the main service, but the platform is built to support more IT equipment as the business expands.",
          "Customers can rent laptops based on their work needs. For everyday tasks, office work, documents, browsing, and exams, a Core i5 laptop with 8GB RAM and SSD storage may be enough. For multitasking, training, business work, coding, and heavier productivity, a Core i5 laptop with 16GB RAM gives better performance. For more demanding work like design, data analysis, software tools, presentations, and performance-heavy tasks, a Core i7 laptop with higher storage and memory is a stronger option.",
          "Beyond laptops, ITShop will also support rental requests for monitors, projectors, printers, scanners, desktops, networking devices, UPS systems, tablets, and other business technology equipment.",
          "This means customers do not have to search in different places for every device they need. A business can rent laptops and monitors for a temporary office. A training centre can rent laptops and projectors for a class. An event organiser can request laptops, printers, scanners, and screens for registration and presentations.",
          "If the device or specification is not listed, customers can make a special specification request, and the ITShop team will confirm availability and pricing.",
          "Whether you are running a business project, planning an event, organising training, preparing for exams, or handling urgent work, ITShop helps you access the technology you need when you need it.",
          "Ready to get started? Choose your device, select your rental period, and rent with ITShop today."
        ]
      }
    ]
  },
  {
    name: "TV & Projector",
    slug: "tv-projector",
    href: "/equipment/tv-projector?filter=rentalPlan%3D24",
    image: "/images/categories/tv-projector.webp",
    imageAlt: "TV and projector equipment for rental presentations and events",
    productCategorySlugs: ["tv-projector", "projectors"],
    title: "TV and projector rental in Nigeria",
    description:
      "Rent display equipment for presentations, trainings, exhibitions, meetings, classrooms, and events.",
    seoTitle: "TV and Projector Rental in Nigeria | ITShop Equipment Leasing",
    seoDescription:
      "Request TV and projector rental in Nigeria for business meetings, classrooms, training programmes, events, and presentations.",
    seoSections: [
      {
        title: "Display equipment for presentations and events",
        body:
          "TV and projector rental supports teams that need clear visuals for product demos, training slides, board meetings, classrooms, conferences, and event screens without buying equipment for one-off use."
      },
      {
        title: "Useful for Lagos and wider Nigerian operations",
        body:
          "Use the rental flow to share the venue, dates, quantity, and preferred display size so fulfilment can be reviewed against availability, delivery needs, and setup requirements."
      },
      {
        title: "Pair displays with computers",
        body:
          "Display rentals often work best with laptops, HDMI accessories, backup devices, and support notes captured in one admin-reviewed order."
      }
    ]
  },
  {
    name: "Gaming & VR",
    slug: "gaming-vr",
    href: "/equipment/gaming-vr?filter=rentalPlan%3D24",
    image: "/images/categories/gaming-vr.webp",
    imageAlt: "Gaming and VR devices available for event rental",
    productCategorySlugs: ["gaming-vr"],
    title: "Gaming and VR rental in Nigeria",
    description:
      "Rent gaming and VR equipment for activations, brand experiences, events, exhibitions, and team sessions.",
    seoTitle: "Gaming and VR Rental in Nigeria | ITShop Equipment Leasing",
    seoDescription:
      "Request gaming and VR rental in Nigeria for events, exhibitions, brand activations, team sessions, and immersive experiences.",
    seoSections: [
      {
        title: "Interactive equipment for events",
        body:
          "Gaming and VR rentals help brands, event planners, schools, and teams create interactive experiences without keeping specialist devices in storage after the programme ends."
      },
      {
        title: "Plan devices around the event brief",
        body:
          "Share dates, venue, user volume, device preference, and support requirements so the admin team can review the rental plan and confirm the right equipment mix."
      },
      {
        title: "Good fit for activations and exhibitions",
        body:
          "The rental process works for short activations, exhibition stands, private events, school demos, entertainment lounges, and team engagement sessions."
      }
    ]
  },
  {
    name: "WiFi Rental",
    slug: "wifi-rental",
    href: "/equipment/wifi-rental?filter=rentalPlan%3D24",
    image: "/images/categories/wifi-rental.webp",
    imageAlt: "WiFi router and MiFi devices for temporary internet rental",
    productCategorySlugs: ["wifi-rental", "networking-devices"],
    title: "WiFi rental in Nigeria",
    description:
      "Rent WiFi, MiFi, routers, and networking devices for temporary offices, trainings, events, and field work.",
    seoTitle: "WiFi Rental in Nigeria | ITShop Equipment Leasing",
    seoDescription:
      "Request WiFi rental in Nigeria for temporary offices, trainings, events, project teams, and field operations.",
    seoSections: [
      {
        title: "Temporary internet support for busy locations",
        body:
          "WiFi rental is useful when a training room, pop-up office, event venue, or field team needs temporary connectivity without a long installation cycle."
      },
      {
        title: "Networking requests with clearer details",
        body:
          "The order flow can capture location, dates, device count, expected users, and delivery notes so availability and fulfilment can be reviewed before confirmation."
      },
      {
        title: "Works alongside laptop rental",
        body:
          "Many training, CBT, and temporary office projects need computers and connectivity together. Keeping both in one rental workflow improves planning and accountability."
      }
    ]
  },
  {
    name: "Printer",
    slug: "printer",
    href: "/equipment/printer?filter=rentalPlan%3D24",
    image: "/images/categories/printer.webp",
    imageAlt: "Office printer available for business equipment rental",
    productCategorySlugs: ["printer", "printers"],
    title: "Printer rental in Nigeria",
    description:
      "Rent office printers for registrations, training centres, short-term offices, event desks, and project teams.",
    seoTitle: "Printer Rental in Nigeria | ITShop Equipment Leasing",
    seoDescription:
      "Request printer rental in Nigeria for short-term offices, events, registration desks, trainings, and project teams.",
    seoSections: [
      {
        title: "Printer rental for temporary operations",
        body:
          "Printer rental helps teams handle registration sheets, receipts, labels, handouts, and office paperwork during events, trainings, and temporary projects."
      },
      {
        title: "Match printer needs to the workload",
        body:
          "Share expected print volume, rental dates, location, paper size, and document type so the admin team can review the request and plan suitable equipment."
      },
      {
        title: "A cleaner alternative to emergency purchases",
        body:
          "For short-term use, renting keeps the project focused on output instead of buying, storing, and maintaining equipment after the need has passed."
      }
    ]
  },
  {
    name: "Barcode Scanner",
    slug: "barcode-scanner",
    href: "/equipment/barcode-scanner?filter=rentalPlan%3D24",
    image: "/images/categories/barcode-scanner.webp",
    imageAlt: "Barcode scanner and label device for retail and inventory rental",
    productCategorySlugs: ["barcode-scanner", "barcode-scanners"],
    title: "Barcode scanner rental in Nigeria",
    description:
      "Rent barcode scanners for inventory counts, retail activations, event check-in, warehousing, and temporary projects.",
    seoTitle: "Barcode Scanner Rental in Nigeria | ITShop Equipment Leasing",
    seoDescription:
      "Request barcode scanner rental in Nigeria for inventory counts, retail projects, event check-in, warehouses, and short-term operations.",
    seoSections: [
      {
        title: "Barcode scanner rental for inventory and check-in",
        body:
          "Barcode scanner rental supports retail teams, warehouses, event organisers, schools, and operations teams that need fast scanning for a defined project window."
      },
      {
        title: "Useful for retail, events, and stock counts",
        body:
          "Short-term scanning equipment can help with stocktaking, registration desks, asset tagging, ticket validation, and temporary point-of-service workflows."
      },
      {
        title: "Request by workflow, not only by device",
        body:
          "Share what you need to scan, the expected volume, rental dates, software requirements, and location so the order can be reviewed with the right operational context."
      }
    ]
  }
];

export function getRentalCategoryBySlug(slug: string) {
  return rentalCategoryCards.find((category) => category.slug === slug);
}
