import {
  BadgeCheck,
  Banknote,
  CalendarDays,
  Laptop,
  type LucideIcon,
  Rocket,
  ShieldCheck,
  Truck,
  TrendingUp,
  Users,
} from "lucide-react";

type BenefitItem = {
  title: string;
  description: string;
  icon?: string;
};

type RentSafelySectionProps = {
  eyebrow: string;
  heading: string;
  benefits: BenefitItem[];
};

const iconMap: Record<string, LucideIcon> = {
  cost: Banknote,
  scale: Rocket,
  flexible: CalendarDays,
  devices: Laptop,
  growth: TrendingUp,
  support: Users,
  verified: BadgeCheck,
  delivery: Truck,
  secure: ShieldCheck,
};

function getIcon(iconName?: string): LucideIcon {
  if (iconName && iconMap[iconName]) return iconMap[iconName];
  return BadgeCheck;
}

export function RentSafelySection({
  eyebrow,
  heading,
  benefits,
}: RentSafelySectionProps) {
  return (
    <section className="border-y bg-card">
      <div className="container-page py-14">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-semibold md:text-3xl">{heading}</h2>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {benefits.map((benefit) => {
            const Icon = getIcon(benefit.icon);
            return (
              <div
                key={benefit.title}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                  <Icon className="h-7 w-7 text-primary" aria-hidden />
                </div>
                <h3 className="mt-4 text-base font-semibold">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
