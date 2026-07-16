import React, { useState } from 'react';
import { useRoute, Link } from 'wouter';
import { 
  ChevronLeft, 
  Share2, 
  Heart, 
  Star, 
  MapPin, 
  Clock,
  Phone,
  Globe,
  Info,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { useGetSalon, useListSalonServices } from '@workspace/api-client-react';

export default function SalonDetail() {
  const [, params] = useRoute('/salon/:id');
  const id = params?.id || '';
  
  const { data: salon, isLoading } = useGetSalon(id);
  const { data: services } = useListSalonServices(id);
  
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock data for fallback
  const isMock = !salon;

  return (
    <div className="flex flex-col min-h-[100dvh] bg-background relative pb-24">
      {/* Hero Image */}
      <div className="h-72 w-full relative bg-muted">
        <img 
          src={salon?.coverImage || '/attached_assets/generated_images/salon_1.jpg'} 
          alt="Salon Cover" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        
        {/* Top Nav */}
        <div className="absolute top-0 w-full p-4 flex justify-between items-center z-10 pt-safe">
          <Link href="/">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30">
              <ChevronLeft size={22} />
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30">
              <Share2 size={18} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsFavorite(!isFavorite)}
              className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30"
            >
              <Heart size={18} className={isFavorite ? "fill-destructive text-destructive" : ""} />
            </Button>
          </div>
        </div>
      </div>

      {/* Content Card */}
      <div className="bg-background rounded-t-3xl -mt-6 relative z-20 px-6 pt-6 flex-1 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-16 w-full rounded-xl" />
          </div>
        ) : (
          <>
            <div className="flex justify-between items-start mb-2">
              <h1 className="text-2xl font-display font-bold">{salon?.name || 'Luxe Beauty Studio'}</h1>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-semibold border-0">
                Open
              </Badge>
            </div>
            
            <p className="text-muted-foreground text-sm flex items-center gap-1.5 mb-4">
              <MapPin size={14} className="shrink-0" />
              {salon?.address || '123 Market Street, San Francisco, CA'}
            </p>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1.5">
                <Star size={18} className="text-[#F5B301] fill-[#F5B301]" />
                <span className="font-bold">{salon?.rating || '4.8'}</span>
                <span className="text-muted-foreground text-sm">({salon?.reviewCount || 124} reviews)</span>
              </div>
              <div className="w-1 h-1 bg-border rounded-full" />
              <div className="text-sm font-medium">
                1.2 km away
              </div>
            </div>

            <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-1">
              <Button variant="outline" className="rounded-xl flex-1 flex gap-2 h-12 border-border shadow-sm">
                <Globe size={18} className="text-primary" />
                Website
              </Button>
              <Button variant="outline" className="rounded-xl flex-1 flex gap-2 h-12 border-border shadow-sm">
                <Phone size={18} className="text-primary" />
                Call
              </Button>
            </div>

            <Tabs defaultValue="services" className="w-full">
              <TabsList className="w-full bg-transparent border-b border-border rounded-none h-auto p-0 flex justify-between overflow-x-auto no-scrollbar">
                {['About', 'Services', 'Gallery', 'Reviews'].map(tab => (
                  <TabsTrigger 
                    key={tab}
                    value={tab.toLowerCase()}
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-2 pb-3 pt-2 text-sm font-semibold data-[state=active]:text-primary"
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              <TabsContent value="services" className="pt-6 outline-none">
                <div className="space-y-6">
                  {/* Category Group Mock */}
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Haircuts & Styling</h3>
                    <div className="space-y-3">
                      {(services || [1, 2, 3]).map((s: any, i) => (
                        <div key={i} className="p-4 border border-border rounded-2xl flex justify-between items-center bg-white shadow-sm">
                          <div>
                            <h4 className="font-semibold text-base">{s.name || `Premium Haircut ${i+1}`}</h4>
                            <p className="text-muted-foreground text-sm mt-1">{s.durationMinutes || '45'} mins</p>
                            <p className="font-bold text-primary mt-2">${s.price || 45}</p>
                          </div>
                          <Button variant="outline" size="sm" className="rounded-full font-semibold border-primary/20 text-primary hover:bg-primary/5">
                            Add
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="about" className="pt-6">
                <h3 className="font-semibold text-lg mb-2">Description</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {salon?.description || 'Experience luxury and relaxation at Luxe Beauty Studio. Our expert stylists use premium products to ensure you look and feel your absolute best. We specialize in modern cuts, color corrections, and restorative treatments.'}
                </p>

                <h3 className="font-semibold text-lg mb-3">Opening Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center"><span className="text-muted-foreground">Monday - Friday</span><span className="font-medium">9:00 AM - 8:00 PM</span></div>
                  <div className="flex justify-between items-center"><span className="text-muted-foreground">Saturday</span><span className="font-medium">10:00 AM - 6:00 PM</span></div>
                  <div className="flex justify-between items-center"><span className="text-muted-foreground">Sunday</span><span className="font-medium text-destructive">Closed</span></div>
                </div>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>

      {/* Sticky Book CTA */}
      <div className="fixed bottom-0 w-full max-w-[430px] p-4 bg-white border-t border-border z-50 pb-safe">
        <Link href={`/salon/${id || 'mock'}/book`}>
          <Button className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-[#9B63FF]">
            Book Appointment
          </Button>
        </Link>
      </div>
    </div>
  );
}
