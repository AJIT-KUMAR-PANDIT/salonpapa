import React from 'react';
import { Link } from 'wouter';
import { User, Settings, Bell, Heart, Shield, CircleHelp, LogOut, ChevronRight, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetUserProfile } from '@workspace/api-client-react';

export default function Profile() {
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
      <div className="bg-gradient-to-b from-primary/10 via-primary/5 to-transparent px-6 md:px-12 pt-8 md:pt-12 pb-8 rounded-b-[40px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-2xl md:text-3xl mb-6 relative z-10">Account Profile</h1>
          
          <div className="relative z-10 flex items-center gap-6 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-white/60 shadow-xs">
            <div className="relative shrink-0">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white shadow-md border-2 border-white overflow-hidden">
                <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center shadow-sm border-2 border-white">
                <Edit2 size={14} />
              </button>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl md:text-2xl">{profile.name}</h2>
              <p className="text-muted-foreground text-sm md:text-base mt-0.5">{profile.email}</p>
              <div className="mt-3 bg-primary/10 text-primary px-3.5 py-1 rounded-full text-xs md:text-sm font-semibold inline-flex items-center gap-1.5">
                <span className="font-bold">{profile.totalBookings}</span> Completed Appointments
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-8 space-y-6 max-w-3xl mx-auto w-full flex-1">
        <div className="bg-white border border-border rounded-3xl overflow-hidden shadow-xs">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <Link key={item.label} href={item.path}>
                <div className={`p-4 md:p-5 flex items-center justify-between hover:bg-muted/50 transition-colors ${i !== menuItems.length - 1 ? 'border-b border-border' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 md:w-11 md:h-11 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <Icon size={20} />
                    </div>
                    <span className="font-semibold text-sm md:text-base">{item.label}</span>
                  </div>
                  <ChevronRight size={20} className="text-muted-foreground" />
                </div>
              </Link>
            );
          })}
        </div>

        <Button variant="outline" className="w-full h-14 rounded-2xl font-bold border-destructive text-destructive hover:bg-destructive/5 hover:text-destructive transition-colors">
          <LogOut size={20} className="mr-2" />
          Sign Out of Account
        </Button>
        
        <p className="text-center text-muted-foreground text-xs pb-6">
          SalonPapa Web & Mobile App v1.0.0
        </p>
      </div>
    </div>
  );
}
