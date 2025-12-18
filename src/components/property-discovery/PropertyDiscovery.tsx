import { useState, useEffect, useMemo } from 'react';
import { Property, FilterState } from '@/types/property';
import { categories, mockProperties } from '@/data/mockProperties';
import { NavigationBar } from './NavigationBar';
import { CategoryPills } from './CategoryPills';
import { PropertyGrid } from './PropertyGrid';
import { FilterPanel } from './FilterPanel';
import { MapToggle } from './MapToggle';
import { MapView } from './MapView';

export function PropertyDiscovery() {
  const [searchValue, setSearchValue] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMapView, setIsMapView] = useState(false);
  const [wishlistedProperties, setWishlistedProperties] = useState<Set<string>>(
    new Set()
  );
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>([]);
  const [loadedCount, setLoadedCount] = useState(12);

  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 3000],
    amenities: [],
    propertyTypes: [],
    instantBook: false,
    categories: [],
  });

  // Filter properties based on all criteria
  const filteredProperties = useMemo(() => {
    let filtered = mockProperties;

    // Search filter
    if (searchValue) {
      const search = searchValue.toLowerCase();
      filtered = filtered.filter(
        (property) =>
          property.location.toLowerCase().includes(search) ||
          property.country.toLowerCase().includes(search) ||
          property.title.toLowerCase().includes(search)
      );
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter(
        (property) => property.category === selectedCategory
      );
    }

    // Price range filter
    filtered = filtered.filter(
      (property) =>
        property.price >= filters.priceRange[0] &&
        property.price <= filters.priceRange[1]
    );

    // Amenities filter
    if (filters.amenities.length > 0) {
      filtered = filtered.filter((property) =>
        filters.amenities.every((amenity) =>
          property.amenities.includes(amenity)
        )
      );
    }

    // Property type filter
    if (filters.propertyTypes.length > 0) {
      filtered = filtered.filter((property) =>
        filters.propertyTypes.includes(property.propertyType)
      );
    }

    // Instant book filter
    if (filters.instantBook) {
      filtered = filtered.filter((property) => property.instantBook);
    }

    return filtered;
  }, [searchValue, selectedCategory, filters]);

  // Infinite scroll simulation
  useEffect(() => {
    setDisplayedProperties(filteredProperties.slice(0, loadedCount));
  }, [filteredProperties, loadedCount]);

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (isMapView) return;

      const scrollPosition = window.innerHeight + window.scrollY;
      const threshold = document.documentElement.scrollHeight - 500;

      if (
        scrollPosition >= threshold &&
        loadedCount < filteredProperties.length
      ) {
        setLoadedCount((prev) => Math.min(prev + 8, filteredProperties.length));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadedCount, filteredProperties.length, isMapView]);

  const handleWishlistToggle = (propertyId: string) => {
    setWishlistedProperties((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId);
      } else {
        newSet.add(propertyId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] grain-texture">
      <NavigationBar
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      <CategoryPills
        categories={categories}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        onFilterClick={() => setIsFilterOpen(true)}
      />

      <main className="container mx-auto px-6 py-8">
        {isMapView ? (
          <MapView properties={filteredProperties} />
        ) : (
          <PropertyGrid
            properties={displayedProperties}
            wishlistedProperties={wishlistedProperties}
            onWishlistToggle={handleWishlistToggle}
          />
        )}

        {!isMapView && loadedCount < filteredProperties.length && (
          <div className="flex justify-center py-8">
            <div className="animate-pulse text-muted-foreground">
              Loading more properties...
            </div>
          </div>
        )}
      </main>

      <MapToggle isMapView={isMapView} onToggle={() => setIsMapView(!isMapView)} />

      <FilterPanel
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
      />
    </div>
  );
}
