import { MapPin, Users, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const PropertyHeader = () => {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Bengaluru, HSR Silk Board</h1>
          <div className="flex items-start gap-2 text-muted-foreground mb-4">
            <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
            <p className="text-sm">
              754/L-185, HSR Layout, Sector 6, behind Silkboard bus stand, Outer Ring road, Bengaluru - 560102
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Badge variant="secondary" className="bg-badge-booked/10 text-badge-booked border-badge-booked/20">
              <Users className="h-3 w-3 mr-1" />
              Booked by 200+ this week
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Building2 className="h-3 w-3 mr-1" />
              Perfect for Stay Near HSR Startup Scene
            </Badge>
          </div>
          
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Nestled in HSR layout near Silk Board Junction, goSTOPS Bengaluru HSR offers convenient access to Bengaluru's tech parks, dining, 
            shopping, and nightlife, making it a perfect spot for explorers looking to experience the city's dynamic culture and modern vibes.
          </p>
        </div>
        
        <div className="flex flex-col items-end">
          <p className="text-sm text-muted-foreground mb-1">Starting from</p>
          <p className="text-3xl md:text-4xl font-bold text-primary">₹517.86</p>
        </div>
      </div>
    </div>
  );
};

export default PropertyHeader;
