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
  
  const filters = ['All', 'Hair', 'Nails', 'Spa', 'Makeup', 'Skin'];

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 border-b border-border">
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 rounded-full bg-muted/50">
                <ChevronLeft size={20} />
              </Button>
            </Link>
            <div className="relative flex-1">
              <SearchIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search salons, services..." 
                className="pl-10 h-11 bg-muted/50 border-transparent rounded-xl focus-visible:ring-primary/20"
              />
            </div>
            <Button variant="outline" size="icon" className="h-11 w-11 shrink-0 rounded-xl">
              <Filter size={20} className="text-foreground" />
            </Button>
          </div>
          
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {filters.map(f => (
              <Badge 
                key={f}
                variant={activeFilter === f ? "default" : "outline"}
                className={`px-4 py-1.5 text-sm font-medium rounded-full cursor-pointer shrink-0 ${
                  activeFilter === f ? 'shadow-sm shadow-primary/20' : 'bg-white'
                }`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 p-6">
        <p className="font-semibold text-lg mb-4">
          {isLoading ? 'Searching...' : 'Recommended for you'}
        </p>
        
        <div className="flex flex-col gap-4">
          {isLoading ? (
            Array(4).fill(0).map((_, i) => (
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
            (data?.data || [1, 2, 3, 4]).map((salon: any, i) => (
              <Link key={salon.id || i} href={`/salon/${salon.id || 'mock-' + i}`}>
                <div className="flex gap-4 p-3 bg-white border border-border rounded-2xl shadow-sm hover:shadow-md transition-all active:scale-[0.98]">
                  <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden relative">
                    <img 
                      src={salon.coverImage || `/attached_assets/generated_images/salon_${(i%6)+1}.jpg`} 
                      alt="Salon" 
                      className="w-full h-full object-cover bg-muted" 
                    />
                    <div className="absolute bottom-1 left-1 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] font-bold flex items-center gap-1">
                      <Star size={10} className="text-[#F5B301] fill-[#F5B301]" />
                      {salon.rating || '4.8'}
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-1 overflow-hidden">
                    <div>
                      <h4 className="font-semibold text-base truncate pr-2">
                        {salon.name || `Premium Salon ${i+1}`}
                      </h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5 truncate">
                        <MapPin size={12} className="shrink-0" />
                        <span className="truncate">{salon.address || '123 Market St, SF'}</span>
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-sm font-medium">
                        <span className="text-muted-foreground text-xs font-normal">From</span> ${salon.minPrice || '45'}
                      </p>
                      <div className="flex gap-1">
                        {(salon.categories || ['Hair', 'Makeup']).slice(0, 2).map((c: string) => (
                          <span key={c} className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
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
