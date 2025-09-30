import { MapPin, Bus, Train, ChevronDown } from "lucide-react";

const LocationSection = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Getting Here</h2>
      <p className="text-sm text-muted-foreground mb-6 flex items-start gap-2">
        <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
        754/L-185, HSR Layout, Sector 6, behind Silkboard bus stand, Outer Ring road, Bengaluru - 560102
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-muted rounded-xl overflow-hidden h-[300px] flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Map view</p>
            <p className="text-xs text-muted-foreground mt-1">goSTOPS Bengaluru, HSR Silk Board</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <button className="w-full bg-card border border-border rounded-lg p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive/10 rounded-lg">
                <Bus className="h-5 w-5 text-destructive" />
              </div>
              <span className="font-medium">By Bus</span>
            </div>
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          </button>
          
          <button className="w-full bg-card border border-border rounded-lg p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive/10 rounded-lg">
                <Train className="h-5 w-5 text-destructive" />
              </div>
              <span className="font-medium">By Train</span>
            </div>
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationSection;
