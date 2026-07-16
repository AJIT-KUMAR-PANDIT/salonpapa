import React from 'react';
import { CreditCard, History, Gift, Sparkles, ChevronRight, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetWallet } from '@workspace/api-client-react';

export default function Wallet() {
  // const { data: wallet, isLoading } = useGetWallet();

  const wallet = {
    balance: 124.50,
    loyaltyPoints: 450,
    transactions: [
      { id: '1', description: 'Added to wallet', amount: 50, type: 'credit', date: 'Oct 20, 2023' },
      { id: '2', description: 'Luxe Beauty Studio', amount: 45, type: 'debit', date: 'Oct 15, 2023' },
      { id: '3', description: 'Cashback received', amount: 4.5, type: 'credit', date: 'Oct 15, 2023' },
    ],
    coupons: [
      { id: '1', code: 'WELCOME20', discountValue: 20, discountType: 'percentage', title: '20% off first booking' }
    ]
  };

  return (
    <div className="flex flex-col min-h-full bg-background">
      <div className="bg-white px-6 pt-12 pb-4 sticky top-0 z-30 border-b border-border">
        <h1 className="font-display font-bold text-2xl">Wallet & Rewards</h1>
      </div>

      <div className="p-6 space-y-6 flex-1">
        {/* Wallet Card */}
        <div className="w-full aspect-[1.6] rounded-3xl p-6 text-white relative overflow-hidden shadow-2xl shadow-primary/30 flex flex-col justify-between">
          <img 
            src="/attached_assets/generated_images/wallet_card_bg.jpg" 
            alt="Wallet Background" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
          
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <p className="text-white/80 text-sm font-medium mb-1">Available Balance</p>
              <h2 className="text-4xl font-display font-bold">${wallet.balance.toFixed(2)}</h2>
            </div>
            <img src="/attached_assets/salonpapa.logo_1784239895726.png" alt="Logo" className="w-8 h-8 brightness-0 invert opacity-80" />
          </div>
          
          <div className="relative z-10 flex justify-between items-end">
            <div>
              <p className="text-white/80 text-xs mb-1">Loyalty Points</p>
              <p className="font-semibold text-lg flex items-center gap-1">
                <Sparkles size={16} className="text-yellow-300" />
                {wallet.loyaltyPoints} PTS
              </p>
            </div>
            <Button size="sm" className="rounded-xl bg-white text-primary hover:bg-gray-100 font-bold px-6">
              Top Up
            </Button>
          </div>
        </div>

        {/* Coupons */}
        <div>
          <h3 className="font-semibold text-lg mb-3 flex items-center justify-between">
            Your Coupons
            <Button variant="link" className="text-primary px-0 h-auto font-medium">See all</Button>
          </h3>
          <div className="space-y-3">
            {wallet.coupons.map(coupon => (
              <div key={coupon.id} className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Gift size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary">{coupon.title}</h4>
                    <p className="text-sm text-muted-foreground font-mono mt-0.5">{coupon.code}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="text-primary rounded-full hover:bg-primary/10">
                  <Copy size={18} />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Recent Transactions</h3>
          <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm">
            {wallet.transactions.map((tx, i) => (
              <div key={tx.id} className={`p-4 flex items-center justify-between ${i !== wallet.transactions.length - 1 ? 'border-b border-border' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'credit' ? 'bg-emerald-100 text-emerald-600' : 'bg-muted text-muted-foreground'}`}>
                    <History size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{tx.description}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{tx.date}</p>
                  </div>
                </div>
                <p className={`font-semibold ${tx.type === 'credit' ? 'text-emerald-600' : 'text-foreground'}`}>
                  {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
