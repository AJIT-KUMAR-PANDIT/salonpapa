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
    },
    {
      id: '2',
      salonName: 'Urban Glow Spa',
      salonImage: '/attached_assets/generated_images/salon_2.jpg',
      date: '2023-11-05',
      timeSlot: '02:30 PM',
      services: [{ name: 'Facial Care & Skin Therapy', price: 85 }],
      totalAmount: 85,
      status: 'confirmed'
    }
  ];

  return (
    <div className="flex flex-col min-h-full">
      {/* Page Header */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 pt-24 md:pt-10 pb-6 border-b border-border">
        <h1 className="font-display font-bold text-xl md:text-3xl mb-4">My Appointments & Bookings</h1>
        <Tabs defaultValue="upcoming" className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-3 h-11 bg-muted/50 rounded-xl p-1">
            <TabsTrigger value="upcoming" className="rounded-lg font-medium text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:shadow-xs">Upcoming</TabsTrigger>
            <TabsTrigger value="completed" className="rounded-lg font-medium text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:shadow-xs">Completed</TabsTrigger>
            <TabsTrigger value="cancelled" className="rounded-lg font-medium text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:shadow-xs">Cancelled</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex-1">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-44 w-full rounded-2xl" />
            <Skeleton className="h-44 w-full rounded-2xl" />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {mockUpcoming.map((booking) => (
                <Link key={booking.id} href={`/bookings/${booking.id}`}>
                  <div className="bg-white border border-border rounded-3xl p-5 shadow-xs hover:shadow-md hover:border-primary/30 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex gap-3 items-center">
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 shadow-xs">
                          <img src={booking.salonImage} alt={booking.salonName} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-base md:text-lg leading-tight group-hover:text-primary transition-colors">{booking.salonName}</h3>
                          <p className="text-muted-foreground text-xs mt-0.5">Booking ID: #{booking.id}</p>
                        </div>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-700 font-semibold border-0 rounded-lg text-xs px-2.5 py-1">
                        Confirmed
                      </Badge>
                    </div>
                    
                    <div className="bg-muted/40 rounded-2xl p-3 mb-4 flex divide-x divide-border">
                      <div className="flex-1 flex flex-col items-center justify-center">
                        <p className="text-[11px] text-muted-foreground mb-0.5">Date</p>
                        <p className="text-xs md:text-sm font-semibold flex items-center gap-1">
                          <Calendar size={14} className="text-primary" />
                          Oct 24, 2023
                        </p>
                      </div>
                      <div className="flex-1 flex flex-col items-center justify-center">
                        <p className="text-[11px] text-muted-foreground mb-0.5">Time</p>
                        <p className="text-xs md:text-sm font-semibold flex items-center gap-1">
                          <Clock size={14} className="text-primary" />
                          10:00 AM
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm font-medium pt-2 border-t border-border/50">
                      <span className="text-muted-foreground">{booking.services.length} Service(s)</span>
                      <span className="text-primary font-bold text-lg">${booking.totalAmount}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="bg-gradient-to-r from-primary via-[#9B63FF] to-[#B784FF] rounded-3xl p-6 text-white shadow-lg shadow-primary/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-lg md:text-xl">Want to try something new?</h4>
                <p className="text-sm text-white/90 mt-1">Discover top-rated beauty artists & salons nearby.</p>
              </div>
              <Link href="/search">
                <Button variant="secondary" className="rounded-xl font-bold bg-white text-primary hover:bg-gray-50 shadow-md">
                  Book New Appointment
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
