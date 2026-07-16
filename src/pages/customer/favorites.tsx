import React from 'react';
import { Link } from 'wouter';
import { Heart, Star, MapPin, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useListFavorites } from '@workspace/api-client-react';

export default function Favorites() {
  // const { data: favorites, isLoading } = useListFavorites();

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
      <div className="bg-white px-6 pt-12 pb-4 sticky top-0 z-30 border-b border-border flex items-center gap-4">
        <Link href="/">
          <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 rounded-full bg-muted/50">
            <ChevronLeft size={20} />
          </Button>
        </Link>
        <h1 className="font-display font-bold text-2xl">Saved Salons</h1>
      </div>

      <div className="p-6 flex-1">
        <div className="grid grid-cols-1 gap-4">
          {favorites.map((salon) => (
            <Link key={salon.id} href={`/salon/${salon.id}`}>
              <div className="flex gap-4 p-3 bg-white border border-border rounded-2xl shadow-sm hover:shadow-md transition-all">
                <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden relative">
                  <img 
                    src={salon.coverImage} 
                    alt={salon.name} 
                    className="w-full h-full object-cover bg-muted" 
                  />
                  <button className="absolute top-1 right-1 w-6 h-6 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Heart size={12} className="fill-destructive text-destructive" />
                  </button>
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h4 className="font-semibold text-base truncate">{salon.name}</h4>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin size={12} className="shrink-0" />
                      <span className="truncate">{salon.address}</span>
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-[#F5B301] fill-[#F5B301]" />
                      <span className="font-semibold text-sm">{salon.rating}</span>
                    </div>
                    <div className="flex gap-1">
                      {salon.categories.map((c) => (
                        <span key={c} className="text-[10px] bg-muted px-2 py-0.5 rounded-full text-muted-foreground font-medium">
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
