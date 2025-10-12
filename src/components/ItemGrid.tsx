import { ItemCard, type GameItem } from "./ItemCard";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface ItemGridProps {
  items: GameItem[];
  onViewItem?: (id: string) => void;
  onViewAll?: () => void;
}

export function ItemGrid({ items, onViewItem, onViewAll }: ItemGridProps) {
  const { toast } = useToast();

  const handleLoadMore = () => {
    toast({
      title: "Loading More Items",
      description: "Fetching additional items from the marketplace...",
    });
  };

  return (
    <section className="space-y-6 animate-fade-in">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">Featured Items</h2>
        <Button
          variant="link"
          onClick={onViewAll}
          className="text-primary hover:text-primary/80 p-0 h-auto"
        >
          View All
        </Button>
      </div>
      
      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ItemCard item={item} onView={onViewItem} />
          </div>
        ))}
      </div>
      
      {/* Load More */}
      <div className="flex justify-center pt-8">
        <Button
          variant="outline-gaming"
          size="lg"
          className="px-8"
          onClick={handleLoadMore}
        >
          Load More Items
        </Button>
      </div>
    </section>
  );
}