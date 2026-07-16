import React from 'react';
import { Link } from 'wouter';
import { User, Settings, Bell, Heart, Shield, CircleHelp, LogOut, ChevronRight, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetUserProfile } from '@workspace/api-client-react';

export default function Profile() {
  // const { data: profile } = useGetUserProfile();

  const profile = {
    name: 'Emily Chen',
    email: 'emily.chen@example.com',
    phone: '+1 (555) 123-4567',
    photo: 'https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=7B3FE4',
    totalBookings: 12
  };

  const menuItems = [
    { icon: User, label: 'Personal Details', path: '/settings/personal' },
    { icon: Heart, label: 'Saved Salons', path: '/favorites' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: Shield, label: 'Privacy & Security', path: '/settings/privacy' },
    { icon: CircleHelp, label: 'Help & Support', path: '/support' },
  ];

  return (
    <div className="flex flex-col min-h-full bg-background">
      <div className="bg-primary/5 px-6 pt-12 pb-6 rounded-b-[40px] relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <h1 className="font-display font-bold text-2xl mb-6 relative z-10">Profile</h1>
        
        <div className="relative z-10 flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-white shadow-md border-2 border-white overflow-hidden">
              <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-0 right-0 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center shadow-sm border-2 border-white">
              <Edit2 size={12} />
            </button>
          </div>
          <div>
            <h2 className="font-display font-bold text-xl">{profile.name}</h2>
            <p className="text-muted-foreground text-sm">{profile.email}</p>
            <div className="mt-2 bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 shadow-sm">
              <span className="text-primary">{profile.totalBookings}</span> Bookings
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8 flex-1">
        <div className="bg-white border border-border rounded-3xl overflow-hidden shadow-sm">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <Link key={item.label} href={item.path}>
                <div className={`p-4 flex items-center justify-between hover:bg-muted/50 transition-colors ${i !== menuItems.length - 1 ? 'border-b border-border' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                      <Icon size={20} />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <ChevronRight size={20} className="text-muted-foreground" />
                </div>
              </Link>
            );
          })}
        </div>

        <Button variant="outline" className="w-full h-14 rounded-2xl font-bold border-destructive text-destructive hover:bg-destructive/5 hover:text-destructive">
          <LogOut size={20} className="mr-2" />
          Log Out
        </Button>
        
        <p className="text-center text-muted-foreground text-xs pb-6">
          SalonPapa App v1.0.0
        </p>
      </div>
    </div>
  );
}
