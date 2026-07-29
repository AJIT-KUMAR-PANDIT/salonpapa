import React from 'react';
import { Link } from 'wouter';
import { Heart, Star, MapPin, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useListFavorites } from '@workspace/api-client-react';

export default function Favorites() {
  const favorites = [
    {
      id: '1',
      name: 'Luxe Beauty Studio',
      rating: 4.8,
      reviewCount: 124,
      distance: 1.2,
      address: '123 Market St',
      coverImage: '/attached_assets/generated_images/salon_1.jpg',
      categories: ['Hair', 'Makeup']
    },
    {
      id: '2',
      name: 'Zen Spa & Wellness',
      rating: 4.9,
      reviewCount: 89,
      distance: 3.5,
      address: '456 Ocean Ave',
      coverImage: '/attached_assets/generated_images/salon_3.jpg',
      categories: ['Spa', 'Massage']
    }
  ];

  return (
    <div className="flex flex-col min-h-full bg-background">
      <div className="bg-white px-4 md:px-8 pt-6 md:pt-8 pb-4 sticky top-0 md:relative z-30 border-b border-border flex items-center gap-4 shadow-xs">
        <Link href="/">
          <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 rounded-full bg-muted/50">
            <ChevronLeft size={20} />
          </Button>
        </Link>
        <h1 className="font-display font-bold text-xl md:text-3xl">Saved & Favorite Salons</h1>
      </div>

      <div className="p-4 md:p-8 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {favorites.map((salon) => (
            <Link key={salon.id} href={`/salon/${salon.id}`}>
              <div className="flex gap-4 p-3.5 bg-white border border-border rounded-2xl shadow-xs hover:shadow-md transition-all group">
                <div className="w-24 md:w-28 h-24 md:h-28 shrink-0 rounded-xl overflow-hidden relative">
                  <img 
                    src={salon.coverImage} 
                    alt={salon.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                  />
                  <button className="absolute top-1.5 right-1.5 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xs">
                    <Heart size={14} className="fill-destructive text-destructive" />
                  </button>
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-1 overflow-hidden">
                  <div>
                    <h4 className="font-semibold text-base md:text-lg truncate group-hover:text-primary transition-colors">{salon.name}</h4>
                    <p className="text-xs md:text-sm text-muted-foreground flex items-center gap-1 mt-1 truncate">
                      <MapPin size={13} className="shrink-0 text-primary" />
                      <span className="truncate">{salon.address} • {salon.distance}km</span>
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/50">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-[#F5B301] fill-[#F5B301]" />
                      <span className="font-bold text-sm">{salon.rating}</span>
                    </div>
                    <div className="flex gap-1">
                      {salon.categories.map((c) => (
                        <span key={c} className="text-[10px] md:text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
