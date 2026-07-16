import React, { useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Check, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BookingSuccess() {
  const [, setLocation] = useLocation();

  // Simple confetti effect could go here via a library, but CSS animation works for now.

  return (
    <div className="flex flex-col min-h-[100dvh] bg-primary relative overflow-hidden items-center justify-center text-white px-6">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

      <div className="z-10 flex flex-col items-center w-full max-w-sm animate-in zoom-in duration-500 delay-100">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
          <Check size={48} className="text-primary" strokeWidth={3} />
        </div>
        
        <h1 className="font-display font-bold text-3xl mb-2 text-center">Booking Confirmed!</h1>
        <p className="text-white/80 text-center mb-10">
          Your appointment has been successfully scheduled.
        </p>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 w-full border border-white/20 shadow-xl mb-8 text-left">
          <h2 className="font-bold text-lg mb-4">Luxe Beauty Studio</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="text-white/70 shrink-0 mt-0.5" size={20} />
              <div>
                <p className="font-semibold">Monday, Oct 24</p>
                <p className="text-sm text-white/70">10:00 AM - 11:00 AM</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <MapPin className="text-white/70 shrink-0 mt-0.5" size={20} />
              <div>
                <p className="font-semibold">123 Market Street</p>
                <p className="text-sm text-white/70">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full space-y-3">
          <Link href="/bookings">
            <Button className="w-full h-14 rounded-2xl bg-white text-primary hover:bg-gray-50 font-bold text-lg">
              View Booking
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="w-full h-14 rounded-2xl text-white hover:bg-white/10 hover:text-white font-semibold">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
