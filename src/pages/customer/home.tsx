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
    <div className="flex flex-col min-h-full pb-6">
      {/* Header Area */}
      <div className="bg-primary/5 px-6 pt-12 pb-6 rounded-b-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/30 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"></div>
        
        <div className="relative z-10 flex justify-between items-center mb-6">
          <div>
            <p className="text-sm text-muted-foreground flex items-center gap-1 font-medium">
              <MapPin size={14} className="text-primary" />
              Current Location
            </p>
            <h1 className="text-xl font-display font-semibold flex items-center gap-1 mt-1">
              San Francisco, CA <ChevronRight size={16} />
            </h1>
          </div>
          <Link href="/profile">
            <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-border overflow-hidden">
              <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=7B3FE4" alt="User" className="w-full h-full object-cover" />
            </div>
          </Link>
        </div>

        <div className="relative z-10">
          <h2 className="text-2xl font-display font-bold mb-4 leading-tight">
            Find and book the<br/>best <span className="gradient-text">beauty services</span>
          </h2>
          <div className="relative shadow-lg shadow-primary/10 rounded-2xl bg-white flex items-center p-1.5 pl-4">
            <Search size={20} className="text-muted-foreground" />
            <Input 
              type="text" 
              placeholder="Search salons, services..." 
              className="border-0 shadow-none focus-visible:ring-0 text-base py-6"
            />
            <Link href="/search" className="shrink-0">
              <Button className="rounded-xl px-6 h-12 shadow-sm font-semibold">
                Search
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mt-8">
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-display font-semibold text-lg">Categories</h3>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6">
          {isLoadingCategories ? (
            Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                <Skeleton className="w-16 h-16 rounded-2xl" />
                <Skeleton className="w-12 h-3" />
              </div>
            ))
          ) : (
            categories?.map((cat) => (
              <Link key={cat.id} href={`/search?category=${cat.name}`} className="flex flex-col items-center gap-2 shrink-0 group">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {CategoryIcons[cat.name] || <Sparkles size={24} />}
                </div>
                <span className="text-xs font-medium text-foreground">{cat.name}</span>
              </Link>
            )) || (
              // Fallback
              ['Hair', 'Nails', 'Skin', 'Makeup', 'Spa', 'Beard'].map((cat, i) => (
                <Link key={i} href={`/search?category=${cat}`} className="flex flex-col items-center gap-2 shrink-0 group">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {CategoryIcons[cat] || <Sparkles size={24} />}
                  </div>
                  <span className="text-xs font-medium text-foreground">{cat}</span>
                </Link>
              ))
            )
          )}
        </div>
      </div>

      {/* Featured Banner */}
      <div className="px-6 mt-8">
        <div className="w-full bg-gradient-to-r from-primary to-[#B784FF] rounded-3xl p-6 text-white relative overflow-hidden shadow-lg shadow-primary/20">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="relative z-10 w-2/3">
            <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium mb-3 inline-block">
              Special Offer
            </span>
            <h3 className="font-display font-bold text-xl mb-1">Get 20% Off</h3>
            <p className="text-sm text-white/80 mb-4">On your first booking</p>
            <Button variant="secondary" size="sm" className="rounded-xl font-semibold bg-white text-primary hover:bg-gray-50">
              Claim Now
            </Button>
          </div>
        </div>
      </div>

      {/* Nearby Salons */}
      <div className="px-6 mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-display font-semibold text-lg">Nearby Salons</h3>
          <Link href="/search" className="text-sm text-primary font-medium">See all</Link>
        </div>
        
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
          {isLoadingNearby ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="w-[260px] shrink-0 border border-border bg-white rounded-2xl overflow-hidden p-3">
                <Skeleton className="w-full h-36 rounded-xl" />
                <Skeleton className="w-3/4 h-5 mt-3" />
                <Skeleton className="w-1/2 h-4 mt-2" />
              </div>
            ))
          ) : (
            nearbySalons?.map((salon) => (
              <Link key={salon.id} href={`/salon/${salon.id}`} className="w-[260px] shrink-0 border border-border bg-white rounded-2xl overflow-hidden p-3 shadow-sm hover:shadow-md transition-shadow">
                <div className="relative w-full h-36 rounded-xl overflow-hidden mb-3">
                  <img src={salon.coverImage} alt={salon.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                    <Star size={12} className="text-[#F5B301] fill-[#F5B301]" />
                    {salon.rating}
                  </div>
                </div>
                <h4 className="font-semibold text-base mb-1 truncate">{salon.name}</h4>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
                  <MapPin size={12} />
                  {salon.address} • {salon.distance}km
                </p>
                <div className="flex gap-1">
                  {salon.categories.slice(0, 2).map(cat => (
                    <span key={cat} className="text-[10px] bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
                      {cat}
                    </span>
                  ))}
                </div>
              </Link>
            )) || (
              // Mock fallback
              [1, 2, 3].map((i) => (
                <Link key={i} href={`/salon/mock-${i}`} className="w-[260px] shrink-0 border border-border bg-white rounded-2xl overflow-hidden p-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative w-full h-36 rounded-xl overflow-hidden mb-3">
                    <img src={`/attached_assets/generated_images/salon_${i}.jpg`} alt="Salon" className="w-full h-full object-cover bg-muted" />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                      <Star size={12} className="text-[#F5B301] fill-[#F5B301]" />
                      4.8
                    </div>
                  </div>
                  <h4 className="font-semibold text-base mb-1 truncate">Luxe Beauty Studio</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
                    <MapPin size={12} />
                    123 Market St • 1.2km
                  </p>
                  <div className="flex gap-1">
                    <span className="text-[10px] bg-muted px-2 py-0.5 rounded-full text-muted-foreground">Hair</span>
                    <span className="text-[10px] bg-muted px-2 py-0.5 rounded-full text-muted-foreground">Makeup</span>
                  </div>
                </Link>
              ))
            )
          )}
        </div>
      </div>
    </div>
  );
}
