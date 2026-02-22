"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: { image_url: string; thumbnail_url: string }[];
  sold?: boolean;
}

export function ImageGallery({ images, sold }: ImageGalleryProps) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-lg bg-muted">
        <span className="text-muted-foreground">No images</span>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
        <Image
          src={images[current].image_url}
          alt={`Image ${current + 1}`}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        {sold && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="rounded-lg bg-destructive px-6 py-3 text-2xl font-bold text-white">
              SOLD
            </span>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <>
          <Button
            variant="secondary"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full opacity-80 hover:opacity-100"
            onClick={() => setCurrent((c) => (c - 1 + images.length) % images.length)}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full opacity-80 hover:opacity-100"
            onClick={() => setCurrent((c) => (c + 1) % images.length)}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          <div className="mt-2 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  "h-2 w-2 rounded-full transition-colors",
                  i === current ? "bg-primary" : "bg-muted-foreground/30"
                )}
              />
            ))}
          </div>
        </>
      )}

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 transition-colors",
                i === current ? "border-primary" : "border-transparent"
              )}
            >
              <Image
                src={img.thumbnail_url}
                alt={`Thumbnail ${i + 1}`}
                fill
                className="object-cover"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
