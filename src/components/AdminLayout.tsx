import React from 'react';
import { Link, useLocation } from 'wouter';
import {
  Activity,
  Store,
  Users,
  CalendarCheck,
  BarChart3,
  LogOut,
  Menu
} from 'lucide-react';
import { cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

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

  const SidebarContent = () => (
    <div className="h-full bg-[#111827] text-white flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-gray-800">
        <div className="bg-white p-1 rounded-lg">
          <img src="/favicon.svg" alt="SalonPapa" className="w-6 h-6 object-contain" />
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
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center font-bold text-xs text-white">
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
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col md:flex-row w-full font-sans">
      {/* Mobile Top Header (< md) */}
      <header className="md:hidden flex items-center justify-between p-4 bg-[#111827] text-white border-b border-gray-800 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1 rounded-md">
            <img src="/favicon.svg" alt="Logo" className="w-5 h-5 object-contain" />
          </div>
          <span className="font-display font-bold text-base">SalonPapa Super</span>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-white hover:bg-gray-800">
              <Menu size={24} />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 bg-[#111827] border-gray-800 text-white">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </header>

      {/* Desktop Sidebar (>= md) — full height, always visible */}
      <aside className="hidden md:flex w-64 h-screen fixed top-0 left-0 z-40 shrink-0 bg-[#111827]">
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 md:ml-64">
        {/* Fixed top sub-header on desktop (>= md) — offset by sidebar width */}
        <header className="h-16 items-center justify-between px-4 md:px-8 bg-white border-b border-gray-200 hidden md:flex fixed top-0 right-0 z-30 w-[calc(100%-16rem)] ml-64 shadow-xs">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between h-full">
            <h1 className="font-display font-semibold text-lg md:text-xl text-gray-900">
              {navItems.find(i => isRouteActive(i.path))?.label || 'Administration'}
            </h1>
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs md:text-sm font-medium text-gray-600">System Online</span>
            </div>
          </div>
        </header>

        {/* Content area — padded for fixed headers on both mobile and desktop */}
        <div className="flex-1 p-4 md:p-8 lg:p-8 overflow-auto pt-[5.5rem] md:pt-[4.5rem]">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
