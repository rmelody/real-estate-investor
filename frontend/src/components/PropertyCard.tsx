"use client";

import Image from "next/image";
import Link from "next/link";
import { Property } from "@/lib/mock-data";
import { Heart, MapPin, Bed, Bath, Square, Calendar, Car, Home as HomeIcon, Ruler } from "lucide-react";
import { useState } from "react";

export default function PropertyCard({
  property,
  isFavorite: initialFavorite,
}: {
  property: Property;
  isFavorite?: boolean;
}) {
  const [imageError, setImageError] = useState(false);
  const [isFav, setIsFav] = useState(!!initialFavorite);

  return (
    <Link href={`/properties/${property.id}`} className="group block">
      <div className="overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg">
        {/* Image */}
        <div className="relative aspect-[4/3] bg-muted">
          {!imageError ? (
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              onError={() => setImageError(true)}
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <HomeIcon className="h-12 w-12" />
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span
              className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                property.status === "active"
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                  : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
              }`}
            >
              {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
            </span>
          </div>
          <button
            className="absolute top-3 right-3 rounded-full bg-white/90 p-1.5 shadow-sm backdrop-blur-sm transition hover:bg-white dark:bg-zinc-900/90 dark:hover:bg-zinc-900"
            onClick={(e) => {
              e.preventDefault();
              setIsFav((v) => !v);
            }}
            aria-label="Toggle favorite"
          >
            <Heart
              className={`h-4 w-4 ${
                isFav ? "fill-red-500 text-red-500" : "text-zinc-500"
              }`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-lg font-bold">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
              maximumFractionDigits: 0,
            }).format(property.price)}
          </p>
          <p className="mt-1 line-clamp-1 text-sm font-medium">{property.title}</p>
          <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span>
              {property.city}, {property.state} {property.zip}
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Bed className="h-3.5 w-3.5" />
              {property.bedrooms} bd
            </span>
            <span className="flex items-center gap-1">
              <Bath className="h-3.5 w-3.5" />
              {property.bathrooms} ba
            </span>
            <span className="flex items-center gap-1">
              <Ruler className="h-3.5 w-3.5" />
              {property.sqft.toLocaleString()} sqft
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {property.yearBuilt}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg border bg-muted/40 p-2 text-center text-xs">
            <div>
              <p className="text-muted-foreground">Cap Rate</p>
              <p className="mt-0.5 font-semibold">{property.estimatedCapRate}%</p>
            </div>
            <div>
              <p className="text-muted-foreground">Cash on Cash</p>
              <p className="mt-0.5 font-semibold">{property.estimatedCashOnCash}%</p>
            </div>
            <div>
              <p className="text-muted-foreground">Rent</p>
              <p className="mt-0.5 font-semibold">
                ${property.estimatedRent.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
