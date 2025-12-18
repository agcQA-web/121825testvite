import { Search, Menu, User, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface NavigationBarProps {
  onSearchChange: (value: string) => void;
  searchValue: string;
}

export function NavigationBar({ onSearchChange, searchValue }: NavigationBarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-[#FAF8F5]/80 backdrop-blur-glass">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-2xl font-display font-bold text-[#FF5A5F]">
              airbnb
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search destinations..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-12 pr-4 py-6 rounded-full border-border bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex items-center gap-2 text-sm font-medium hover:bg-[#F7F4EF] rounded-full px-4"
            >
              Airbnb your home
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-[#F7F4EF]"
            >
              <Globe className="h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              className="flex items-center gap-3 rounded-full border-border hover:shadow-md transition-shadow duration-200 pl-3 pr-2 py-2"
            >
              <Menu className="h-4 w-4" />
              <div className="h-8 w-8 rounded-full bg-[#2B2B2B] flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
