import React from 'react';
import { useRoute, Link } from 'wouter';
import {
  ChevronLeft,
  MapPin,
  Phone,
  Navigation,
  Calendar,
  Clock,
  Scissors
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useGetBooking } from '@workspace/api-client-react';

export default function BookingDetail() {
  const [, params] = useRoute('/bookings/:id');
  const id = params?.id || '';

  // const { data: booking } = useGetBooking(id);

  const booking = {
    id: '1',
    salonName: 'Luxe Beauty Studio',
    salonImage: '/attached_assets/generated_images/salon_1.jpg',
    salonAddress: '123 Market Street, San Francisco',
    date: '2023-10-24',
    timeSlot: '10:00 AM',
    services: [{ name: 'Premium Haircut', price: 45, durationMinutes: 45 }],
    totalAmount: 45,
    status: 'confirmed',
    staffName: 'Sarah J.',
    paymentMethod: 'Card ending in 4242'
  };

  const statusColor = {
    confirmed: 'bg-emerald-100 text-emerald-700 border-0',
    pending: 'bg-amber-100 text-amber-700 border-0',
    cancelled: 'bg-destructive/10 text-destructive border-0',
  };

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Page Header */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 pt-24 md:pt-10 pb-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <Link href="/bookings">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-muted/50">
              <ChevronLeft size={20} />
            </Button>
          </Link>
          <h1 className="font-display font-semibold text-lg md:text-xl">Booking Details</h1>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 md:py-8 max-w-screen-xl mx-auto w-full flex-1">
        {/* Status Card */}
        <div className="bg-white rounded-2xl p-5 border border-border shadow-xs flex flex-col items-center text-center mb-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-3">
            <Calendar size={32} className="text-primary" />
          </div>
          <h2 className="font-bold text-xl mb-1">Appointment Confirmed</h2>
          <p className="text-muted-foreground text-sm mb-4">Your appointment has been confirmed by the salon.</p>
          <div className="flex gap-4 w-full px-4">
            <div className="flex-1 bg-muted/50 rounded-xl p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">Date</p>
              <p className="font-semibold text-sm">{booking.date}</p>
            </div>
            <div className="flex-1 bg-muted/50 rounded-xl p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">Time</p>
              <p className="font-semibold text-sm">{booking.timeSlot}</p>
            </div>
          </div>
        </div>

        {/* Salon Card */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-xs mb-6">
          <div className="p-4 flex gap-4 border-b border-border">
            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
              <img src={booking.salonImage} alt={booking.salonName} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 py-1 min-w-0">
              <h3 className="font-semibold text-base">{booking.salonName}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1 truncate">
                <MapPin size={12} className="shrink-0" />
                <span>{booking.salonAddress}</span>
              </p>
            </div>
          </div>
          <div className="flex p-2 bg-muted/20 gap-2">
            <Button variant="ghost" className="flex-1 rounded-xl text-primary font-medium h-12">
              <Navigation size={18} className="mr-2" />
              Direction
            </Button>
            <Button variant="ghost" className="flex-1 rounded-xl text-primary font-medium h-12">
              <Phone size={18} className="mr-2" />
              Call
            </Button>
          </div>
        </div>

        {/* Services */}
        <div className="bg-white rounded-2xl p-5 border border-border shadow-xs mb-6">
          <h3 className="font-semibold text-lg mb-4">Services</h3>
          <div className="space-y-4">
            {booking.services.map((s, i) => (
              <div key={i} className="flex justify-between items-center">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Scissors size={18} />
                  </div>
                  <div>
                    <p className="font-medium truncate">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.durationMinutes} mins • with {booking.staffName}</p>
                  </div>
                </div>
                <span className="font-bold shrink-0">${s.price}</span>
              </div>
            ))}
          </div>
          <div className="pt-4 mt-4 border-t border-dashed border-border flex justify-between items-center">
            <span className="font-medium text-muted-foreground text-sm">Total Paid ({booking.paymentMethod})</span>
            <span className="font-bold text-xl text-primary">${booking.totalAmount}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pb-6">
          <Button variant="outline" className="flex-1 h-14 rounded-2xl font-bold border-destructive text-destructive hover:bg-destructive/5 hover:text-destructive transition-colors">
            Cancel
          </Button>
          <Button className="flex-1 h-14 rounded-2xl font-bold shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-[#9B63FF]">
            Reschedule
          </Button>
        </div>
      </div>

      {/* Bottom CTA (sticky, not fixed) */}
      <div className="sticky bottom-0 bg-white/95 backdrop-blur-md border-t border-border px-4 py-3 md:hidden">
        <div className="flex gap-3 max-w-screen-xl mx-auto w-full">
          <Button variant="outline" className="flex-1 h-12 rounded-2xl font-bold border-destructive text-destructive hover:bg-destructive/5 hover:text-destructive transition-colors">
            Cancel
          </Button>
          <Button className="flex-1 h-12 rounded-2xl font-bold shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-[#9B63FF]">
            Reschedule
          </Button>
        </div>
      </div>
    </div>
  );
}
