import Image from "next/image";

import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  imageClassName?: string;
  showTagline?: boolean;
};

export function SiteLogo({
  className,
  imageClassName,
  showTagline = true,
}: SiteLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src="/itshop_logo.svg"
        alt="ITShop"
        width={120}
        height={40}
        priority
        className={cn("h-8 w-auto", imageClassName)}
      />
      {showTagline ? (
        <span className="sr-only">Equipment Leasing</span>
      ) : null}
    </span>
  );
}
