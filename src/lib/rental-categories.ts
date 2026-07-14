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
        title: "Why Rent a TV or Projector Instead of Buying?",
        body: [
          "A clear, properly sized display can make a major difference to a presentation, training session, exhibition, or event. However, buying a television or projector may not make financial sense when you only need it for a few days, several weeks, or a temporary programme.",
          "TV and projector rental gives businesses, schools, trainers, event organisers, and project teams access to display equipment for the period they actually need it. Once the meeting, class, activation, or event is complete, the equipment can be returned instead of becoming another item to store and maintain.",
          "Renting also makes it easier to plan around the venue and audience. A boardroom presentation may need a different display from a large training room, exhibition stand, conference stage, or customer-facing product demonstration.",
          "With ITShop, you can describe the type of event, preferred display, venue, dates, and quantity required. The request can then be reviewed against available equipment, delivery details, and any supporting accessories your setup may need.",
          "This provides a practical alternative to making an urgent purchase for equipment that may not be used regularly after the programme ends."
        ]
      },
      {
        title: "TV and Projector Rental for Meetings, Training, Classes, and Events",
        body: [
          "Businesses can rent televisions or projectors for board meetings, staff training, strategy sessions, product demonstrations, temporary offices, and client presentations. A shared display helps everyone in the room follow documents, dashboards, videos, and presentation slides more clearly.",
          "Training centres and schools can request projectors for workshops, software classes, academic programmes, seminars, and instructor-led learning. Event organisers can use display equipment for conference presentations, speaker sessions, registration information, exhibition content, brand videos, and audience engagement.",
          "Televisions can be useful in smaller rooms, exhibition booths, reception areas, or locations where a bright direct-view screen is preferred. Projectors may be more suitable when a larger image is required and the venue has an appropriate projection surface, viewing distance, and lighting conditions.",
          "The right option depends on the room, audience size, available space, ambient light, source device, and type of content. Sharing these details early helps the ITShop team review a more suitable equipment request instead of treating every venue as the same.",
          "Whether you need one display for a focused meeting or multiple screens for a wider programme, the rental period and equipment request can be planned around the actual dates of use."
        ]
      },
      {
        title: "Plan the Complete Display Setup, Not Just the Screen",
        body: [
          "A successful display setup involves more than choosing a TV or projector. Before requesting a rental, consider the venue size, expected audience, screen position, viewing distance, available power, room lighting, and how the content will connect to the display.",
          "It is also useful to state whether your source will be a laptop, media device, presentation system, or another input. Cable type, adapter needs, resolution, mounting or table placement, and access to a suitable projection surface can all affect the final setup.",
          "If your team also needs computers, you can plan laptops and display equipment within the same rental workflow. This is useful for training rooms, conferences, workshops, temporary offices, and presentations where the content device and the main screen must work together.",
          "Include the event date, delivery location, setup window, programme duration, quantity, and any special instructions in your request. Clear information allows availability, pricing, accessories, and fulfilment requirements to be reviewed before confirmation.",
          "ITShop helps you request display equipment around the work you need to complete, so your team can focus on the presentation, class, meeting, or event rather than purchasing equipment for short-term use."
        ]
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
        title: "Why Rent Gaming and VR Equipment for a Short-Term Experience?",
        body: [
          "Gaming and virtual reality equipment can turn an ordinary event, exhibition, activation, or team session into a more interactive experience. Because this technology is often needed for a specific campaign or programme, buying every device may create unnecessary cost, storage, and maintenance after the event ends.",
          "Gaming and VR rental allows event planners, brands, schools, entertainment teams, and organisations to request specialist devices for a defined period. The equipment can support the experience while it is active and be returned when the project is complete.",
          "This approach is useful when you want to test an experience, run a limited campaign, support a temporary gaming area, or serve additional participants without permanently expanding your equipment inventory.",
          "The best device mix depends on the intended activity, number of users, session length, available space, power, displays, and software requirements. Providing a clear brief helps the request move beyond simply asking for a headset or console.",
          "ITShop reviews rental requests around the actual programme so availability, equipment type, quantities, timing, and operational requirements can be considered before confirmation."
        ]
      },
      {
        title: "Gaming and VR Rental for Activations, Exhibitions, and Team Events",
        body: [
          "Brands can use gaming and VR equipment for customer activations, product launches, campaign experiences, exhibition booths, and promotional events. Interactive content can encourage visitors to participate rather than only watch a static display.",
          "Event organisers can request equipment for gaming zones, competitions, entertainment lounges, private celebrations, conferences, and technology showcases. Schools and training organisations may also use VR for demonstrations, digital learning programmes, innovation events, and supervised educational experiences.",
          "Companies can include gaming activities in team engagement days, staff events, retreats, or temporary recreation spaces. The rental model keeps the equipment period aligned with the programme instead of requiring a permanent purchase for occasional use.",
          "Different experiences may require VR headsets, gaming systems, controllers, suitable computers, televisions or monitors, networking equipment, and an organised participant flow. The exact combination should be based on the content and expected users.",
          "From a small supervised demonstration to a larger multi-device activity, sharing the purpose and scale of the event helps the ITShop team review the request in the right context."
        ]
      },
      {
        title: "How to Plan a Gaming or Virtual Reality Rental",
        body: [
          "Start with the experience you want participants to have. Explain whether the equipment is for free play, a competition, a guided VR demonstration, a branded activation, education, or a team session. This helps identify the devices and supporting setup that may be required.",
          "Include the venue, dates, operating hours, expected number of participants, preferred games or applications, age group, and estimated session time. For VR activities, available floor space, supervision, movement area, and participant management should also be considered.",
          "Power supply, internet access, screens, audio, controllers, computers, charging, and connections may be part of the wider setup. If you need laptops, displays, or Wi-Fi alongside the gaming equipment, note them in the same request so the full requirement can be reviewed together.",
          "It is also important to allow time for delivery, setup checks, content preparation, and testing before participants arrive. Equipment availability and compatibility should be confirmed rather than assumed from the device name alone.",
          "A detailed brief helps ITShop assess the rental period, quantity, equipment options, and fulfilment needs for a smoother interactive programme."
        ]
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
        title: "Why Choose Wi-Fi Rental for Temporary Internet Access?",
        body: [
          "Reliable internet access is essential for many trainings, events, temporary offices, field projects, and team operations. But a permanent broadband installation may not be practical when the location is only being used for a short period or the team needs to move between sites.",
          "Wi-Fi rental provides a flexible way to request MiFi devices, routers, and temporary networking equipment around the dates of a project. Instead of purchasing devices for occasional use, organisations can plan connectivity for the active period and return the equipment afterward.",
          "This can be useful when a venue has no suitable guest network, a temporary office needs connectivity while longer-term arrangements are being made, or a project team needs portable internet access for field coordination and cloud-based work.",
          "Internet performance depends on factors such as network coverage, location, connected users, device capability, data requirements, and local conditions. A good rental request should therefore describe the work being done rather than focus only on the number of routers required.",
          "ITShop uses the information provided to review device availability, rental duration, delivery needs, and the connectivity requirement before the request is confirmed."
        ]
      },
      {
        title: "Wi-Fi Rental for Training, Events, Offices, and Field Teams",
        body: [
          "Training centres can request temporary Wi-Fi for software classes, digital skills programmes, workshops, onboarding sessions, and learning platforms that require participants to work online. Schools and exam teams may also need managed connectivity for approved digital activities and temporary computer rooms.",
          "Event organisers can use portable internet equipment for registration desks, ticket validation, exhibitor coordination, speaker support, payment devices, and event administration. Because event venues vary, the expected users and critical online tasks should be stated in advance.",
          "Businesses can request Wi-Fi devices for pop-up offices, temporary staff, project locations, meetings, remote teams, or office transitions. Field teams may need portable connectivity for reporting, communication, document access, and data submission while working away from a permanent office.",
          "Some projects need one portable device for a small team, while others require several access points or routers serving different rooms or work groups. The suitable arrangement depends on coverage area, walls, floors, user density, and the type of online activity.",
          "Planning the connection around the real workload helps avoid treating light browsing, video meetings, cloud applications, large downloads, and multi-user training as if they have identical requirements."
        ]
      },
      {
        title: "Plan Devices, Coverage, and Data Requirements Together",
        body: [
          "Before requesting Wi-Fi rental, share the exact address, indoor or outdoor setting, rental dates, expected number of users, number of connected devices, and the online applications the team will use. These details help provide a clearer picture of the expected demand.",
          "Consider whether users will browse websites, access email, join video calls, stream content, use cloud software, upload files, or complete online assessments. Also state whether the connection is the main service for the project or an additional option supporting another available network.",
          "Many temporary operations need laptops and internet access together. A training programme may require computers for every participant and connectivity for course platforms. An event may combine Wi-Fi with registration laptops, printers, barcode scanners, or display equipment.",
          "Keeping related equipment in one request makes it easier to review quantities, dates, delivery details, and device responsibilities across the project. It also helps the admin team identify where compatibility or additional information may be needed.",
          "Network coverage and speed cannot be judged from a device name alone, so final availability and suitability should be reviewed for the location. Give ITShop a detailed brief to help plan a more appropriate temporary connectivity request."
        ]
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
        title: "Why Rent a Printer Instead of Buying One?",
        body: [
          "A temporary office, event desk, training programme, registration centre, or short-term project may need dependable printing without needing another permanent machine. Buying a printer for limited use can add the cost of purchase, storage, maintenance, and idle equipment after the work is complete.",
          "Printer rental allows organisations to request equipment for the actual project period. When the event, programme, or temporary operation ends, the printer can be returned instead of remaining unused at the venue or office.",
          "This option is useful when an existing printer cannot handle an increase in workload, a team is opening a temporary location, or a programme needs additional printing capacity for a defined number of days, weeks, or months.",
          "The right printer depends on what you need to produce. Black-and-white office documents, colour materials, receipts, labels, certificates, training handouts, and high-volume forms may require different printer capabilities and consumables.",
          "With ITShop, you can describe the workload, location, dates, paper needs, and quantity required so the request can be reviewed against available printer options and fulfilment requirements."
        ]
      },
      {
        title: "Printer Rental for Offices, Events, Training, and Registration",
        body: [
          "Businesses can rent printers for temporary offices, project teams, audit rooms, recruitment exercises, seasonal operations, staff onboarding, and periods when the normal office printer is not enough for the workload.",
          "Event organisers can use rental printers at registration desks, accreditation points, production offices, exhibitor support areas, and administrative stations. Depending on the event workflow, teams may need to print attendee lists, passes, receipts, schedules, forms, labels, or last-minute documents.",
          "Training centres, schools, and institutions can request printers for course materials, assessment documents, certificates, class lists, forms, and programme administration. NGOs and field projects may also need temporary printing at project offices or operational locations.",
          "Some teams only need straightforward A4 black-and-white printing, while others may require colour output, automatic double-sided printing, copying, scanning, or support for a particular paper size. Stating these needs early helps narrow the request.",
          "Whether the requirement is for one desk or several workstations, the printer quantity and rental duration should reflect the number of users, expected daily output, and importance of printed documents to the operation."
        ]
      },
      {
        title: "Choose a Printer Based on Volume, Paper, and Workflow",
        body: [
          "Before requesting a printer, estimate how many pages the team expects to print each day and across the full rental period. Include whether the output is mainly text or graphics, black-and-white or colour, single-sided or double-sided, and the paper sizes you plan to use.",
          "State whether printing is the only requirement or if the team also needs scanning and copying. If the workflow uses special applications, network printing, USB connections, or multiple computers, include those details so compatibility can be considered.",
          "Consumables are an important part of printer planning. Clarify expected print volume and ask what is included with the rental, how additional toner or ink is handled, and whether your team will provide paper or request it as part of the arrangement.",
          "Printers often form part of a wider temporary setup. Registration teams may also need laptops, barcode scanners, internet access, and display equipment. Offices and training centres may combine printers with rented computers for a complete working environment.",
          "Provide the rental dates, delivery address, access instructions, required quantity, and setup deadline. ITShop can then review the equipment request, availability, pricing, and operational details before the rental is confirmed."
        ]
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
        title: "Why Rent Barcode Scanners for a Temporary Project?",
        body: [
          "Barcode scanners help teams capture product, asset, ticket, and identification data faster than entering every code manually. However, buying a large number of scanners may not make sense when the equipment is only needed for a stock count, event, rollout, audit, or seasonal operation.",
          "Barcode scanner rental gives retailers, warehouses, event organisers, schools, and project teams access to scanning devices for a defined period. The quantity can be planned around the active workforce and returned when the temporary workflow is complete.",
          "This approach can help organisations add short-term scanning capacity without permanently expanding their device inventory. It is also useful when a project involves multiple locations, additional temporary staff, or a deadline that requires more people to scan at the same time.",
          "Not every scanner works with every barcode, device, or software platform. The request should identify what will be scanned, where the data needs to go, and the computers or applications the scanners must work with.",
          "ITShop reviews the project details, rental dates, quantities, and equipment availability before confirmation, helping the request focus on the operational workflow rather than the scanner name alone."
        ]
      },
      {
        title: "Barcode Scanner Rental for Stocktaking, Retail, and Events",
        body: [
          "Retail teams can request barcode scanners for inventory counts, new-store setup, product verification, temporary sales locations, promotional activations, and seasonal stock checks. Additional devices allow more staff to work through items during a limited counting window.",
          "Warehouses and operations teams can use rented scanners for cycle counts, asset checks, goods receiving, dispatch preparation, relocation projects, and temporary increases in inventory activity. The correct setup depends on the barcode format and the system used to record each scan.",
          "Event organisers may need scanners for ticket validation, attendee check-in, access control workflows, badge processing, or tracking event materials. Schools, offices, and institutions can also use scanning devices during asset tagging, audits, and equipment verification exercises.",
          "Some workflows require scanners to stay connected to a laptop at a desk, while others need wireless movement across shelves, entrances, or storage areas. The physical environment and working distance should be included in the request.",
          "From a small registration desk to a multi-person stocktaking project, the rental quantity should be based on expected scan volume, available staff, workstations, and the time allowed to complete the task."
        ]
      },
      {
        title: "Check Barcode, Software, and Device Compatibility",
        body: [
          "Before requesting barcode scanners, identify the barcode types used in your workflow and whether the codes are printed on products, labels, tickets, badges, screens, or documents. One-dimensional barcodes and two-dimensional codes such as QR codes may require different scanner capabilities.",
          "Explain whether the scanners need to connect through USB, Bluetooth, or another supported method. Include the operating system, application, inventory platform, event software, or spreadsheet workflow that will receive the scanned information.",
          "If the project also needs laptops, printers, labels, or Wi-Fi, include them in the same equipment request. A registration setup may combine scanners with computers and printers, while a stocktaking team may need several laptops and portable connectivity across the location.",
          "Share the delivery location, rental dates, daily operating hours, number of users, expected scan volume, and any setup or testing deadline. Testing the intended workflow before full operations begin can help identify compatibility issues early.",
          "A clear technical and operational brief allows ITShop to review available options, quantities, pricing, and fulfilment needs for your barcode scanner rental request in Nigeria."
        ]
      }
    ]
  }
];

export function getRentalCategoryBySlug(slug: string) {
  return rentalCategoryCards.find((category) => category.slug === slug);
}
