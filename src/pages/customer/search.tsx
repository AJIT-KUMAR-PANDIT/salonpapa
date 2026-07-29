import React, { useState } from 'react';
import { Link } from 'wouter';
import { 
  Search as SearchIcon, 
  MapPin, 
  Filter,
  Star,
  ChevronLeft
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useListSalons } from '@workspace/api-client-react';

export default function Search() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  
  const { data, isLoading } = useListSalons({ q: query });
  
  const filters = ['All', 'Hair', 'Nails', 'Spa', 'Makeup', 'Skin', 'Massage', 'Barber'];

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Search Header */}
      <div className="bg-white border-b border-border">
        <div className="px-4 sm:px-6 lg:px-8 pt-4 md:pt-6 pb-4">
          <div className="flex items-center gap-3 md:gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 rounded-full bg-muted/50">
                <ChevronLeft size={20} />
              </Button>
            </Link>
            <div className="relative flex-1 max-w-2xl">
              <SearchIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search salons, services, stylists..." 
                className="pl-10 h-11 md:h-12 bg-muted/50 border-transparent rounded-xl focus-visible:ring-primary/20 text-sm md:text-base"
              />
            </div>
            <Button variant="outline" size="icon" className="h-11 w-11 md:h-12 md:w-12 shrink-0 rounded-xl">
              <Filter size={20} className="text-foreground" />
            </Button>
          </div>
          
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {filters.map(f => (
              <Badge 
                key={f}
                variant={activeFilter === f ? "default" : "outline"}
                className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-full cursor-pointer shrink-0 transition-all ${
                  activeFilter === f ? 'shadow-sm shadow-primary/20 bg-primary text-white' : 'bg-white hover:bg-muted/50'
                }`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Results Container */}
      <div className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center mb-6">
          <p className="font-semibold text-lg md:text-xl">
            {isLoading ? 'Searching...' : 'Salons & Services'}
          </p>
          <p className="text-sm text-muted-foreground">Showing top matches</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {isLoading ? (
            Array(6).fill(0).map((_, i) => (
              <div key={i} className="flex gap-4 p-3 bg-white border border-border rounded-2xl">
                <Skeleton className="w-24 h-24 rounded-xl shrink-0" />
                <div className="flex-1 py-1">
                  <Skeleton className="w-3/4 h-5 mb-2" />
                  <Skeleton className="w-1/2 h-4 mb-3" />
                  <Skeleton className="w-full h-4" />
                </div>
              </div>
            ))
          ) : (
            (data?.data || [
              { id: 'mock-1', name: 'Luxe Beauty Studio', address: '123 Market St, SF', rating: '4.8', minPrice: 45, categories: ['Hair', 'Makeup'] },
              { id: 'mock-2', name: 'Urban Glow Spa', address: '456 Mission St, SF', rating: '4.9', minPrice: 60, categories: ['Skin', 'Spa'] },
              { id: 'mock-3', name: 'Elegance Nail Bar', address: '789 Geary Blvd, SF', rating: '4.7', minPrice: 35, categories: ['Nails'] },
              { id: 'mock-4', name: 'Velvet Cut Barbershop', address: '101 Post St, SF', rating: '4.9', minPrice: 40, categories: ['Beard', 'Hair'] },
              { id: 'mock-5', name: 'Aura Hair Lounge', address: '222 Bush St, SF', rating: '4.8', minPrice: 55, categories: ['Hair', 'Color'] },
              { id: 'mock-6', name: 'Serenity Wellness Spa', address: '555 Sutter St, SF', rating: '4.9', minPrice: 85, categories: ['Massage', 'Spa'] }
            ]).map((salon: any, i: number) => (
              <Link key={salon.id || i} href={`/salon/${salon.id || 'mock-' + i}`}>
                <div className="flex gap-4 p-3.5 bg-white border border-border rounded-2xl shadow-xs hover:shadow-md transition-all active:scale-[0.99] group h-full">
                  <div className="w-24 md:w-28 h-24 md:h-28 shrink-0 rounded-xl overflow-hidden relative">
                    <img 
                      src={salon.coverImage || `/attached_assets/generated_images/salon_${(i%6)+1}.jpg`} 
                      alt="Salon" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    />
                    <div className="absolute bottom-1.5 left-1.5 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1 shadow-xs">
                      <Star size={11} className="text-[#F5B301] fill-[#F5B301]" />
                      {salon.rating || '4.8'}
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-0.5 overflow-hidden">
                    <div>
                      <h4 className="font-semibold text-base md:text-lg truncate pr-2 group-hover:text-primary transition-colors">
                        {salon.name || `Premium Salon ${i+1}`}
                      </h4>
                      <p className="text-xs md:text-sm text-muted-foreground flex items-center gap-1 mt-1 truncate">
                        <MapPin size={13} className="shrink-0 text-primary/70" />
                        <span className="truncate">{salon.address || '123 Market St, SF'}</span>
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/50">
                      <p className="text-xs md:text-sm font-semibold text-foreground">
                        <span className="text-muted-foreground text-xs font-normal">From</span> ${salon.minPrice || '45'}
                      </p>
                      <div className="flex gap-1">
                        {(salon.categories || ['Hair', 'Makeup']).slice(0, 2).map((c: string) => (
                          <span key={c} className="text-[10px] md:text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
