import React from 'react';
import { Link } from 'wouter';
import { Heart, Star, MapPin, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useListFavorites } from '@workspace/api-client-react';

export default function Favorites() {
  const { data: favorites = [], isLoading } = useListFavorites();

  const mockFavorites = [
    {
      id: '1',
      name: 'Luxe Beauty Studio',
      rating: 4.8,
      reviewCount: 124,
      distance: 1.2,
      address: '123 Market St, SF',
      coverImage: '/attached_assets/generated_images/salon_1.jpg',
      categories: ['Hair', 'Makeup']
    },
    {
      id: '2',
      name: 'Zen Spa & Wellness',
      rating: 4.9,
      reviewCount: 89,
      distance: 3.5,
      address: '456 Ocean Ave, SF',
      coverImage: '/attached_assets/generated_images/salon_3.jpg',
      categories: ['Spa', 'Massage']
    }
  ];

  return (
    <div className="flex flex-col min-h-full">
      {/* Page Header */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 pt-24 md:pt-10 pb-6 border-b border-border">
        <h1 className="font-display font-bold text-xl md:text-3xl mb-4">Saved & Favorite Salons</h1>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {['All', 'Nearby', 'Recently Viewed'].map((filter) => (
            <span
              key={filter}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-full cursor-pointer shrink-0 transition-all ${
                filter === 'All'
                  ? 'bg-primary text-white shadow-sm shadow-primary/20'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {filter}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {(isLoading ? Array(6).fill(0) : (favorites || mockFavorites)).map((salon: any, i: number) => {
            const isMock = !favorites;
            const data = isMock ? mockFavorites[i % mockFavorites.length] : salon;

            return (
              <Link key={isMock ? `skeleton-${i}` : data.id} href={`/salon/${data.id || 'mock-' + i}`}>
                <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all group">
                  <div className="relative w-full h-44 rounded-t-2xl overflow-hidden mb-3">
                    <img
                      src={data.coverImage || `/attached_assets/generated_images/salon_${(i%6)+1}.jpg`}
                      alt={data.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs">
                      <Star size={12} className="text-[#F5B301] fill-[#F5B301]" />
                      {data.rating || 4.8}
                    </div>
                  </div>
                  <div className="p-3.5 space-y-2">
                    <h4 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">{data.name || `Premium Salon ${i+1}`}</h4>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin size={14} className="shrink-0 text-primary/70" />
                      <span className="truncate">{data.address || '123 Market St, SF'} • {data.distance || 1.2}km</span>
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-border/60">
                      <div className="flex gap-1">
                        {(data.categories || ['Hair', 'Makeup']).slice(0, 2).map((cat: string) => (
                          <span key={cat} className="text-xs bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-medium">
                            {cat}
                          </span>
                        ))}
                      </div>
                      <button className="text-muted-foreground hover:text-destructive transition-colors">
                        <Heart size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
