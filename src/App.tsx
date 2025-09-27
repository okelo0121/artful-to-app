import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { GameSidebar } from "@/components/GameSidebar";
import { Marketplace } from "@/pages/Marketplace";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen bg-background text-foreground">
            {/* Sidebar */}
            <GameSidebar 
              isOpen={sidebarOpen} 
              onClose={() => setSidebarOpen(false)} 
            />
            
            {/* Main Content */}
            <div className="lg:pl-80">
              <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
              
              <main className="min-h-[calc(100vh-4rem)]">
                <Routes>
                  <Route path="/" element={<Marketplace />} />
                  <Route path="/chat" element={<div className="p-8 text-center text-muted-foreground">Chat Coming Soon</div>} />
                  <Route path="/community" element={<div className="p-8 text-center text-muted-foreground">Community Coming Soon</div>} />
                  <Route path="/profile" element={<div className="p-8 text-center text-muted-foreground">Profile Coming Soon</div>} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
