"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { mockProperties, formatCurrency } from "@/lib/mock-data";
import PropertyCard from "@/components/PropertyCard";
import { useFavorites } from "@/contexts/FavoritesContext";
import {
  Heart,
  Bed,
  Bath,
  Car,
  Calendar,
  MapPin,
  Ruler,
  Home as HomeIcon,
  ChevronLeft,
  Share2,
  Printer,
  Phone,
  Mail,
  CheckCircle2,
  TrendingUp,
  PiggyBank,
  Wallet,
  MapPinned,
} from "lucide-react";
import { useState } from "react";

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [selectedImage, setSelectedImage] = useState(0);
  const [imageError, setImageError] = useState(false);

  const { favorites, toggle } = useFavorites();
  const isFav = favorites.has(id);

  const property = mockProperties.find((p) => p.id === id);
  if (!property) return notFound();

  const related = mockProperties
    .filter((p) => p.id !== id)
    .slice(0, 3);

  const badges = {
    "single-family": "Single Family",
    "multi-family": "Multi-Family",
    condo: "Condo",
    townhouse: "Townhouse",
  }[property.propertyType];

  const metrics = [
    {
      label: "Estimated Cap Rate",
      value: `${property.estimatedCapRate}%`,
      icon: TrendingUp,
      helper: `vs regional avg 5.2%`,
    },
    {
      label: "Cash on Cash",
      value: `${property.estimatedCashOnCash}%`,
      icon: Wallet,
      helper: "Return on down payment",
    },
    {
      label: "Estimated Rent",
      value: formatCurrency(property.estimatedRent),
      icon: PiggyBank,
      helper: "Market rent estimate",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/properties"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to listings
        </Link>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-md border bg-background px-3 py-2 text-sm hover:bg-muted transition-colors">
            <Share2 className="h-4 w-4" /> Share
          </button>
          <button className="inline-flex items-center gap-2 rounded-md border bg-background px-3 py-2 text-sm hover:bg-muted transition-colors">
            <Printer className="h-4 w-4" /> Print
          </button>
          <button
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              isFav
                ? "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
            onClick={() => toggle(id)}
          >
            <Heart className={`h-4 w-4 ${isFav ? "fill-red-500 text-red-500" : ""}`} />
            {isFav ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Gallery */}
          <div className="overflow-hidden rounded-xl border bg-card">
            <div className="relative aspect-[16/9] bg-muted">
              {!imageError ? (
                <Image
                  src={property.images[selectedImage]}
                  alt={property.title}
                  fill
                  className="object-cover"
                  priority
                  onError={() => setImageError(true)}
                  unoptimized
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  <HomeIcon className="h-16 w-16" />
                </div>
              )}
              <div className="absolute left-4 top-4">
                <span className="rounded-full border bg-white/90 px-2 py-0.5 text-[11px] font-semibold backdrop-blur-sm dark:bg-zinc-900/90">
                  {badges}
                </span>
              </div>
            </div>
            <div className="flex gap-2 border-t p-3">
              {property.images.map((src, idx) => (
                <button
                  key={idx}
                  className={`relative h-16 w-24 overflow-hidden rounded-lg border-2 transition-all ${
                    selectedImage === idx
                      ? "border-primary"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <Image
                    src={src}
                    alt={property.title}
                    fill
                    className="object-cover"
                    unoptimized
                    onError={() => {}}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Overview */}
          <div className="rounded-xl border bg-card">
            <div className="border-b px-4 py-3">
              <h2 className="text-lg font-semibold">Property Overview</h2>
            </div>
            <div className="p-5">
              <h1 className="text-2xl font-bold">{property.title}</h1>
              <div className="mt-2 flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {property.address}, {property.city}, {property.state}{" "}
                  {property.zip}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {property.description}
              </p>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="rounded-xl border bg-card">
            <div className="border-b px-4 py-3">
              <h2 className="text-lg font-semibold">Location</h2>
            </div>
            <div className="relative h-72 w-full bg-muted">
              <div className="flex h-full items-center justify-center gap-2 text-muted-foreground">
                <MapPinned className="h-5 w-5" />
                <span className="text-sm">
                  Map preview — connect a map provider to show this location
                </span>
              </div>
            </div>
          </div>

          {/* Property details grid */}
          <div className="rounded-xl border bg-card">
            <div className="border-b px-4 py-3">
              <h2 className="text-lg font-semibold">Property Details</h2>
            </div>
            <div className="grid divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {[
                ["Property Type", badges],
                ["Bedrooms", `${property.bedrooms}`],
                ["Bathrooms", `${property.bathrooms}`],
                ["Square Feet", `${property.sqft.toLocaleString()} sqft`],
                ["Lot Size", property.lotSize ? `${property.lotSize.toLocaleString()} sqft` : "–"],
                ["Year Built", `${property.yearBuilt}`],
                ["Parking", property.features.includes("Garage") ? "2 Car Garage" : "Driveway"],
                ["HOA", property.hoa ? `+${formatCurrency(property.hoa)}/mo` : "None"],
                ["MLS #", property.mlsNumber],
                ["Days on Market", `${property.daysOnMarket} days`],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="rounded-xl border bg-card">
            <div className="border-b px-4 py-3">
              <h2 className="text-lg font-semibold">Features & Highlights</h2>
            </div>
            <div className="p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="space-y-3 rounded-xl border bg-card shadow-sm">
            <div className="border-b px-4 py-3">
              <p className="text-sm font-medium text-muted-foreground">Price</p>
              <p className="text-3xl font-bold">{formatCurrency(property.price)}</p>
              <p className="text-xs text-muted-foreground">
                {formatCurrency(property.pricePerSqft)}/sqft
              </p>
            </div>
            <div className="space-y-3 px-4 py-4">
              {metrics.map(({ label, value, icon: Icon, helper }) => (
                <div key={label} className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3">
                  <div className="rounded-md bg-primary/10 p-1.5 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-lg font-bold">{value}</p>
                    <p className="text-xs text-muted-foreground">{helper}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t px-4 py-4">
              <button className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                Contact Agent
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm hover:bg-muted">
                  <Phone className="h-4 w-4" /> Call
                </button>
                <button className="flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm hover:bg-muted">
                  <Mail className="h-4 w-4" /> Email
                </button>
              </div>
            </div>
          </div>

          {/* Quick facts */}
          <div className="rounded-xl border bg-card">
            <div className="border-b px-4 py-3">
              <p className="font-semibold">Listing Details</p>
            </div>
            <ul className="divide-y">
              {[
                ["MLS #", property.mlsNumber],
                ["Status", property.status.charAt(0).toUpperCase() + property.status.slice(1)],
                ["Days on Market", String(property.daysOnMarket)],
                ["HOA Dues", property.hoa ? `$${property.hoa}/mo` : "None"],
              ].map(([label, value]) => (
                <li key={label} className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Similar Properties</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </div>
  );
}
