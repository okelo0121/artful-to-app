import { Menu, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/starken-logo.png";
import { useAuth } from "@/hooks/useAuth";

interface NavbarProps {
  onMenuClick?: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const { toast } = useToast();
  const { user, logout } = useAuth();

  const handleConnectWallet = () => {
    toast({
      title: "Connecting Wallet",
      description: "Please approve the connection in your wallet app.",
    });
  };

  const handleFilter = () => {
    toast({
      title: "Filters",
      description: "Filter options coming soon!",
    });
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Left side */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="hover:bg-accent"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:opacity-80 transition-opacity"
          >
            <img src={logo} alt="Starken" className="h-10 w-auto" />
          </Link>
        </div>

        {/* Center - Search */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search items"
              className="pl-10 pr-12 bg-card border-border focus:border-primary"
            />
            <Button
              variant="outline-gaming"
              size="icon"
              onClick={handleFilter}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-7 w-7"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="hidden sm:inline">{user.email}</span>
              <Button
                variant="outline-gaming"
                className="hidden sm:flex"
                onClick={logout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline-gaming"
                className="hidden sm:flex"
                onClick={handleConnectWallet}
              >
                Connect Wallet
              </Button>
              <Link to="/login">
                <Button variant="outline-gaming" className="hidden sm:flex">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="outline-gaming" className="hidden sm:flex">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
