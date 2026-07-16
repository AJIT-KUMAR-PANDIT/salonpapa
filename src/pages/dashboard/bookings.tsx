import React from 'react';
import { 
  Search, 
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  MoreVertical
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function DashboardBookings() {
  const bookings = [
    { id: '1024', customer: 'Emily Chen', service: 'Premium Haircut', date: 'Today, 10:00 AM', status: 'confirmed', amount: 45 },
    { id: '1025', customer: 'Michael Doe', service: 'Beard Trim', date: 'Today, 11:30 AM', status: 'pending', amount: 25 },
    { id: '1026', customer: 'Sarah Smith', service: 'Balayage Color', date: 'Today, 01:00 PM', status: 'in_progress', amount: 180 },
    { id: '1027', customer: 'James Wilson', service: 'Haircut', date: 'Today, 04:00 PM', status: 'confirmed', amount: 40 },
  ];

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'confirmed': return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0 rounded-lg">Confirmed</Badge>;
      case 'pending': return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-0 rounded-lg">Pending</Badge>;
      case 'in_progress': return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-0 rounded-lg">In Progress</Badge>;
      default: return <Badge variant="outline" className="rounded-lg">{status}</Badge>;
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-display font-bold">Bookings</h1>
        <p className="text-muted-foreground text-sm">Manage your upcoming appointments and schedule.</p>
      </div>

      <div className="bg-white rounded-2xl border border-border shadow-sm p-4">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <Tabs defaultValue="today" className="w-full sm:w-auto">
            <TabsList className="bg-muted/50 rounded-xl p-1 h-10">
              <TabsTrigger value="today" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Today</TabsTrigger>
              <TabsTrigger value="upcoming" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Upcoming</TabsTrigger>
              <TabsTrigger value="past" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Past</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search booking or customer..." 
                className="pl-9 bg-muted/50 border-transparent focus-visible:ring-primary/20 rounded-xl"
              />
            </div>
            <Button variant="outline" size="icon" className="shrink-0 rounded-xl">
              <Filter size={18} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="border border-border rounded-2xl p-5 hover:border-primary/30 transition-colors hover:shadow-md">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{booking.customer}</h3>
                  <p className="text-muted-foreground text-sm">#{booking.id}</p>
                </div>
                {getStatusBadge(booking.status)}
              </div>
              
              <div className="space-y-2 mb-5 bg-muted/30 p-3 rounded-xl border border-border/50">
                <p className="text-sm font-medium flex justify-between">
                  <span className="text-muted-foreground">{booking.service}</span>
                  <span>${booking.amount}</span>
                </p>
                <p className="text-sm flex items-center gap-2 text-foreground">
                  <Clock size={14} className="text-primary" /> {booking.date}
                </p>
              </div>

              <div className="flex gap-2">
                {booking.status === 'pending' && (
                  <>
                    <Button className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
                      Accept
                    </Button>
                    <Button variant="outline" className="flex-1 rounded-xl border-destructive text-destructive hover:bg-destructive/5 font-semibold">
                      Decline
                    </Button>
                  </>
                )}
                {booking.status === 'confirmed' && (
                  <Button className="w-full rounded-xl bg-primary text-primary-foreground font-semibold">
                    Start Service
                  </Button>
                )}
                {booking.status === 'in_progress' && (
                  <Button className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
                    Complete
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
