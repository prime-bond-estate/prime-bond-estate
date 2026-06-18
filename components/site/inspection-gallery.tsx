"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "./lightbox";

interface InspectionGalleryProps {
  images: readonly string[] | string[];
  propertyName: string;
}

export function InspectionGallery({ images, propertyName }: InspectionGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const imageArray = Array.from(images);
  if (imageArray.length === 0) return null;

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        {imageArray.map((src, index) => (
          <div
            key={src}
            onClick={() => openLightbox(index)}
            className="group relative aspect-[16/10] cursor-zoom-in overflow-hidden rounded-md border border-border"
          >
            <Image
              src={src}
              alt={`${propertyName} inspection view ${index + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, 220px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        ))}
      </div>

      <Lightbox
        images={imageArray}
        currentIndex={currentIndex}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onNavigate={setCurrentIndex}
      />
    </>
  );
}
