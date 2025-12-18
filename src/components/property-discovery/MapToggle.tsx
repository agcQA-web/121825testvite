import { Map } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MapToggleProps {
  isMapView: boolean;
  onToggle: () => void;
}

export function MapToggle({ isMapView, onToggle }: MapToggleProps) {
  return (
    <Button
      onClick={onToggle}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-[#2B2B2B] text-white hover:bg-[#2B2B2B]/90 rounded-full px-6 py-6 shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
    >
      <Map className="h-5 w-5" />
      <span className="font-medium">
        {isMapView ? 'Show list' : 'Show map'}
      </span>
    </Button>
  );
}
