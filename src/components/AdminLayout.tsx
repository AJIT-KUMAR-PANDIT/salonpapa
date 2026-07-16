import React from 'react';
import { Link, useLocation } from 'wouter';
import { 
  Activity, 
  Store, 
  Users, 
  CalendarCheck, 
  BarChart3,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import salonpapaLogo from '@assets/salonpapa.logo_1784239895726.png';
import { Button } from '@/components/ui/button';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const isRouteActive = (path: string) => {
    if (path === '/admin' && location !== '/admin') return false;
    return location.startsWith(path);
  };

  const navItems = [
    { icon: Activity, label: 'Platform', path: '/admin' },
    { icon: Store, label: 'Salons', path: '/admin/salons' },
    { icon: Users, label: 'Users', path: '/admin/users' },
    { icon: CalendarCheck, label: 'Bookings', path: '/admin/bookings' },
    { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
  ];

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col md:flex-row w-full font-sans">
      {/* Desktop Sidebar (Always visible mostly, assumes admin uses desktop) */}
      <aside className="w-64 h-screen sticky top-0 shrink-0 bg-[#111827] text-white flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-gray-800">
          <div className="bg-white p-1 rounded-lg">
            <img src={salonpapaLogo} alt="SalonPapa" className="w-6 h-6 object-contain" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            SalonPapa <span className="text-gray-400 text-xs font-normal">Super</span>
          </span>
        </div>

        <div className="flex-1 py-6 space-y-1 px-3 overflow-y-auto">
          <div className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Menu
          </div>
          {navItems.map((item) => {
            const active = isRouteActive(item.path);
            const Icon = item.icon;
            return (
              <Link key={item.path} href={item.path} className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium",
                active 
                  ? "bg-primary text-white" 
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              )}>
                <Icon size={18} strokeWidth={active ? 2.5 : 2} className={cn(active ? "text-white" : "text-gray-400")} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-3 px-3 py-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div>
              <p className="text-sm font-medium text-white">Super Admin</p>
              <p className="text-xs text-gray-400">admin@salonpapa.com</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-gray-800">
            <LogOut size={18} className="mr-3" />
            Sign out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 items-center justify-between px-8 bg-white border-b border-gray-200 sticky top-0 z-30 flex shadow-sm">
          <h1 className="font-display font-semibold text-xl text-gray-900">
            {navItems.find(i => isRouteActive(i.path))?.label || 'Administration'}
          </h1>
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-600">System Online</span>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
