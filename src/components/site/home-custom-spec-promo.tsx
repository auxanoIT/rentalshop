import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";

const whatsappHref =
  "https://wa.me/2348062218546?text=Hello%20ITShop%2C%20I%20need%20a%20custom%20equipment%20specification%20for%20rental.";

export function HomeCustomSpecPromo() {
  return (
    <section className="bg-background">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[0.78fr_0.62fr] md:items-center md:py-14">
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-primary">
          <Image
            src="/images/promos/custom-spec-whatsapp-clean.webp"
            alt="Nigerian professionals chatting with ITShop about custom laptop rental specifications"
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            className="object-cover"
          />
        </div>

        <div className="md:pl-6">
          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            Need a Custom Specification? Chat With Us Live
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">
            Tell us the laptop spec, quantity, rental dates, city, and workload.
            ITShop will confirm availability and pricing on WhatsApp.
          </p>
          <Button asChild size="lg" className="mt-6 rounded-full px-6">
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden />
              Chat on WhatsApp
              <ArrowRight aria-hidden />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
