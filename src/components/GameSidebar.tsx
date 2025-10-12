import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Store, MessageCircle, Users, User, Wallet, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface GameSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { title: "Market", path: "/", icon: Store },
  { title: "Chat", path: "/chat", icon: MessageCircle },
  { title: "Community", path: "/community", icon: Users },
  { title: "Profile", path: "/profile", icon: User },
];

export function GameSidebar({ isOpen, onClose }: GameSidebarProps) {
  const { toast } = useToast();

  const handleDisconnect = () => {
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected successfully.",
    });
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        "fixed left-0 top-0 z-50 h-full w-80 bg-sidebar border-r border-sidebar-border transition-transform duration-300 lg:static lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Header with close button */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border lg:hidden">
          <h2 className="text-lg font-semibold text-sidebar-foreground">Menu</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Logo section - desktop */}
        <div className="hidden lg:flex items-center justify-between p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-xl font-bold text-sidebar-foreground">Starken</span>
          </div>
        </div>

        {/* User Profile Section */}
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent/50">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/placeholder-avatar.jpg" />
              <AvatarFallback className="bg-primary text-primary-foreground">
                OX
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                0xgnje...gafn
              </p>
              <p className="text-xs text-sidebar-foreground/60 flex items-center gap-1">
                <Wallet className="h-3 w-3" />
                Asset: <span className="text-success font-medium">$200</span>
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-glow"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )
              }
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span>{item.title}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border">
          <Button 
            variant="outline-gaming" 
            className="w-full"
            onClick={handleDisconnect}
          >
            Disconnect Wallet
          </Button>
        </div>
      </div>
    </>
  );
}