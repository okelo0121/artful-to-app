import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatsCards } from "@/components/StatsCards";
import { FilterTabs } from "@/components/FilterTabs";
import { ItemGrid } from "@/components/ItemGrid";
import { mockItems } from "@/data/mockData";
import heroBanner from "@/assets/hero-banner.jpg";
import { useToast } from "@/hooks/use-toast";

export function Marketplace() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const handleViewItem = (id: string) => {
    toast({
      title: "Item Details",
      description: `Opening item ${id}. Item details page coming soon!`,
    });
  };

  const handleViewAll = () => {
    toast({
      title: "View All Items",
      description: "Showing all marketplace items...",
    });
  };

  const handleMobileFilter = () => {
    toast({
      title: "Filters",
      description: "Filter options coming soon!",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={heroBanner}
          alt="Gaming Marketplace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 animate-slide-up">
                Discover Game Items
              </h1>
              <p className="text-lg text-muted-foreground animate-slide-up" style={{ animationDelay: '200ms' }}>
                Trade legendary weapons, rare collectibles, and powerful artifacts in the ultimate gaming marketplace.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Mobile Search */}
        <div className="md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search items"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-12 bg-card border-border focus:border-primary"
            />
            <Button
              variant="outline-gaming"
              size="icon"
              onClick={handleMobileFilter}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-7 w-7"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <StatsCards />

        {/* Filter Tabs */}
        <FilterTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Items Grid */}
        <ItemGrid
          items={mockItems}
          onViewItem={handleViewItem}
          onViewAll={handleViewAll}
        />
      </div>
    </div>
  );
}