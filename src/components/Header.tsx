import { Button } from "@/components/ui/button";
import { ChevronDown, Download } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-muted/30 backdrop-blur-sm sticky top-0 z-50 border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">
              <span className="text-primary">go</span>
              <span className="text-secondary">STOPS</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
              Destinations <ChevronDown className="h-4 w-4" />
            </button>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Workation
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Coliving
            </a>
            <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
              goSTOPS for Business <ChevronDown className="h-4 w-4" />
            </button>
            <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
              Collaborate with Us <ChevronDown className="h-4 w-4" />
            </button>
          </nav>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download App
          </Button>
          <Button size="sm">Login</Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
