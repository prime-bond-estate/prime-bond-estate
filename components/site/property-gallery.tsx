"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "./lightbox";

interface PropertyGalleryProps {
  images: string[];
  propertyName: string;
}

export function PropertyGallery({ images, propertyName }: PropertyGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const validImages = images.filter(Boolean);
  if (validImages.length === 0) return null;

  const [main, second, third] = validImages;

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  return (
    <>
      <div className="grid h-[484px] grid-cols-1 gap-1 overflow-hidden rounded-md md:grid-cols-3 md:grid-rows-2">
        {/* Main large image */}
        <div
          onClick={() => openLightbox(0)}
          className="group relative cursor-zoom-in overflow-hidden md:col-span-2 md:row-span-2"
        >
          {main && (
            <Image
              src={main}
              alt={propertyName}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        {/* Second image */}
        {second && (
          <div
            onClick={() => openLightbox(1)}
            className="group relative hidden cursor-zoom-in overflow-hidden md:block"
          >
            <Image
              src={second}
              alt={`${propertyName} 2`}
              fill
              sizes="400px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        )}

        {/* Third image */}
        {third && (
          <div
            onClick={() => openLightbox(2)}
            className="group relative hidden cursor-zoom-in overflow-hidden md:block"
          >
            <Image
              src={third}
              alt={`${propertyName} 3`}
              fill
              sizes="400px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        )}
      </div>

      <Lightbox
        images={validImages}
        currentIndex={currentIndex}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onNavigate={setCurrentIndex}
      />
    </>
  );
}
