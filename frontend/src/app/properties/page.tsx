"use client";

import { useState, useEffect, useCallback } from "react";
import PropertyCard from "@/components/PropertyCard";
import { useFavorites } from "@/contexts/FavoritesContext";
import { api } from "@/lib/api";
import { Property } from "@/lib/mock-data";

export const metadata = {
  title: "Properties",
  description: "Browse investment properties",
};

type Filters = {
  type: string;
  maxPrice: string;
  sort: string;
  search: string;
};

export default function PropertiesPage() {
  const [filters, setFilters] = useState<Filters>({
    type: "",
    maxPrice: "",
    sort: "newest",
    search: "",
  });
  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { favorites } = useFavorites();

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filters.type) params.set("property_type", filters.type);
      if (filters.search) params.set("search", filters.search);
      const data = (await api(`/api/properties/?${params.toString()}`)) as Property[];
      setItems(data);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load properties.");
    } finally {
      setLoading(false);
    }
  }, [filters.type, filters.search]);

  useEffect(() => {
    load();
  }, [load]);

  const update = (key: keyof Filters) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, [key]: event.target.value }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Investment Properties</h1>
        <p className="mt-1 text-muted-foreground">
          Discover off-market and listed deals tailored for investors
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          value={filters.search}
          onChange={update("search")}
          placeholder="Search by address, city, or notes…"
          className="h-10 rounded-md border bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <select
          value={filters.type}
          onChange={update("type")}
          className="h-10 rounded-md border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">All Types</option>
          <option value="single_family">Single Family</option>
          <option value="multi_family">Multi-Family</option>
          <option value="condo">Condo</option>
          <option value="townhouse">Townhouse</option>
        </select>
        <select
          value={filters.maxPrice}
          onChange={update("maxPrice")}
          className="h-10 rounded-md border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">All Prices</option>
          <option value="300000">Under $300k</option>
          <option value="500000">$300k – $500k</option>
          <option value="750000">$500k – $750k</option>
          <option value="999999999">Over $750k</option>
        </select>
        <select
          value={filters.sort}
          onChange={update("sort")}
          className="h-10 rounded-md border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="newest">Sort: Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-64 animate-pulse rounded-xl border bg-muted"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={favorites.has(property.id)}
            />
          ))}
        </div>
      )}

      <div className="flex justify-center pt-4">
        <button className="rounded-md border bg-background px-6 py-2.5 text-sm font-medium hover:bg-muted transition-colors">
          Load More
        </button>
      </div>
    </div>
  );
}
