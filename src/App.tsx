import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';

// Layouts
import { CustomerLayout } from '@/components/CustomerLayout';
import { DashboardLayout } from '@/components/DashboardLayout';
import { AdminLayout } from '@/components/AdminLayout';

// Customer Pages
import Home from '@/pages/customer/home';
import Search from '@/pages/customer/search';
import SalonDetail from '@/pages/customer/salon';
import BookingFlow from '@/pages/customer/book';
import BookingSuccess from '@/pages/customer/booking-success';
import Bookings from '@/pages/customer/bookings';
import BookingDetail from '@/pages/customer/booking-detail';
import Favorites from '@/pages/customer/favorites';
import Wallet from '@/pages/customer/wallet';
import Profile from '@/pages/customer/profile';
import Settings from '@/pages/customer/settings';
import Notifications from '@/pages/customer/notifications';

// Dashboard Pages
import DashboardHome from '@/pages/dashboard/home';
import DashboardBookings from '@/pages/dashboard/bookings';
import DashboardServices from '@/pages/dashboard/services';
import DashboardStaff from '@/pages/dashboard/staff';
import DashboardOffers from '@/pages/dashboard/offers';
import DashboardReviews from '@/pages/dashboard/reviews';
import DashboardSettings from '@/pages/dashboard/settings';

// Admin Pages
import AdminHome from '@/pages/admin/home';
import AdminSalons from '@/pages/admin/salons';
import AdminUsers from '@/pages/admin/users';
import AdminBookings from '@/pages/admin/bookings';
import AdminAnalytics from '@/pages/admin/analytics';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function CustomerRouter() {
  return (
    <CustomerLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/search" component={Search} />
        <Route path="/salon/:id" component={SalonDetail} />
        <Route path="/salon/:id/book" component={BookingFlow} />
        <Route path="/booking/success" component={BookingSuccess} />
        <Route path="/bookings" component={Bookings} />
        <Route path="/bookings/:id" component={BookingDetail} />
        <Route path="/favorites" component={Favorites} />
        <Route path="/wallet" component={Wallet} />
        <Route path="/profile" component={Profile} />
        <Route path="/settings" component={Settings} />
        <Route path="/notifications" component={Notifications} />
        <Route component={NotFound} />
      </Switch>
    </CustomerLayout>
  );
}

function DashboardRouter() {
  return (
    <DashboardLayout>
      <Switch>
        <Route path="/dashboard" component={DashboardHome} />
        <Route path="/dashboard/bookings" component={DashboardBookings} />
        <Route path="/dashboard/services" component={DashboardServices} />
        <Route path="/dashboard/staff" component={DashboardStaff} />
        <Route path="/dashboard/offers" component={DashboardOffers} />
        <Route path="/dashboard/reviews" component={DashboardReviews} />
        <Route path="/dashboard/settings" component={DashboardSettings} />
        <Route component={NotFound} />
      </Switch>
    </DashboardLayout>
  );
}

function AdminRouter() {
  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={AdminHome} />
        <Route path="/admin/salons" component={AdminSalons} />
        <Route path="/admin/users" component={AdminUsers} />
        <Route path="/admin/bookings" component={AdminBookings} />
        <Route path="/admin/analytics" component={AdminAnalytics} />
        <Route component={NotFound} />
      </Switch>
    </AdminLayout>
  );
}

function AppRouter() {
  return (
    <Switch>
      <Route path="/dashboard/:rest*"><DashboardRouter /></Route>
      <Route path="/admin/:rest*"><AdminRouter /></Route>
      <Route path="/:rest*"><CustomerRouter /></Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <AppRouter />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;