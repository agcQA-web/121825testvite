import { Property } from '@/types/property';
import { MapPin, Star } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface MapViewProps {
  properties: Property[];
}

export function MapView({ properties }: MapViewProps) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );

  return (
    <div className="relative w-full h-[calc(100vh-145px)] bg-[#F7F4EF] rounded-2xl overflow-hidden">
      {/* Placeholder Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E8E4DD] to-[#D4CFC5]">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#2B2B2B"
                strokeWidth="0.5"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Map Pins */}
      <div className="absolute inset-0">
        {properties.map((property, index) => {
          // Simple positioning based on index for demo
          const x = 20 + (index % 5) * 18;
          const y = 20 + Math.floor(index / 5) * 20;

          return (
            <button
              key={property.id}
              onClick={() => setSelectedProperty(property)}
              className={cn(
                'absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200',
                selectedProperty?.id === property.id
                  ? 'z-30 scale-110'
                  : 'z-20 hover:scale-105'
              )}
              style={{
                left: `${x}%`,
                top: `${y}%`,
              }}
            >
              <div
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-full shadow-lg transition-all duration-200',
                  selectedProperty?.id === property.id
                    ? 'bg-[#2B2B2B] text-white'
                    : 'bg-white text-[#2B2B2B] hover:shadow-xl'
                )}
              >
                <span className="font-mono-accent font-semibold text-sm">
                  ${property.price}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Property Preview Card */}
      {selectedProperty && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 w-full max-w-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            <div className="relative aspect-[4/3]">
              <img
                src={selectedProperty.images[0]}
                alt={selectedProperty.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white transition-all duration-200"
              >
                <MapPin className="h-5 w-5 text-[#2B2B2B]" />
              </button>
            </div>
            <div className="p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-semibold text-[#2B2B2B]">
                  {selectedProperty.location}, {selectedProperty.country}
                </h3>
                <div className="flex items-center gap-1 shrink-0">
                  <Star className="h-4 w-4 fill-[#2B2B2B] text-[#2B2B2B]" />
                  <span className="text-sm font-medium">
                    {selectedProperty.rating}
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {selectedProperty.title}
              </p>
              <div className="flex items-baseline gap-1 pt-1">
                <span className="font-mono-accent text-lg font-semibold text-[#2B2B2B]">
                  ${selectedProperty.price}
                </span>
                <span className="text-sm text-muted-foreground">night</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-30 flex flex-col gap-2">
        <button className="p-3 rounded-lg bg-white shadow-md hover:shadow-lg transition-all duration-200">
          <span className="text-xl">+</span>
        </button>
        <button className="p-3 rounded-lg bg-white shadow-md hover:shadow-lg transition-all duration-200">
          <span className="text-xl">−</span>
        </button>
      </div>
    </div>
  );
}
