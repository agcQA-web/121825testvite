import { FilterState } from '@/types/property';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const amenitiesList = [
  'WiFi',
  'Kitchen',
  'Parking',
  'Pool',
  'Hot tub',
  'Air conditioning',
  'Fireplace',
  'Gym',
  'Beach access',
];

const propertyTypesList = [
  'House',
  'Apartment',
  'Villa',
  'Cabin',
  'Cottage',
  'Loft',
  'Bungalow',
  'Farmhouse',
  'Studio',
  'Tiny home',
];

export function FilterPanel({
  isOpen,
  onClose,
  filters,
  onFiltersChange,
}: FilterPanelProps) {
  const handlePriceChange = (value: number[]) => {
    onFiltersChange({
      ...filters,
      priceRange: [value[0], value[1]],
    });
  };

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    onFiltersChange({
      ...filters,
      amenities: newAmenities,
    });
  };

  const handlePropertyTypeToggle = (type: string) => {
    const newTypes = filters.propertyTypes.includes(type)
      ? filters.propertyTypes.filter((t) => t !== type)
      : [...filters.propertyTypes, type];
    onFiltersChange({
      ...filters,
      propertyTypes: newTypes,
    });
  };

  const handleInstantBookToggle = (checked: boolean) => {
    onFiltersChange({
      ...filters,
      instantBook: checked,
    });
  };

  const handleClearAll = () => {
    onFiltersChange({
      priceRange: [0, 3000],
      amenities: [],
      propertyTypes: [],
      instantBook: false,
      categories: [],
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md overflow-y-auto bg-[#FAF8F5]"
      >
        <SheetHeader className="border-b border-border pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-display text-2xl">Filters</SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full hover:bg-[#F7F4EF]"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </SheetHeader>

        <div className="space-y-8 py-6">
          {/* Price Range */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">Price range</h3>
            <div className="space-y-4">
              <Slider
                min={0}
                max={3000}
                step={50}
                value={filters.priceRange}
                onValueChange={handlePriceChange}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm">
                <div className="px-4 py-2 rounded-lg border border-border bg-white">
                  <span className="font-mono-accent font-semibold">
                    ${filters.priceRange[0]}
                  </span>
                </div>
                <span className="text-muted-foreground">to</span>
                <div className="px-4 py-2 rounded-lg border border-border bg-white">
                  <span className="font-mono-accent font-semibold">
                    ${filters.priceRange[1]}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Property Type */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">Property type</h3>
            <div className="grid grid-cols-2 gap-3">
              {propertyTypesList.map((type) => (
                <div
                  key={type}
                  className="flex items-center space-x-2 p-3 rounded-lg border border-border bg-white hover:bg-[#F7F4EF] transition-colors cursor-pointer"
                  onClick={() => handlePropertyTypeToggle(type)}
                >
                  <Checkbox
                    id={`type-${type}`}
                    checked={filters.propertyTypes.includes(type)}
                    onCheckedChange={() => handlePropertyTypeToggle(type)}
                  />
                  <Label
                    htmlFor={`type-${type}`}
                    className="text-sm cursor-pointer flex-1"
                  >
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">Amenities</h3>
            <div className="space-y-2">
              {amenitiesList.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-border bg-white hover:bg-[#F7F4EF] transition-colors cursor-pointer"
                  onClick={() => handleAmenityToggle(amenity)}
                >
                  <Checkbox
                    id={`amenity-${amenity}`}
                    checked={filters.amenities.includes(amenity)}
                    onCheckedChange={() => handleAmenityToggle(amenity)}
                  />
                  <Label
                    htmlFor={`amenity-${amenity}`}
                    className="text-sm cursor-pointer flex-1"
                  >
                    {amenity}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Instant Book */}
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-white">
              <div className="space-y-1">
                <Label htmlFor="instant-book" className="text-base font-medium">
                  Instant Book
                </Label>
                <p className="text-sm text-muted-foreground">
                  Book without waiting for host approval
                </p>
              </div>
              <Switch
                id="instant-book"
                checked={filters.instantBook}
                onCheckedChange={handleInstantBookToggle}
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 left-0 right-0 border-t border-border bg-[#FAF8F5] p-4 flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            onClick={handleClearAll}
            className="hover:bg-[#F7F4EF]"
          >
            Clear all
          </Button>
          <Button
            onClick={onClose}
            className="bg-[#2B2B2B] text-white hover:bg-[#2B2B2B]/90 rounded-lg px-8"
          >
            Show results
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
