import React, { useState } from 'react';
import { useRoute, Link, useLocation } from 'wouter';
import { 
  ChevronLeft, 
  Calendar as CalendarIcon, 
  Clock,
  User,
  CreditCard,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { useGetSalonTimeSlots, useCreateBooking } from '@workspace/api-client-react';

export default function BookingFlow() {
  const [, params] = useRoute('/salon/:id/book');
  const id = params?.id || '';
  
  const [, navigate] = useLocation();
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<string | null>(null);
  
  const createBooking = useCreateBooking();

  const handleBook = () => {
    // In real app, we'd pass proper data. Here we mock success.
    // createBooking.mutate({ data: { ... } }, { onSuccess: () => ... })
    navigate('/booking/success');
  };

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  return (
    <div className="flex flex-col min-h-full bg-background pb-24">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 border-b border-border px-4 py-4 flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => step > 1 ? setStep(step - 1) : history.back()}>
          <ChevronLeft size={24} />
        </Button>
        <h1 className="font-display font-semibold text-lg">
          {step === 1 ? 'Select Time' : 'Review & Pay'}
        </h1>
        <div className="w-10"></div> {/* Spacer for centering */}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted h-1">
        <div 
          className="bg-primary h-full transition-all duration-300" 
          style={{ width: step === 1 ? '50%' : '100%' }}
        />
      </div>

      <div className="p-6">
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="font-bold text-xl mb-4">When do you want to come?</h2>
            
            <div className="bg-white rounded-2xl border border-border p-4 shadow-sm mb-6">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="w-full"
                classNames={{
                  months: "w-full",
                  month: "w-full",
                  table: "w-full border-collapse space-y-1",
                  head_row: "flex justify-between w-full",
                  row: "flex w-full mt-2 justify-between",
                  cell: "text-center text-sm p-0 relative focus-within:relative focus-within:z-20 w-10 h-10",
                  day: "h-10 w-10 p-0 font-normal aria-selected:opacity-100 rounded-full hover:bg-primary/10",
                  day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                  day_today: "bg-muted text-accent-foreground",
                }}
              />
            </div>

            <h3 className="font-semibold text-lg mb-3">Available Slots</h3>
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.map((t, i) => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={`py-3 rounded-xl text-sm font-medium border transition-all ${
                    time === t 
                      ? 'border-primary bg-primary text-white shadow-md shadow-primary/20' 
                      : 'border-border bg-white text-foreground hover:border-primary/30'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-border shadow-sm">
              <h3 className="font-semibold text-lg mb-4">Booking Summary</h3>
              
              <div className="flex gap-4 items-start mb-4 pb-4 border-b border-border">
                <div className="w-16 h-16 rounded-xl bg-muted overflow-hidden shrink-0">
                  <img src="/attached_assets/generated_images/salon_1.jpg" alt="Salon" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-semibold">Luxe Beauty Studio</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <CalendarIcon size={12} />
                    {date?.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {time}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Premium Haircut</span>
                  <span className="font-medium">$45.00</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Beard Trim</span>
                  <span className="font-medium">$20.00</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Tax & Fees</span>
                  <span className="font-medium">$4.50</span>
                </div>
                <div className="pt-3 mt-3 border-t border-dashed border-border flex justify-between items-center">
                  <span className="font-semibold text-lg">Total</span>
                  <span className="font-bold text-xl text-primary">$69.50</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">Payment Method</h3>
              <div className="space-y-3">
                <div className="p-4 border-2 border-primary bg-primary/5 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-6 bg-slate-800 rounded flex items-center justify-center text-white text-[8px] font-bold">
                      VISA
                    </div>
                    <div>
                      <p className="font-medium text-sm">•••• 4242</p>
                    </div>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                    <Check size={12} strokeWidth={3} />
                  </div>
                </div>
                <div className="p-4 border border-border bg-white rounded-2xl flex items-center gap-3">
                  <CreditCard className="text-muted-foreground" size={24} />
                  <p className="font-medium text-sm">Add new card</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="fixed bottom-0 w-full max-w-[430px] p-4 bg-white border-t border-border z-50 pb-safe">
        <Button 
          className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-[#9B63FF]"
          disabled={step === 1 && !time}
          onClick={() => step === 1 ? setStep(2) : handleBook()}
        >
          {step === 1 ? 'Continue' : 'Pay $69.50 & Book'}
        </Button>
      </div>
    </div>
  );
}
