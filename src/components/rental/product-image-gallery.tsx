"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import type { ProductGalleryImage } from "@/lib/catalog";
import { cn } from "@/lib/utils";

type ProductImageGalleryProps = {
  images: ProductGalleryImage[];
  priority?: boolean;
};

export function ProductImageGallery({ images, priority }: ProductImageGalleryProps) {
  const safeImages = useMemo(
    () => images.filter((image) => image.src).slice(0, 12),
    [images]
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = safeImages[activeIndex] ?? safeImages[0];

  if (!activeImage) return null;

  return (
    <div className="grid gap-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-muted">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority={priority}
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 58vw"
        />
      </div>

      {safeImages.length > 1 ? (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {safeImages.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "relative h-24 w-28 shrink-0 overflow-hidden rounded-md border bg-muted transition",
                activeIndex === index ? "border-primary ring-2 ring-primary/20" : "hover:border-primary"
              )}
              aria-label={`Show product image ${index + 1}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="112px"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
