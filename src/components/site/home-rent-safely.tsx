import {
  BadgeCheck,
  Laptop,
  PackageCheck,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";

const safeRentalItems = [
  {
    icon: Laptop,
    title: "New or quality-checked devices",
    description: "Every rental device is reviewed before release.",
  },
  {
    icon: ShieldCheck,
    title: "Rental document review",
    description: "Orders, IDs, and rental details are checked by admin.",
  },
  {
    icon: ReceiptText,
    title: "No hidden costs",
    description: "You see the rental price before checkout.",
  },
  {
    icon: PackageCheck,
    title: "Reliable top models",
    description: "Business-ready laptops and IT equipment for real work.",
  },
];

export function HomeRentSafely() {
  return (
    <section className="bg-background">
      <div className="container-page py-14 md:py-16">
        <div className="text-center">
          
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            Rent safely with ITShop
          </h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {safeRentalItems.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center"
            >
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-secondary text-primary">
                <BadgeCheck
                  className="absolute right-1 top-2 h-5 w-5"
                  aria-hidden
                />
                <item.icon className="h-12 w-12 stroke-[1.7]" aria-hidden />
              </div>
              <h3 className="mt-4 max-w-[190px] text-base font-semibold leading-tight">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[190px] text-xs leading-5 text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
