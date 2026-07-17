import React from 'react';
import { Link, useLocation } from 'wouter';
import { Home, Search, CalendarHeart, Heart, User, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CustomerLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const isRouteActive = (path: string) => {
    if (path === '/' && location !== '/') return false;
    return location.startsWith(path);
  };

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: CalendarHeart, label: 'Bookings', path: '/bookings' },
    { icon: Heart, label: 'Saved', path: '/favorites' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  return (
    <div className="bg-muted/30 min-h-[100dvh] w-full flex justify-center sm:py-4 sm:px-4">
      <div className="mobile-app-container pb-20 pt-[60px] flex flex-col bg-white">
        {/* Top Navigation */}
        <header className="fixed sm:absolute top-0 w-full max-w-[430px] bg-white/90 backdrop-blur-xl border-b border-primary/10 px-6 py-3 flex justify-center items-center z-50 shadow-sm rounded-b-2xl sm:rounded-t-none">
          <img src="/logo.png" alt="SalonPapa" className="h-8 w-auto object-contain" />
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar relative">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed sm:absolute bottom-0 w-full max-w-[430px] bg-white/90 backdrop-blur-xl border-t border-primary/10 px-6 py-3 flex justify-between items-center z-50 rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
          {navItems.map((item) => {
            const active = isRouteActive(item.path);
            const Icon = item.icon;
            
            return (
              <Link key={item.path} href={item.path} className="flex flex-col items-center gap-1 group">
                <div className={cn(
                  "p-2 rounded-xl transition-all duration-300 relative",
                  active ? "text-primary" : "text-muted-foreground group-hover:text-primary/70"
                )}>
                  {active && (
                    <div className="absolute inset-0 bg-primary/10 rounded-xl scale-110 transition-transform" />
                  )}
                  <Icon size={22} strokeWidth={active ? 2.5 : 2} className="relative z-10" />
                </div>
                <span className={cn(
                  "text-[10px] font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground"
                )}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
