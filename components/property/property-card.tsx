"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Property } from "@/lib/types";

const badgeStyles: Record<Property["badge_type"], string> = {
  promo: "bg-[#c0392b] text-foreground",
  featured: "bg-primary text-primary-foreground",
  sale: "border border-border bg-card text-foreground",
};

export function PropertyCard({ property }: { property: Property }) {
  const img = property.images?.[0];
  return (
    <motion.div
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/properties/${property.slug}`}
        className="group block overflow-hidden rounded-md border border-border bg-card transition-all hover:border-primary/40 hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
      >
        <div className="relative h-60 overflow-hidden">
          {img && (
            <Image
              src={img}
              alt={property.name}
              fill
              sizes="(max-width: 768px) 100vw, 380px"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          )}
          <div className="absolute left-3.5 top-3.5 flex gap-1.5">
            <span
              className={cn(
                "rounded-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
                badgeStyles[property.badge_type],
              )}
            >
              {property.badge}
            </span>
          </div>
        </div>
        <div className="p-5">
          <div className="text-[10px] uppercase tracking-[0.2em] text-primary">
            {property.cat_label}
          </div>
          <h3 className="mt-2 font-heading text-xl font-semibold leading-tight">
            {property.name}
          </h3>
          <div className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5 text-primary" />
            {property.location}
          </div>
          <div className="mt-3.5 flex items-baseline gap-2.5">
            <span className="font-display text-2xl text-primary">
              {property.price}
            </span>
            {property.old_price && (
              <span className="text-sm text-muted-foreground line-through">
                {property.old_price}
              </span>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs">
            <span className="font-medium text-foreground">{property.size}</span>
            <span className="font-bold uppercase tracking-wider text-primary">
              {property.status}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

