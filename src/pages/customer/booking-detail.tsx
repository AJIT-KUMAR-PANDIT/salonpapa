import React from 'react';
import { useRoute, Link } from 'wouter';
import { 
  ChevronLeft, 
  MapPin, 
  Phone, 
  MessageSquare,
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

  return (
    <div className="flex flex-col min-h-[100dvh] bg-muted/20 pb-24">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 border-b border-border px-4 py-4 flex items-center justify-between">
        <Link href="/bookings">
          <Button variant="ghost" size="icon">
            <ChevronLeft size={24} />
          </Button>
        </Link>
        <h1 className="font-display font-semibold text-lg">Booking Details</h1>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-6">
        {/* Status Card */}
        <div className="bg-white rounded-2xl p-5 border border-border shadow-sm flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-3">
            <Calendar size={32} className="text-primary" />
          </div>
          <h2 className="font-bold text-xl mb-1">Appointment Confirmed</h2>
          <p className="text-muted-foreground text-sm mb-4">Your appointment has been confirmed by the salon.</p>
          <div className="flex gap-4 w-full">
            <div className="flex-1 bg-muted/50 rounded-xl p-3">
              <p className="text-xs text-muted-foreground mb-1">Date</p>
              <p className="font-semibold text-sm">Oct 24, 2023</p>
            </div>
            <div className="flex-1 bg-muted/50 rounded-xl p-3">
              <p className="text-xs text-muted-foreground mb-1">Time</p>
              <p className="font-semibold text-sm">10:00 AM</p>
            </div>
          </div>
        </div>

        {/* Salon Card */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
          <div className="p-4 flex gap-4 border-b border-border">
            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
              <img src={booking.salonImage} alt={booking.salonName} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 py-1">
              <h3 className="font-semibold text-base">{booking.salonName}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin size={12} className="shrink-0" />
                <span className="truncate">{booking.salonAddress}</span>
              </p>
            </div>
          </div>
          <div className="flex p-2 bg-muted/20">
            <Button variant="ghost" className="flex-1 rounded-xl text-primary font-medium h-12">
              <Navigation size={18} className="mr-2" />
              Direction
            </Button>
            <div className="w-px bg-border my-2" />
            <Button variant="ghost" className="flex-1 rounded-xl text-primary font-medium h-12">
              <Phone size={18} className="mr-2" />
              Call
            </Button>
          </div>
        </div>

        {/* Services */}
        <div className="bg-white rounded-2xl p-5 border border-border shadow-sm">
          <h3 className="font-semibold text-lg mb-4">Services</h3>
          <div className="space-y-4">
            {booking.services.map((s, i) => (
              <div key={i} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Scissors size={18} />
                  </div>
                  <div>
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.durationMinutes} mins • with {booking.staffName}</p>
                  </div>
                </div>
                <span className="font-bold">${s.price}</span>
              </div>
            ))}
          </div>
          <div className="pt-4 mt-4 border-t border-dashed border-border flex justify-between items-center">
            <span className="font-medium text-muted-foreground">Total Paid ({booking.paymentMethod})</span>
            <span className="font-bold text-xl text-primary">${booking.totalAmount}</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 w-full p-4 bg-white/95 backdrop-blur-md border-t border-border z-50 flex justify-center">
        <div className="max-w-md w-full flex gap-3">
          <Button variant="outline" className="flex-1 h-12 md:h-14 rounded-2xl font-bold border-destructive text-destructive hover:bg-destructive hover:text-white transition-colors">
            Cancel
          </Button>
          <Button className="flex-1 h-12 md:h-14 rounded-2xl font-bold shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-[#9B63FF]">
            Reschedule
          </Button>
        </div>
      </div>
    </div>
  );
}
