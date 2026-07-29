import React from 'react';
import { CreditCard, History, Gift, Sparkles, ChevronRight, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetWallet } from '@workspace/api-client-react';

export default function Wallet() {
  const wallet = {
    balance: 124.50,
    loyaltyPoints: 450,
    transactions: [
      { id: '1', description: 'Added to wallet', amount: 50, type: 'credit', date: 'Oct 20, 2023' },
      { id: '2', description: 'Luxe Beauty Studio', amount: 45, type: 'debit', date: 'Oct 15, 2023' },
      { id: '3', description: 'Cashback received', amount: 4.5, type: 'credit', date: 'Oct 15, 2023' },
    ],
    coupons: [
      { id: '1', code: 'WELCOME20', discountValue: 20, discountType: 'percentage', title: '20% off first booking' },
      { id: '2', code: 'GLOWSPA15', discountValue: 15, discountType: 'percentage', title: '15% off Spa Services' }
    ]
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Page Header */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 pt-24 md:pt-10 pb-6 border-b border-border shadow-xs">
        <h1 className="font-display font-bold text-xl md:text-3xl mb-4">Wallet & Rewards</h1>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-6 md:space-y-8 flex-1 max-w-screen-xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Card & Coupons */}
          <div className="space-y-6">
            {/* Wallet Card */}
            <div className="w-full h-56 md:h-64 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-xl shadow-primary/20 flex flex-col justify-between bg-gradient-to-br from-primary via-[#8C4BE8] to-[#B784FF]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
              
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <p className="text-white/80 text-xs md:text-sm font-medium mb-1">Available Balance</p>
                  <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">${wallet.balance.toFixed(2)}</h2>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-lg">
                  SP
                </div>
              </div>
              
              <div className="relative z-10 flex justify-between items-end">
                <div>
                  <p className="text-white/80 text-xs mb-1">Loyalty Points</p>
                  <p className="font-bold text-lg md:text-xl flex items-center gap-1.5">
                    <Sparkles size={18} className="text-yellow-300 fill-yellow-300" />
                    {wallet.loyaltyPoints} PTS
                  </p>
                </div>
                <Button size="lg" className="rounded-2xl bg-white text-primary hover:bg-gray-100 font-bold px-6 shadow-md">
                  Top Up Wallet
                </Button>
              </div>
            </div>

            {/* Coupons */}
            <div>
              <h3 className="font-semibold text-lg md:text-xl mb-3 flex items-center justify-between">
                Your Available Coupons
                <Button variant="link" className="text-primary px-0 h-auto font-semibold">See all</Button>
              </h3>
              <div className="space-y-3">
                {wallet.coupons.map(coupon => (
                  <div key={coupon.id} className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex items-center justify-between shadow-xs">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Gift size={22} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary text-base">{coupon.title}</h4>
                        <p className="text-xs md:text-sm text-muted-foreground font-mono mt-0.5">{coupon.code}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-primary rounded-full hover:bg-primary/10">
                      <Copy size={18} />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Transactions History */}
          <div>
            <h3 className="font-semibold text-lg md:text-xl mb-3">Recent Transactions</h3>
            <div className="bg-white border border-border rounded-3xl overflow-hidden shadow-xs">
              {wallet.transactions.map((tx, i) => (
                <div key={tx.id} className={`p-4 md:p-5 flex items-center justify-between ${i !== wallet.transactions.length - 1 ? 'border-b border-border' : ''}`}>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${tx.type === 'credit' ? 'bg-emerald-100 text-emerald-600' : 'bg-muted text-muted-foreground'}`}>
                      <History size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm md:text-base">{tx.description}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{tx.date}</p>
                    </div>
                  </div>
                  <p className={`font-bold text-base md:text-lg ${tx.type === 'credit' ? 'text-emerald-600' : 'text-foreground'}`}>
                    {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
