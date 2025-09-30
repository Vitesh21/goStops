import Header from "@/components/Header";
import PropertyGallery from "@/components/PropertyGallery";
import PropertyHeader from "@/components/PropertyHeader";
import RoomCard from "@/components/RoomCard";
import AmenitiesSection from "@/components/AmenitiesSection";
import LocationSection from "@/components/LocationSection";
import BookingSummary from "@/components/BookingSummary";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <PropertyGallery />
        <PropertyHeader />
        
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Tabs defaultValue="rooms" className="w-full">
                <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
                  <TabsTrigger 
                    value="rooms" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                  >
                    Rooms
                  </TabsTrigger>
                  <TabsTrigger 
                    value="amenities"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                  >
                    Amenities
                  </TabsTrigger>
                  <TabsTrigger 
                    value="location"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                  >
                    Location
                  </TabsTrigger>
                  <TabsTrigger 
                    value="guidelines"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                  >
                    Guidelines
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="rooms" className="mt-6">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold mb-4">Room types & Pricing</h2>
                  </div>
                  <RoomCard />
                </TabsContent>
                
                <TabsContent value="amenities" className="mt-0">
                  <AmenitiesSection />
                </TabsContent>
                
                <TabsContent value="location" className="mt-0">
                  <LocationSection />
                </TabsContent>
                
                <TabsContent value="guidelines" className="mt-6">
                  <div className="bg-card rounded-xl border border-border p-6">
                    <h2 className="text-2xl font-bold mb-4">Property Guidelines</h2>
                    <div className="space-y-4 text-sm text-muted-foreground">
                      <p>• Check-in: 2:00 PM | Check-out: 11:00 AM</p>
                      <p>• Valid ID proof required at check-in</p>
                      <p>• No smoking inside the property</p>
                      <p>• Pets are not allowed</p>
                      <p>• Guests are responsible for their valuables</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            
            <div className="lg:col-span-1">
              <BookingSummary />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
