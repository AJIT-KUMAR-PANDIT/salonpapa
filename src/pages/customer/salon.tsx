import React, { useState } from 'react';
import { useRoute, Link } from 'wouter';
import {
  Share2,
  Heart,
  Star,
  MapPin,
  Clock,
  Phone,
  Globe,
  ChevronLeft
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
    <Tabs defaultValue="services" className="flex flex-col min-h-full bg-background">
      {/* ── Page Header + Tab Selector ── */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 pt-24 md:pt-10 pb-4 border-b border-border shrink-0">
        <div className="flex items-center gap-3 mb-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 rounded-full bg-muted/50">
              <ChevronLeft size={20} />
            </Button>
          </Link>
          <h1 className="font-display font-bold text-xl md:text-3xl truncate">{salon?.name || 'Luxe Beauty Studio'}</h1>
        </div>

        {/* Salon Info */}
        <div className="flex flex-wrap items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5">
            <Star size={18} className="text-[#F5B301] fill-[#F5B301]" />
            <span className="font-bold text-base">{salon?.rating || '4.8'}</span>
            <span className="text-muted-foreground text-sm">({salon?.reviewCount || 124} reviews)</span>
          </div>
          <div className="w-1.5 h-1.5 bg-border rounded-full" />
          <span className="text-muted-foreground text-sm flex items-center gap-1">
            <MapPin size={14} className="shrink-0" />
            {salon?.address || '123 Market Street, San Francisco, CA'}
          </span>
        </div>

        {/* Tab pills (TabsList must be inside Tabs) */}
        <TabsList className="grid w-full grid-cols-4 h-11 bg-muted/50 rounded-xl p-1">
          {['Services', 'About', 'Gallery', 'Reviews'].map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab.toLowerCase()}
              className="rounded-lg font-medium text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:shadow-xs"
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {/* Hero Banner */}
      <div className="h-48 md:h-72 w-full relative overflow-hidden shrink-0">
        <img
          src={salon?.coverImage || '/attached_assets/generated_images/salon_1.jpg'}
          alt="Salon Cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        {/* Floating buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30 shadow-xs">
            <Share2 size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30 shadow-xs"
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart size={18} className={isFavorite ? "fill-destructive text-destructive" : ""} />
          </Button>
        </div>
      </div>

      {/* ── All content panels inside Tabs provider ── */}
      <TabsContent value="services" className="flex-1 px-4 sm:px-6 lg:px-8 py-6 md:py-8 max-w-screen-xl mx-auto w-full">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-16 w-full rounded-xl" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Content */}
            <div className="lg:col-span-2 space-y-6">
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 font-semibold border-0 px-3 py-1 text-xs inline-block">
                Open Now
              </Badge>

              {/* Actions */}
              <div className="flex gap-3 mb-6">
                <Button variant="outline" className="rounded-xl flex-1 flex gap-2 h-11 border-border shadow-xs font-semibold">
                  <Globe size={18} className="text-primary" />
                  Website
                </Button>
                <Button variant="outline" className="rounded-xl flex-1 flex gap-2 h-11 border-border shadow-xs font-semibold">
                  <Phone size={18} className="text-primary" />
                  Call Salon
                </Button>
              </div>

              {/* Services */}
              <h3 className="font-semibold text-lg md:text-xl mb-4">Haircuts & Styling</h3>
              <div className="space-y-3">
                {(services || [
                  { id: '1', name: 'Premium Haircut & Blowdry', durationMinutes: 45, price: 45 },
                  { id: '2', name: 'Hair Coloring & Highlights', durationMinutes: 90, price: 120 },
                  { id: '3', name: 'Beard Trim & Facial Styling', durationMinutes: 30, price: 25 },
                  { id: '4', name: 'Keratin Hair Treatment', durationMinutes: 120, price: 150 }
                ]).map((s: any, i: number) => (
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
                        Book
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Sidebar (Desktop) */}
            <div className="hidden lg:block">
              <div className="sticky top-24 bg-white border border-border rounded-3xl p-6 shadow-xl space-y-6">
                <div>
                  <h3 className="font-display font-bold text-xl mb-1">Book an Appointment</h3>
                  <p className="text-sm text-muted-foreground">Instant confirmation with top stylists.</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Rating & Quality</span>
                    <span className="font-semibold text-primary flex items-center gap-1">
                      <Star size={14} className="text-[#F5B301] fill-[#F5B301]" /> {salon?.rating || '4.8'} Excellent
                    </span>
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
      </TabsContent>

      <TabsContent value="about" className="flex-1 px-4 sm:px-6 lg:px-8 py-6 md:py-8 max-w-screen-xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 font-semibold border-0 px-3 py-1 text-xs inline-block">
              Open Now
            </Badge>

            <div className="flex gap-3 mb-6">
              <Button variant="outline" className="rounded-xl flex-1 flex gap-2 h-11 border-border shadow-xs font-semibold">
                <Globe size={18} className="text-primary" />
                Website
              </Button>
              <Button variant="outline" className="rounded-xl flex-1 flex gap-2 h-11 border-border shadow-xs font-semibold">
                <Phone size={18} className="text-primary" />
                Call Salon
              </Button>
            </div>

            <h3 className="font-semibold text-lg md:text-xl mb-2">Description</h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              {salon?.description || 'Experience luxury and relaxation at Luxe Beauty Studio. Our expert stylists use premium products to ensure you look and feel your absolute best.'}
            </p>

            <h3 className="font-semibold text-lg md:text-xl mb-3 mt-6">Opening Hours</h3>
            <div className="space-y-2 text-sm md:text-base bg-muted/30 p-4 rounded-2xl border border-border">
              <div className="flex justify-between items-center"><span className="text-muted-foreground">Monday - Friday</span><span className="font-medium">9:00 AM - 8:00 PM</span></div>
              <div className="flex justify-between items-center"><span className="text-muted-foreground">Saturday</span><span className="font-medium">10:00 AM - 6:00 PM</span></div>
              <div className="flex justify-between items-center"><span className="text-muted-foreground">Sunday</span><span className="font-medium text-destructive">Closed</span></div>
            </div>
          </div>

          {/* Desktop sidebar always visible */}
          <div className="hidden lg:block">
            <div className="sticky top-24 bg-white border border-border rounded-3xl p-6 shadow-xl space-y-6">
              <div>
                <h3 className="font-display font-bold text-xl mb-1">Book an Appointment</h3>
                <p className="text-sm text-muted-foreground">Instant confirmation with top stylists.</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Rating & Quality</span>
                  <span className="font-semibold text-primary flex items-center gap-1">
                    <Star size={14} className="text-[#F5B301] fill-[#F5B301]" /> {salon?.rating || '4.8'} Excellent
                  </span>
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
      </TabsContent>

      <TabsContent value="gallery" className="flex-1 px-4 sm:px-6 lg:px-8 py-6 md:py-8 max-w-screen-xl mx-auto w-full">
        <h3 className="font-semibold text-lg md:text-xl mb-4">Gallery</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="aspect-square rounded-2xl bg-muted overflow-hidden">
              <img src={`/attached_assets/generated_images/salon_${(i%4)+1}.jpg`} alt="Gallery" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="reviews" className="flex-1 px-4 sm:px-6 lg:px-8 py-6 md:py-8 max-w-screen-xl mx-auto w-full">
        <h3 className="font-semibold text-lg md:text-xl mb-4">Reviews</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-border rounded-2xl p-4 shadow-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-muted" />
                <div>
                  <p className="font-semibold text-sm">Customer {i}</p>
                  <div className="flex items-center gap-1">
                    {Array(5).fill(0).map((_, j) => (
                      <Star key={j} size={12} className={`${j < 4 ? 'text-[#F5B301] fill-[#F5B301]' : 'text-muted'}`} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Great experience! Would definitely recommend.</p>
            </div>
          ))}
        </div>
      </TabsContent>

      {/* Mobile Bottom CTA */}
      <div className="sticky bottom-0 bg-white/95 backdrop-blur-md border-t border-border px-4 py-3 md:hidden">
        <Link href={`/salon/${id || 'mock'}/book`} className="max-w-screen-xl mx-auto w-full">
          <Button className="w-full h-14 rounded-2xl text-base font-bold shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-[#9B63FF]">
            Book Appointment Now
          </Button>
        </Link>
      </div>
    </Tabs>
  );
}
