import { User, Droplet, Wind, Coffee, Car, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import dormRoom from "@/assets/dorm-room.jpg";

const RoomCard = () => {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        <div className="relative rounded-lg overflow-hidden h-[200px] md:h-auto">
          <img 
            src={dormRoom} 
            alt="Dormitory room" 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 right-2 bg-card/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium">
            1/8
          </div>
        </div>
        
        <div className="md:col-span-2 flex flex-col">
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">
              Bed in 4 Bed Mixed AC Dormitory Room with Ensuite Bathroom
            </h3>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <User className="h-4 w-4" />
              <span>x 1 Adult</span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Droplet className="h-4 w-4" />
                <span>Laundry (Subject to Availability)</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Wind className="h-4 w-4" />
                <span>Air Conditioned</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-xs">🚿</span>
                <span>Shared or Ensuite Bathroom (As per room category reserved)</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Coffee className="h-4 w-4" />
                <span>Free Breakfast (As per rate reserved)</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Car className="h-4 w-4" />
                <span>Vehicle on Hire (Extra Charges)</span>
              </div>
              <button className="flex items-center gap-2 text-primary hover:underline">
                <span className="font-medium">+15 more</span>
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <Checkbox id="breakfast" />
              <label htmlFor="breakfast" className="text-sm cursor-pointer">
                Include Breakfast
              </label>
            </div>
            
            <button className="text-sm text-primary hover:underline mb-4">
              Availability calendar ↓
            </button>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">₹517.86</span>
                <span className="text-sm text-muted-foreground line-through">₹959</span>
                <Badge className="bg-badge-discount/10 text-badge-discount border-badge-discount/20">
                  'GO10' Applied
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1">₹959/night</p>
            </div>
            
            <Button size="lg">Add Bed</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
