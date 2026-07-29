import React from 'react';
import { Link } from 'wouter';
import { 
  MapPin, 
  Search, 
  Sparkles,
  ChevronRight,
  Star,
  Scissors,
  Sparkle
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  useListCategories, 
  useListNearbySalons, 
  useListTrendingSalons, 
  useListFeaturedSalons 
} from '@workspace/api-client-react';

// Custom icons per category
const CategoryIcons: Record<string, React.ReactNode> = {
  'Hair': <Scissors size={20} />,
  'Nails': <Sparkle size={20} />,
  'Skin': <Sparkles size={20} />,
};

export default function Home() {
  // Use hooks (will be mocked or loading depending on backend)
  const { data: categories, isLoading: isLoadingCategories } = useListCategories();
  const { data: featuredSalons, isLoading: isLoadingFeatured } = useListFeaturedSalons();
  const { data: nearbySalons, isLoading: isLoadingNearby } = useListNearbySalons({ lat: 0, lng: 0, radius: 10 });
  
  return (
    <div className="flex flex-col min-h-full pb-8">
      {/* Header / Hero Area */}
      <div className="bg-gradient-to-b from-primary/10 via-primary/5 to-transparent px-4 sm:px-6 lg:px-8 pt-6 md:pt-10 pb-8 md:pb-12 rounded-b-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/30 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>
        
        <div className="relative z-10 flex justify-between items-center mb-6 md:hidden">
          <div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 font-medium">
              <MapPin size={12} className="text-primary" />
              Current Location
            </p>
            <h1 className="text-base font-display font-semibold flex items-center gap-1 mt-0.5">
              San Francisco, CA <ChevronRight size={14} />
            </h1>
          </div>
        </div>

        <div className="relative z-10 max-w-3xl">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-display font-bold mb-3 md:mb-5 leading-tight">
            Find and book the <br className="hidden md:inline"/>
            best <span className="gradient-text">beauty services</span>
          </h2>
          <p className="hidden md:block text-muted-foreground text-base mb-6">
            Book appointments with top-rated salons, stylists, and spas in your area instantly.
          </p>
          <div className="relative shadow-lg shadow-primary/10 rounded-2xl bg-white flex items-center p-1.5 pl-4 max-w-2xl border border-border">
            <Search size={20} className="text-muted-foreground shrink-0" />
            <Input 
              type="text" 
              placeholder="Search salons, services, stylists..." 
              className="border-0 shadow-none focus-visible:ring-0 text-sm md:text-base py-5 md:py-6"
            />
            <Link href="/search" className="shrink-0">
              <Button className="rounded-xl px-5 md:px-8 h-10 md:h-12 shadow-sm font-semibold text-sm md:text-base">
                Search
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 sm:px-6 lg:px-8 mt-6 md:mt-10">
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-display font-semibold text-lg md:text-xl">Categories</h3>
        </div>
        
        {/* Mobile categories (Horizontal Scroll) */}
        <div className="flex md:hidden gap-4 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6">
          {isLoadingCategories ? (
            Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                <Skeleton className="w-16 h-16 rounded-2xl" />
                <Skeleton className="w-12 h-3" />
              </div>
            ))
          ) : (
            (categories || [
              { id: '1', name: 'Hair' },
              { id: '2', name: 'Nails' },
              { id: '3', name: 'Skin' },
              { id: '4', name: 'Makeup' },
              { id: '5', name: 'Spa' },
              { id: '6', name: 'Beard' }
            ]).map((cat) => (
              <Link key={cat.id || cat.name} href={`/search?category=${cat.name}`} className="flex flex-col items-center gap-2 shrink-0 group">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {CategoryIcons[cat.name] || <Sparkles size={24} />}
                </div>
                <span className="text-xs font-medium text-foreground">{cat.name}</span>
              </Link>
            ))
          )}
        </div>

        {/* Desktop categories (Grid) */}
        <div className="hidden md:grid grid-cols-6 lg:grid-cols-8 gap-4">
          {(categories || [
            { id: '1', name: 'Hair' },
            { id: '2', name: 'Nails' },
            { id: '3', name: 'Skin' },
            { id: '4', name: 'Makeup' },
            { id: '5', name: 'Spa' },
            { id: '6', name: 'Beard' },
            { id: '7', name: 'Massage' },
            { id: '8', name: 'Waxing' }
          ]).map((cat) => (
            <Link key={cat.id || cat.name} href={`/search?category=${cat.name}`} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-border shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-300 group text-center">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                {CategoryIcons[cat.name] || <Sparkles size={24} />}
              </div>
              <span className="text-sm font-semibold text-foreground mt-1">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Banner */}
      <div className="px-4 sm:px-6 lg:px-8 mt-8 md:mt-12">
        <div className="w-full bg-gradient-to-r from-primary via-[#9B63FF] to-[#B784FF] rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg shadow-primary/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
          <div className="relative z-10 max-w-lg">
            <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">
              Special Offer
            </span>
            <h3 className="font-display font-bold text-2xl md:text-3xl mb-2">Get 20% Off Your First Booking</h3>
            <p className="text-sm md:text-base text-white/90 mb-4 md:mb-0">Use code SALONPAPA20 at checkout for instant discount.</p>
          </div>
          <div className="relative z-10 shrink-0">
            <Link href="/search">
              <Button variant="secondary" size="lg" className="rounded-xl font-bold bg-white text-primary hover:bg-gray-50 shadow-md">
                Explore & Claim
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Nearby Salons */}
      <div className="px-4 sm:px-6 lg:px-8 mt-8 md:mt-12">
        <div className="flex justify-between items-center mb-4 md:mb-6">
          <div>
            <h3 className="font-display font-semibold text-lg md:text-2xl">Nearby & Top Rated Salons</h3>
            <p className="hidden md:block text-sm text-muted-foreground mt-0.5">Top beauty spots near San Francisco</p>
          </div>
          <Link href="/search" className="text-sm md:text-base text-primary font-semibold hover:underline flex items-center gap-1">
            See all <ChevronRight size={16} />
          </Link>
        </div>
        
        {/* Mobile Nearby Salons (Horizontal Scroll) */}
        <div className="flex md:hidden gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
          {isLoadingNearby ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="w-[260px] shrink-0 border border-border bg-white rounded-2xl overflow-hidden p-3">
                <Skeleton className="w-full h-36 rounded-xl" />
                <Skeleton className="w-3/4 h-5 mt-3" />
                <Skeleton className="w-1/2 h-4 mt-2" />
              </div>
            ))
          ) : (
            (nearbySalons || [
              { id: 'mock-1', name: 'Luxe Beauty Studio', address: '123 Market St', distance: 1.2, rating: 4.8, categories: ['Hair', 'Makeup'] },
              { id: 'mock-2', name: 'Urban Glow Spa', address: '456 Mission St', distance: 2.1, rating: 4.9, categories: ['Skin', 'Spa'] },
              { id: 'mock-3', name: 'Elegance Salon', address: '789 Geary Blvd', distance: 3.4, rating: 4.7, categories: ['Nails', 'Hair'] }
            ]).map((salon: any, i: number) => (
              <Link key={salon.id || i} href={`/salon/${salon.id}`} className="w-[260px] shrink-0 border border-border bg-white rounded-2xl overflow-hidden p-3 shadow-xs hover:shadow-md transition-all">
                <div className="relative w-full h-36 rounded-xl overflow-hidden mb-3">
                  <img src={salon.coverImage || `/attached_assets/generated_images/salon_${(i%3)+1}.jpg`} alt={salon.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                    <Star size={12} className="text-[#F5B301] fill-[#F5B301]" />
                    {salon.rating || 4.8}
                  </div>
                </div>
                <h4 className="font-semibold text-base mb-1 truncate">{salon.name}</h4>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
                  <MapPin size={12} className="shrink-0" />
                  <span className="truncate">{salon.address} • {salon.distance || 1.5}km</span>
                </p>
                <div className="flex gap-1">
                  {(salon.categories || ['Hair', 'Nails']).slice(0, 2).map((cat: string) => (
                    <span key={cat} className="text-[10px] bg-muted px-2 py-0.5 rounded-full text-muted-foreground font-medium">
                      {cat}
                    </span>
                  ))}
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Desktop Nearby Salons (Grid) */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {(nearbySalons || [
            { id: 'mock-1', name: 'Luxe Beauty Studio', address: '123 Market St', distance: 1.2, rating: 4.8, categories: ['Hair', 'Makeup'] },
            { id: 'mock-2', name: 'Urban Glow Spa', address: '456 Mission St', distance: 2.1, rating: 4.9, categories: ['Skin', 'Spa'] },
            { id: 'mock-3', name: 'Elegance Salon', address: '789 Geary Blvd', distance: 3.4, rating: 4.7, categories: ['Nails', 'Hair'] },
            { id: 'mock-4', name: 'Velvet Cut Barbershop', address: '101 Post St', distance: 0.8, rating: 4.9, categories: ['Beard', 'Hair'] }
          ]).map((salon: any, i: number) => (
            <Link key={salon.id || i} href={`/salon/${salon.id}`} className="border border-border bg-white rounded-2xl overflow-hidden p-3.5 shadow-xs hover:shadow-lg transition-all group">
              <div className="relative w-full h-44 rounded-xl overflow-hidden mb-3">
                <img src={salon.coverImage || `/attached_assets/generated_images/salon_${(i%4)+1}.jpg`} alt={salon.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs">
                  <Star size={12} className="text-[#F5B301] fill-[#F5B301]" />
                  {salon.rating || 4.8}
                </div>
              </div>
              <h4 className="font-semibold text-lg mb-1 truncate group-hover:text-primary transition-colors">{salon.name}</h4>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                <MapPin size={14} className="shrink-0 text-primary/70" />
                <span className="truncate">{salon.address} • {salon.distance || 1.2}km</span>
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-border/60">
                <div className="flex gap-1.5">
                  {(salon.categories || ['Hair', 'Makeup']).slice(0, 2).map((cat: string) => (
                    <span key={cat} className="text-xs bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-medium">
                      {cat}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-semibold text-muted-foreground">Book Now →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
