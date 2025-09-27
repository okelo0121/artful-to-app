import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";

export interface GameItem {
  id: string;
  title: string;
  game: string;
  price: string;
  priceUsd?: string;
  image: string;
  trending?: boolean;
  rarity?: "common" | "rare" | "legendary" | "mythic";
}

interface ItemCardProps {
  item: GameItem;
  onView?: (id: string) => void;
}

const rarityColors = {
  common: "bg-gray-500",
  rare: "bg-blue-500",
  legendary: "bg-purple-500",
  mythic: "bg-yellow-500",
};

export function ItemCard({ item, onView }: ItemCardProps) {
  return (
    <Card className="group bg-gradient-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-glow hover:scale-[1.02] animate-scale-in overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Trending badge */}
        {item.trending && (
          <Badge className="absolute top-3 right-3 bg-success text-success-foreground">
            <TrendingUp className="h-3 w-3 mr-1" />
            Trending
          </Badge>
        )}
        
        {/* Rarity indicator */}
        {item.rarity && (
          <div className={`absolute top-3 left-3 w-3 h-3 rounded-full ${rarityColors[item.rarity]} shadow-glow`} />
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Title and Game */}
          <div>
            <h3 className="font-semibold text-card-foreground truncate group-hover:text-primary transition-colors">
              {item.title}
            </h3>
            <p className="text-sm text-muted-foreground">{item.game}</p>
          </div>
          
          {/* Price and Button */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-bold text-card-foreground">{item.price}</p>
              {item.priceUsd && (
                <p className="text-xs text-muted-foreground">{item.priceUsd}</p>
              )}
            </div>
            
            <Button
              variant="gaming"
              size="sm"
              onClick={() => onView?.(item.id)}
              className="shrink-0"
            >
              View
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}