import { mockProperties } from "@/lib/mock-data";
import PropertyCard from "@/components/PropertyCard";

export const metadata = {
  title: "Favorites",
  description: "Saved investment properties",
};

export default function FavoritesPage() {
  const { favorites, toggle } = useFavorites();

  const favoritesList = mockProperties.filter((p) => favorites.has(p.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Favorites</h1>
        <p className="mt-1 text-muted-foreground">
          Your saved properties and potential deals
        </p>
      </div>

      {favoritesList.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed py-16">
          <p className="text-lg font-medium">No saved properties</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Browse listings and tap the heart icon to save deals
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favoritesList.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={favorites.has(property.id)}
            />
          ))}
        </div>
      )}

      <div className="flex justify-center pt-4">
        <p className="text-sm text-muted-foreground">
          {favoritesList.length} saved{" "}
          {favoritesList.length === 1 ? "property" : "properties"}
        </p>
      </div>
    </div>
  );
}
