import { useState } from 'react';
import { Property } from '@/types/property';
import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface PropertyCardProps {
  property: Property;
  onWishlistToggle: (propertyId: string) => void;
  isWishlisted: boolean;
}

export function PropertyCard({
  property,
  onWishlistToggle,
  isWishlisted,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onWishlistToggle(property.id);
  };

  return (
    <div
      className={cn(
        'group cursor-pointer transition-all duration-200',
        isHovered && 'transform -translate-y-1'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Carousel */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-3 bg-muted">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          className={cn(
            'w-full h-full object-cover transition-transform duration-300',
            isHovered && 'scale-105'
          )}
        />

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white transition-all duration-200 hover:scale-110"
          style={{
            animation: isWishlisted ? 'heartBounce 400ms ease-out' : 'none',
          }}
        >
          <Heart
            className={cn(
              'h-5 w-5 transition-colors duration-200',
              isWishlisted
                ? 'fill-[#FF5A5F] text-[#FF5A5F]'
                : 'text-[#2B2B2B]'
            )}
          />
        </button>

        {/* Navigation Arrows */}
        {property.images.length > 1 && isHovered && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/90 hover:bg-white transition-all duration-200 opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4 text-[#2B2B2B]" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/90 hover:bg-white transition-all duration-200 opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4 text-[#2B2B2B]" />
            </button>
          </>
        )}

        {/* Image Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentImageIndex(index);
                }}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-200',
                  index === currentImageIndex
                    ? 'w-6 bg-white'
                    : 'w-1.5 bg-white/60 hover:bg-white/80'
                )}
              />
            ))}
          </div>
        )}

        {/* Instant Book Badge */}
        {property.instantBook && (
          <Badge className="absolute top-3 left-3 bg-white text-[#2B2B2B] hover:bg-white font-medium">
            Instant Book
          </Badge>
        )}

        {/* Shadow Overlay */}
        <div
          className={cn(
            'absolute inset-0 shadow-[inset_0_-40px_40px_-20px_rgba(0,0,0,0.3)] pointer-events-none transition-opacity duration-300',
            isHovered ? 'opacity-60' : 'opacity-40'
          )}
        />
      </div>

      {/* Property Details */}
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-[#2B2B2B] truncate">
              {property.location}, {property.country}
            </h3>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-4 w-4 fill-[#2B2B2B] text-[#2B2B2B]" />
            <span className="text-sm font-medium text-[#2B2B2B]">
              {property.rating}
            </span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground truncate">
          {property.title}
        </p>

        <p className="text-sm text-muted-foreground">
          {property.availableFrom} – {property.availableTo}
        </p>

        <div className="flex items-baseline gap-1 pt-1">
          <span className="font-mono-accent text-base font-semibold text-[#2B2B2B]">
            ${property.price}
          </span>
          <span className="text-sm text-muted-foreground">night</span>
        </div>
      </div>

      <style>{`
        @keyframes heartBounce {
          0% {
            transform: scale(1);
          }
          30% {
            transform: scale(1.3);
          }
          60% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
