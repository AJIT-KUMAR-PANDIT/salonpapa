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

  return (
    <div className="flex flex-col min-h-[100dvh] bg-background relative pb-24 md:pb-8">
      {/* Hero Image Header */}
      <div className="h-64 md:h-80 lg:h-96 w-full relative bg-muted md:px-8 md:pt-6">
        <div className="w-full h-full relative overflow-hidden md:rounded-3xl shadow-md">
          <img 
            src={salon?.coverImage || '/attached_assets/generated_images/salon_1.jpg'} 
            alt="Salon Cover" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
          
          {/* Top Floating Nav */}
          <div className="absolute top-0 w-full p-4 md:p-6 flex justify-between items-center z-10">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30 shadow-xs">
                <ChevronLeft size={22} />
              </Button>
            </Link>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30 shadow-xs">
                <Share2 size={18} />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsFavorite(!isFavorite)}
                className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30 shadow-xs"
              >
                <Heart size={18} className={isFavorite ? "fill-destructive text-destructive" : ""} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Responsive Grid Layout */}
      <div className="bg-background rounded-t-3xl md:rounded-none -mt-6 md:mt-0 relative z-20 px-6 md:px-8 pt-6 flex-1 max-w-7xl mx-auto w-full">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-16 w-full rounded-xl" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Content Area (Col Span 2 on Desktop) */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h1 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold">{salon?.name || 'Luxe Beauty Studio'}</h1>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 font-semibold border-0 px-3 py-1 text-xs">
                    Open Now
                  </Badge>
                </div>
                
                <p className="text-muted-foreground text-sm md:text-base flex items-center gap-1.5 mb-3">
                  <MapPin size={16} className="shrink-0 text-primary" />
                  {salon?.address || '123 Market Street, San Francisco, CA'}
                </p>
                
                <div className="flex items-center gap-4 mb-6 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Star size={18} className="text-[#F5B301] fill-[#F5B301]" />
                    <span className="font-bold text-base">{salon?.rating || '4.8'}</span>
                    <span className="text-muted-foreground">({salon?.reviewCount || 124} reviews)</span>
                  </div>
                  <div className="w-1.5 h-1.5 bg-border rounded-full" />
                  <div className="font-medium text-foreground">
                    1.2 km away
                  </div>
                </div>

                <div className="flex gap-3 mb-6 max-w-md">
                  <Button variant="outline" className="rounded-xl flex-1 flex gap-2 h-11 border-border shadow-xs font-semibold">
                    <Globe size={18} className="text-primary" />
                    Website
                  </Button>
                  <Button variant="outline" className="rounded-xl flex-1 flex gap-2 h-11 border-border shadow-xs font-semibold">
                    <Phone size={18} className="text-primary" />
                    Call Salon
                  </Button>
                </div>
              </div>

              {/* Tabs Section */}
              <Tabs defaultValue="services" className="w-full">
                <TabsList className="w-full bg-muted/40 border-b border-border rounded-xl p-1 flex justify-between overflow-x-auto no-scrollbar">
                  {['Services', 'About', 'Gallery', 'Reviews'].map(tab => (
                    <TabsTrigger 
                      key={tab}
                      value={tab.toLowerCase()}
                      className="rounded-lg flex-1 py-2 text-xs md:text-sm font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-xs"
                    >
                      {tab}
                    </TabsTrigger>
                  ))}
                </TabsList>
                
                <TabsContent value="services" className="pt-6 outline-none">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-lg md:text-xl mb-4">Haircuts & Styling</h3>
                      <div className="space-y-3">
                        {(services || [
                          { id: '1', name: 'Premium Haircut & Blowdry', durationMinutes: 45, price: 45 },
                          { id: '2', name: 'Hair Coloring & Highlights', durationMinutes: 90, price: 120 },
                          { id: '3', name: 'Beard Trim & Facial Styling', durationMinutes: 30, price: 25 },
                          { id: '4', name: 'Keratin Hair Treatment', durationMinutes: 120, price: 150 }
                        ]).map((s: any, i) => (
                          <div key={i} className="p-4 md:p-5 border border-border rounded-2xl flex justify-between items-center bg-white shadow-xs hover:border-primary/30 transition-all">
                            <div>
                              <h4 className="font-semibold text-base md:text-lg">{s.name}</h4>
                              <p className="text-muted-foreground text-xs md:text-sm mt-1 flex items-center gap-1">
                                <Clock size={12} /> {s.durationMinutes} mins
                              </p>
                              <p className="font-bold text-primary text-base md:text-lg mt-2">${s.price}</p>
                            </div>
                            <Link href={`/salon/${id || 'mock'}/book`}>
                              <Button variant="outline" size="sm" className="rounded-xl px-4 py-2 font-semibold border-primary/30 text-primary hover:bg-primary hover:text-white transition-all">
                                Select & Book
                              </Button>
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="about" className="pt-6 space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">Description</h3>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      {salon?.description || 'Experience luxury and relaxation at Luxe Beauty Studio. Our expert stylists use premium products to ensure you look and feel your absolute best. We specialize in modern cuts, color corrections, and restorative treatments.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-3">Opening Hours</h3>
                    <div className="space-y-2 text-sm md:text-base bg-muted/30 p-4 rounded-2xl border border-border">
                      <div className="flex justify-between items-center"><span className="text-muted-foreground">Monday - Friday</span><span className="font-medium">9:00 AM - 8:00 PM</span></div>
                      <div className="flex justify-between items-center"><span className="text-muted-foreground">Saturday</span><span className="font-medium">10:00 AM - 6:00 PM</span></div>
                      <div className="flex justify-between items-center"><span className="text-muted-foreground">Sunday</span><span className="font-medium text-destructive">Closed</span></div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Desktop Sticky Booking Box (Hidden on Mobile) */}
            <div className="hidden lg:block">
              <div className="sticky top-24 bg-white border border-border rounded-3xl p-6 shadow-xl space-y-6">
                <div>
                  <h3 className="font-display font-bold text-xl mb-1">Book an Appointment</h3>
                  <p className="text-sm text-muted-foreground">Instant confirmation with top stylists.</p>
                </div>

                <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Rating & Quality</span>
                    <span className="font-semibold text-primary">★ {salon?.rating || '4.8'} Excellent</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Cancellation</span>
                    <span className="font-semibold text-emerald-600">Free up to 2h before</span>
                  </div>
                </div>

                <Link href={`/salon/${id || 'mock'}/book`}>
                  <Button className="w-full h-14 rounded-2xl text-base font-bold shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-[#9B63FF]">
                    Book Appointment Now
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* Mobile Sticky Book CTA (< lg) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 w-full p-4 bg-white/95 backdrop-blur-md border-t border-border z-50">
        <Link href={`/salon/${id || 'mock'}/book`}>
          <Button className="w-full h-13 rounded-2xl text-base font-bold shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-[#9B63FF]">
            Book Appointment
          </Button>
        </Link>
      </div>
    </div>
  );
}
