import React from 'react';
import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, 
  Calendar, 
  Scissors, 
  Users, 
  Tags, 
  Star, 
  Settings,
  Bell,
  LogOut,
  Menu
} from 'lucide-react';
import { cn } from '@/lib/utils';
import salonpapaLogo from '@assets/salonpapa.logo_1784239895726.png';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const isRouteActive = (path: string) => {
    if (path === '/dashboard' && location !== '/dashboard') return false;
    return location.startsWith(path);
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
    { icon: Calendar, label: 'Bookings', path: '/dashboard/bookings' },
    { icon: Scissors, label: 'Services', path: '/dashboard/services' },
    { icon: Users, label: 'Staff', path: '/dashboard/staff' },
    { icon: Tags, label: 'Offers', path: '/dashboard/offers' },
    { icon: Star, label: 'Reviews', path: '/dashboard/reviews' },
    { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-border">
      <div className="p-6 flex items-center gap-3">
        <img src={salonpapaLogo} alt="SalonPapa" className="w-8 h-8 object-contain" />
        <span className="font-display font-bold text-xl tracking-tight text-foreground">
          SalonPapa <span className="text-primary text-sm font-medium ml-1 bg-primary/10 px-2 py-0.5 rounded-full">Partner</span>
        </span>
      </div>

      <div className="flex-1 px-4 py-2 space-y-1 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const active = isRouteActive(item.path);
          const Icon = item.icon;
          return (
            <Link key={item.path} href={item.path} className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
              active 
                ? "bg-primary text-primary-foreground font-medium shadow-md shadow-primary/20" 
                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
            )}>
              <Icon size={20} strokeWidth={active ? 2.5 : 2} />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-border">
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10">
          <LogOut size={20} className="mr-3" />
          Log out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row w-full">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-border sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <img src={salonpapaLogo} alt="Logo" className="w-7 h-7 object-contain" />
          <span className="font-display font-bold text-lg">Partner</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
          </Button>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72">
              <SidebarContent />
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 h-screen sticky top-0 shrink-0">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="hidden md:flex h-16 items-center justify-between px-8 bg-white/50 backdrop-blur-sm border-b border-border sticky top-0 z-30">
          <h1 className="font-display font-semibold text-xl">
            {navItems.find(i => isRouteActive(i.path))?.label || 'Dashboard'}
          </h1>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full relative bg-white">
              <Bell size={18} className="text-muted-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <div className="flex items-center gap-3 pl-4 border-l border-border">
              <div className="text-right">
                <p className="text-sm font-medium">Urban Studio</p>
                <p className="text-xs text-muted-foreground">Admin</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                US
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-auto">
          <div className="max-w-6xl mx-auto w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
