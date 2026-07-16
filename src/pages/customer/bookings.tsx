import React from 'react';
import { Link } from 'wouter';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useListMyBookings } from '@workspace/api-client-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export default function Bookings() {
  const { data: upcoming, isLoading } = useListMyBookings({ status: 'upcoming' });
  const { data: completed } = useListMyBookings({ status: 'completed' });

  const mockUpcoming = [
    {
      id: '1',
      salonName: 'Luxe Beauty Studio',
      salonImage: '/attached_assets/generated_images/salon_1.jpg',
      date: '2023-10-24',
      timeSlot: '10:00 AM',
      services: [{ name: 'Premium Haircut', price: 45 }],
      totalAmount: 45,
      status: 'confirmed'
    }
  ];

  return (
    <div className="flex flex-col min-h-full bg-background">
      <div className="bg-white px-6 pt-12 pb-4 sticky top-0 z-30 border-b border-border shadow-sm">
        <h1 className="font-display font-bold text-2xl mb-4">My Bookings</h1>
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-12 bg-muted/50 rounded-xl p-1">
            <TabsTrigger value="upcoming" className="rounded-lg font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm">Upcoming</TabsTrigger>
            <TabsTrigger value="completed" className="rounded-lg font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm">Completed</TabsTrigger>
            <TabsTrigger value="cancelled" className="rounded-lg font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm">Cancelled</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="p-6 flex-1">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-40 w-full rounded-2xl" />
            <Skeleton className="h-40 w-full rounded-2xl" />
          </div>
        ) : (
          <div className="space-y-4">
            {mockUpcoming.map((booking) => (
              <Link key={booking.id} href={`/bookings/${booking.id}`}>
                <div className="bg-white border border-border rounded-2xl p-4 shadow-sm hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                        <img src={booking.salonImage} alt={booking.salonName} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-base leading-tight">{booking.salonName}</h3>
                        <p className="text-muted-foreground text-xs mt-1">Booking ID: #{booking.id}</p>
                      </div>
                    </div>
                    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0 rounded-lg">
                      Confirmed
                    </Badge>
                  </div>
                  
                  <div className="bg-muted/30 rounded-xl p-3 mb-3 flex divide-x divide-border">
                    <div className="flex-1 flex flex-col items-center justify-center">
                      <p className="text-xs text-muted-foreground mb-1">Date</p>
                      <p className="text-sm font-semibold flex items-center gap-1">
                        <Calendar size={14} className="text-primary" />
                        Oct 24
                      </p>
                    </div>
                    <div className="flex-1 flex flex-col items-center justify-center">
                      <p className="text-xs text-muted-foreground mb-1">Time</p>
                      <p className="text-sm font-semibold flex items-center gap-1">
                        <Clock size={14} className="text-primary" />
                        10:00 AM
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-sm font-medium">
                    <span>{booking.services.length} Service(s)</span>
                    <span className="text-primary font-bold text-lg">${booking.totalAmount}</span>
                  </div>
                </div>
              </Link>
            ))}

            <div className="mt-8 bg-gradient-to-r from-primary to-[#B784FF] rounded-2xl p-5 text-white shadow-lg shadow-primary/20 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-lg">Need a trim?</h4>
                <p className="text-sm text-white/80 mt-1">Book your next appointment now.</p>
              </div>
              <Link href="/search">
                <Button variant="secondary" className="rounded-xl font-bold bg-white text-primary">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
