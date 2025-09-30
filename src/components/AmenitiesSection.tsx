import { 
  Headphones, Wind, Users, Flame, 
  Home, Gamepad2, Camera, Shirt 
} from "lucide-react";
import { Button } from "@/components/ui/button";

const amenities = [
  { icon: Headphones, label: "24/7 Front Desk" },
  { icon: Wind, label: "AC" },
  { icon: Users, label: "Common Area" },
  { icon: Flame, label: "Geyser" },
  { icon: Home, label: "Home Theatre" },
  { icon: Gamepad2, label: "Indoor Games" },
  { icon: Camera, label: "Laundry" },
];

const AmenitiesSection = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Amenities you'll get</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
        {amenities.map((amenity, index) => (
          <div key={index} className="flex items-center gap-3">
            <amenity.icon className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm">{amenity.label}</span>
          </div>
        ))}
      </div>
      
      <Button variant="outline" size="sm">
        View all amenities
      </Button>
    </div>
  );
};

export default AmenitiesSection;
