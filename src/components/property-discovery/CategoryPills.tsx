import { Category } from '@/types/property';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CategoryPillsProps {
  categories: Category[];
  selectedCategory: string | null;
  onCategorySelect: (categoryId: string | null) => void;
  onFilterClick: () => void;
}

export function CategoryPills({
  categories,
  selectedCategory,
  onCategorySelect,
  onFilterClick,
}: CategoryPillsProps) {
  return (
    <div className="sticky top-[73px] z-40 w-full border-b border-border/40 bg-[#FAF8F5]/80 backdrop-blur-glass">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center gap-4">
          <ScrollArea className="flex-1">
            <div className="flex gap-3 pb-2">
              {categories.map((category, index) => (
                <button
                  key={category.id}
                  onClick={() =>
                    onCategorySelect(
                      selectedCategory === category.id ? null : category.id
                    )
                  }
                  className={cn(
                    'flex flex-col items-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 whitespace-nowrap group',
                    'hover:bg-[#F7F4EF] hover:shadow-sm',
                    selectedCategory === category.id
                      ? 'bg-white shadow-md border-2 border-[#2B2B2B]'
                      : 'border border-transparent opacity-70 hover:opacity-100'
                  )}
                  style={{
                    animation: `slideIn 300ms ease-out ${index * 50}ms both`,
                  }}
                >
                  <span className="text-2xl">{category.icon}</span>
                  <span className="text-xs font-medium text-[#2B2B2B]">
                    {category.label}
                  </span>
                </button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>

          <Button
            variant="outline"
            size="sm"
            onClick={onFilterClick}
            className="flex items-center gap-2 rounded-xl border-border hover:bg-[#F7F4EF] hover:shadow-sm transition-all duration-200 shrink-0"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Filters</span>
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
