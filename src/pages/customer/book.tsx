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
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | null>('10:00 AM');
  
  const createBooking = useCreateBooking();

  const handleBook = () => {
    navigate('/booking/success');
  };

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  return (
    <div className="flex flex-col min-h-full bg-background pb-28 md:pb-12">
      {/* Top Header */}
      <div className="bg-white sticky top-0 md:relative z-30 border-b border-border px-4 md:px-8 py-4 flex items-center justify-between">
        <Button variant="ghost" size="icon" className="rounded-full" onClick={() => step > 1 ? setStep(step - 1) : history.back()}>
          <ChevronLeft size={24} />
        </Button>
        <h1 className="font-display font-semibold text-lg md:text-xl">
          {step === 1 ? 'Select Date & Time' : 'Review & Confirm'}
        </h1>
        <div className="w-10"></div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted h-1">
        <div 
          className="bg-primary h-full transition-all duration-300" 
          style={{ width: step === 1 ? '50%' : '100%' }}
        />
      </div>

      {/* Content Container */}
      <div className="p-4 md:p-8 max-w-5xl mx-auto w-full">
        {step === 1 && (
          <div className="animate-in fade-in duration-300">
            <h2 className="font-display font-bold text-xl md:text-2xl mb-6">When would you like to visit?</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left: Date Selection */}
              <div className="bg-white rounded-3xl border border-border p-5 shadow-xs">
                <h3 className="font-semibold text-base md:text-lg mb-3 flex items-center gap-2">
                  <CalendarIcon size={18} className="text-primary" />
                  Select Date
                </h3>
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
                    cell: "text-center text-sm p-0 relative focus-within:relative focus-within:z-20 w-10 h-10 md:w-12 md:h-12",
                    day: "h-10 w-10 md:h-12 md:w-12 p-0 font-medium aria-selected:opacity-100 rounded-full hover:bg-primary/10 transition-colors",
                    day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground font-bold shadow-md shadow-primary/20",
                    day_today: "bg-muted text-accent-foreground font-bold",
                  }}
                />
              </div>

              {/* Right: Time Slots */}
              <div className="bg-white rounded-3xl border border-border p-5 shadow-xs">
                <h3 className="font-semibold text-base md:text-lg mb-3 flex items-center gap-2">
                  <Clock size={18} className="text-primary" />
                  Available Time Slots
                </h3>
                <p className="text-xs text-muted-foreground mb-4">Showing available slots for {date ? date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : 'today'}</p>
                
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {timeSlots.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTime(t)}
                      className={`py-3 rounded-2xl text-xs md:text-sm font-semibold border transition-all ${
                        time === t 
                          ? 'border-primary bg-primary text-white shadow-md shadow-primary/20 scale-[1.02]' 
                          : 'border-border bg-white text-foreground hover:border-primary/40 hover:bg-primary/5'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in duration-300 max-w-3xl mx-auto space-y-6">
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-border shadow-xs">
              <h3 className="font-display font-bold text-xl md:text-2xl mb-6">Booking Summary</h3>
              
              <div className="flex gap-4 items-center mb-6 pb-6 border-b border-border">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-muted overflow-hidden shrink-0 shadow-xs">
                  <img src="/attached_assets/generated_images/salon_1.jpg" alt="Salon" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg md:text-xl">Luxe Beauty Studio</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                    <CalendarIcon size={14} className="text-primary" />
                    {date?.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {time}
                  </p>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4">
                <div className="flex justify-between items-center text-sm md:text-base">
                  <span className="text-muted-foreground">Premium Haircut & Styling</span>
                  <span className="font-semibold">$45.00</span>
                </div>
                <div className="flex justify-between items-center text-sm md:text-base">
                  <span className="text-muted-foreground">Beard Trim & Facial Styling</span>
                  <span className="font-semibold">$20.00</span>
                </div>
                <div className="flex justify-between items-center text-sm md:text-base">
                  <span className="text-muted-foreground">Taxes & Platform Fees</span>
                  <span className="font-semibold">$4.50</span>
                </div>
                <div className="pt-4 mt-4 border-t border-dashed border-border flex justify-between items-center">
                  <span className="font-bold text-lg md:text-xl">Total Amount</span>
                  <span className="font-bold text-2xl text-primary">$69.50</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl border border-border shadow-xs">
              <h3 className="font-display font-semibold text-lg md:text-xl mb-4">Payment Method</h3>
              <div className="space-y-3">
                <div className="p-4 border-2 border-primary bg-primary/5 rounded-2xl flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-7 bg-slate-900 rounded-md flex items-center justify-center text-white text-[9px] font-bold tracking-wider">
                      VISA
                    </div>
                    <div>
                      <p className="font-semibold text-sm md:text-base">Visa ending in 4242</p>
                      <p className="text-xs text-muted-foreground">Expires 12/26</p>
                    </div>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center">
                    <Check size={14} strokeWidth={3} />
                  </div>
                </div>
                <div className="p-4 border border-border bg-white rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-muted/30 transition-colors">
                  <CreditCard className="text-muted-foreground" size={22} />
                  <p className="font-semibold text-sm md:text-base">Add new payment card</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 w-full p-4 bg-white/95 backdrop-blur-md border-t border-border z-50 flex justify-center">
        <div className="max-w-md w-full">
          <Button 
            className="w-full h-14 rounded-2xl text-base md:text-lg font-bold shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-[#9B63FF]"
            disabled={step === 1 && !time}
            onClick={() => step === 1 ? setStep(2) : handleBook()}
          >
            {step === 1 ? 'Continue to Payment' : 'Pay $69.50 & Confirm Booking'}
          </Button>
        </div>
      </div>
    </div>
  );
}
