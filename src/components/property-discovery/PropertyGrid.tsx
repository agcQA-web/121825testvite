import { Property } from '@/types/property';
import { PropertyCard } from './PropertyCard';

interface PropertyGridProps {
  properties: Property[];
  wishlistedProperties: Set<string>;
  onWishlistToggle: (propertyId: string) => void;
}

export function PropertyGrid({
  properties,
  wishlistedProperties,
  onWishlistToggle,
}: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="text-center space-y-3">
          <h3 className="font-display text-2xl font-semibold text-[#2B2B2B]">
            No properties found
          </h3>
          <p className="text-muted-foreground max-w-md">
            Try adjusting your filters or search criteria to find more properties.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          onWishlistToggle={onWishlistToggle}
          isWishlisted={wishlistedProperties.has(property.id)}
        />
      ))}
    </div>
  );
}
