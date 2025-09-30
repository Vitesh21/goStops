import { Camera } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import hostelExterior from "@/assets/hostel-exterior.jpg";
import reception from "@/assets/reception.jpg";
import coworking from "@/assets/coworking.jpg";
import lounge from "@/assets/lounge.jpg";
import corridor from "@/assets/corridor.jpg";

const PropertyGallery = () => {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 relative">
        <div className="relative rounded-xl overflow-hidden h-[400px] md:h-[500px]">
          <img 
            src={hostelExterior} 
            alt="Hostel exterior" 
            className="w-full h-full object-cover"
          />
          <Badge className="absolute top-4 left-4 bg-badge-popular text-accent-foreground">
            Popular for long-stays
          </Badge>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="relative rounded-xl overflow-hidden h-[180px] md:h-[245px]">
            <img 
              src={reception} 
              alt="Reception area" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden h-[180px] md:h-[245px]">
            <img 
              src={coworking} 
              alt="Coworking space" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden h-[180px] md:h-[245px]">
            <img 
              src={lounge} 
              alt="Common lounge" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden h-[180px] md:h-[245px]">
            <img 
              src={corridor} 
              alt="Corridor" 
              className="w-full h-full object-cover"
            />
            <button className="absolute bottom-4 right-4 bg-card text-foreground px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-card/90 transition-colors">
              <Camera className="h-4 w-4" />
              Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyGallery;
