import { Calendar, Users, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const BookingSummary = () => {
  return (
    <div className="sticky top-24 bg-card border border-border rounded-xl p-6 shadow-lg">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4" />
            <span>29 Oct - 30 Oct (1 night)</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4" />
            <span>0 guests</span>
          </div>
        </div>
        
        <div className="flex items-end justify-between mb-2">
          <span className="text-sm text-muted-foreground">Starting from</span>
          <span className="text-3xl font-bold text-primary">₹517.86</span>
        </div>
        
        <Button size="lg" className="w-full">
          Select Room
        </Button>
      </div>
      
      <div className="border-t border-border pt-6">
        <h3 className="font-semibold mb-4">Summary</h3>
        
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <div className="absolute inset-0 border-4 border-dashed border-primary/20 rounded-lg"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-primary/10 p-4 rounded-full">
                  <Calendar className="h-8 w-8 text-primary" />
                  <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1">
                    <Plus className="h-3 w-3 text-primary-foreground" />
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Select a bed to get your stay summary here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
