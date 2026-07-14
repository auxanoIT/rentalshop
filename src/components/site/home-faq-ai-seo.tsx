export const homeRentalFaqs = [
  {
    question: "Can I rent laptops for a short project in Nigeria?",
    answer:
      "Yes. ITShop supports laptop rental for trainings, CBT exams, events, temporary office work, onboarding, remote teams, and short business projects across Nigeria.",
  },
  {
    question: "How is laptop rental price calculated?",
    answer:
      "Rental cost is estimated from the device type, daily rate, quantity, start date, and return date. Delivery,  and special setup requirements can be reviewed separately by admin.",
  },
  {
    question: "Can I request custom laptop specifications?",
    answer:
      "Yes. Customers can request custom processors, RAM, storage, operating systems, MacBooks, workstations, bulk quantities, or other IT equipment for availability and pricing review.",
  },
  {
    question: "Do I need an account before renting from ITShop?",
    answer:
      "No. ITShop supports guest checkout. You submit your rental details, contact information, delivery address, and rental purpose for admin review.",
  },
  {
    question: "Can businesses rent laptops for temporary staff or project teams?",
    answer:
      "Yes. Businesses can rent laptops for temporary staff, consultants, field teams, onboarding, meetings, office overflow, and short-term projects without buying new devices.",
  },
  {
    question: "Can schools and training centres rent laptops in bulk?",
    answer:
      "Yes. Schools, CBT exam centres, bootcamps, and training providers can request bulk laptop rental for classes, digital assessments, software training, workshops, and e-learning programmes.",
  },
  {
    question: "Is delivery included in the rental estimate?",
    answer:
      "The instant estimate excludes delivery. Delivery cost,  location details, and any special handling needs can be reviewed by admin before final confirmation.",
  },
  {
    question: "What happens after I submit a rental request?",
    answer:
      "ITShop reviews your device choice, quantity, rental dates, customer details, payment preference, documents, delivery address, and return plan before confirming the order.",
  },
  {
    question: "Can I rent other IT equipment apart from laptops?",
    answer:
      "Yes. ITShop is structured to support requests for projectors, monitors, printers, barcode scanners, networking devices, WiFi rental, UPS systems, tablets, and other business technology equipment.",
  },
];

export function HomeFaqAiSeo() {
  return (
    <section className="border-t bg-card">
      <div className="container-page py-14 lg:py-18">
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-semibold tracking-tight md:text-4xl">
          Laptop rental questions Nigerian customers ask before checkout
        </h2>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {homeRentalFaqs.map((faq) => (
            <details key={faq.question} className="group rounded-lg border bg-background p-5">
              <summary className="cursor-pointer list-none text-base font-semibold">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
