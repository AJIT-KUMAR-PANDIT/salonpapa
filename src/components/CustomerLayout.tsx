import React from 'react';
import { Link, useLocation } from 'wouter';
import { Home, Search, CalendarHeart, Heart, User, MapPin, Wallet, Store } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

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
    { icon: Wallet, label: 'Wallet', path: '/wallet' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  return (
    <div className="min-h-[100dvh] w-full bg-muted/30">
      {/* ── Fixed Top Header (all screen sizes) ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-primary/10 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">

            {/* Left: Logo + Location */}
            <div className="flex items-center gap-3 md:gap-6 min-w-0">
              <Link href="/" className="flex items-center gap-2 shrink-0">
                <img src="/logo.png" alt="SalonPapa" className="h-7 md:h-8 w-auto object-contain" />
              </Link>
              <div className="hidden sm:flex items-center gap-1.5 bg-muted/60 px-3 py-1.5 rounded-full text-xs font-medium text-muted-foreground border border-border/50">
                <MapPin size={13} className="text-primary shrink-0" />
                <span className="truncate max-w-[140px]">San Francisco, CA</span>
              </div>
            </div>

            {/* Center: Desktop Nav */}
            <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
              {navItems.map((item) => {
                const active = isRouteActive(item.path);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={cn(
                      'flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200',
                      active
                        ? 'bg-primary text-white shadow-md shadow-primary/20'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                    )}
                  >
                    <Icon size={16} strokeWidth={active ? 2.5 : 2} />
                    <span className="hidden lg:inline">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right: Partner Portal + Avatar */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Mobile: location pill */}
              <div className="sm:hidden flex items-center gap-1 bg-muted/60 px-2.5 py-1 rounded-full text-xs font-medium text-muted-foreground">
                <MapPin size={11} className="text-primary shrink-0" />
                <span className="truncate max-w-[80px]">San Francisco</span>
              </div>

              <Link href="/dashboard" className="hidden md:block">
                <Button variant="outline" size="sm" className="rounded-xl font-semibold gap-1.5 border-primary/20 text-primary hover:bg-primary/5 h-8 lg:h-9 text-xs lg:text-sm">
                  <Store size={14} />
                  <span className="hidden lg:inline">Partner Portal</span>
                  <span className="lg:hidden">Partner</span>
                </Button>
              </Link>

              <Link href="/profile">
                <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-primary/10 border border-primary/20 overflow-hidden flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-primary/30 transition-all">
                  <img
                    src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=7B3FE4"
                    alt="User"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main content area ── */}
      {/* pt-14 (mobile header) md:pt-16 (desktop header) + pb-20 for mobile bottom nav */}
      <main className="pt-14 md:pt-16 pb-20 md:pb-8 min-h-[100dvh]">
        <div className="max-w-screen-xl mx-auto w-full">
          {children}
        </div>
      </main>

      {/* ── Mobile Bottom Navigation (< md) ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-primary/10 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <div className="flex justify-around items-center h-16 px-3">
          {navItems.slice(0, 5).map((item) => {
            const active = isRouteActive(item.path);
            const Icon = item.icon;
            return (
              <Link key={item.path} href={item.path} className="flex flex-col items-center gap-0.5 group py-1 flex-1">
                <div className={cn(
                  'p-1.5 rounded-xl transition-all duration-300 relative',
                  active ? 'text-primary' : 'text-muted-foreground group-hover:text-primary/70'
                )}>
                  {active && (
                    <div className="absolute inset-0 bg-primary/10 rounded-xl" />
                  )}
                  <Icon size={20} strokeWidth={active ? 2.5 : 2} className="relative z-10" />
                </div>
                <span className={cn(
                  'text-[10px] font-medium transition-colors',
                  active ? 'text-primary font-semibold' : 'text-muted-foreground'
                )}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
