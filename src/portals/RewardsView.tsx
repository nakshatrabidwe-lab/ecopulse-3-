import React from 'react';
import { Card, Button, Badge } from '../components/UI';
import { COUPONS } from '../constants';
import { Ticket, ShoppingBag, Gift, Clock, ExternalLink } from 'lucide-react';

export const RewardsView: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Points Summary */}
      <Card className="eco-gradient text-white p-8 overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-white/80 text-lg mb-1">Your Balance</p>
          <div className="flex items-baseline gap-3 mb-6">
            <h3 className="text-6xl font-bold">2,450</h3>
            <span className="text-xl opacity-80">EcoPoints</span>
          </div>
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-white/20 rounded-xl backdrop-blur-sm border border-white/10">
              <p className="text-[10px] uppercase font-bold opacity-70">Lifetime Earned</p>
              <p className="font-bold">12,840</p>
            </div>
            <div className="px-4 py-2 bg-white/20 rounded-xl backdrop-blur-sm border border-white/10">
              <p className="text-[10px] uppercase font-bold opacity-70">Coupons Used</p>
              <p className="font-bold">14</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Gift size={200} />
        </div>
      </Card>

      {/* Marketplace */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-serif">Eco-Marketplace</h3>
          <div className="flex gap-2">
            <Badge color="brand">All</Badge>
            <Badge color="surface">Transport</Badge>
            <Badge color="surface">Food</Badge>
            <Badge color="surface">Shopping</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COUPONS.map((coupon) => (
            <Card key={coupon.id} className="flex flex-col h-full border-2 border-surface-100 hover:border-brand-500 transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-surface-100 flex items-center justify-center text-surface-600 font-bold">
                  {coupon.partnerName[0]}
                </div>
                <div>
                  <h4 className="font-bold text-surface-900">{coupon.partnerName}</h4>
                  <p className="text-xs text-surface-500">Official Partner</p>
                </div>
              </div>
              
              <p className="text-surface-700 font-medium mb-6 flex-1">{coupon.description}</p>
              
              <div className="space-y-4 pt-4 border-t border-surface-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-surface-400">
                    <Clock size={14} />
                    <span>Expires in 15 days</span>
                  </div>
                  <div className="text-brand-600 font-bold">{coupon.cost} pts</div>
                </div>
                <Button variant="primary" className="w-full py-2 text-sm" icon={Ticket}>Redeem Coupon</Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* My Coupons */}
      <section>
        <h3 className="text-2xl font-serif mb-6">My Active Coupons</h3>
        <div className="space-y-4">
          {[
            { partner: 'Green Cafe', offer: 'Free Coffee with any meal', code: 'CAFE-ECO-22', status: 'active' },
            { partner: 'City Library', offer: 'No late fees for 1 month', code: 'LIB-ZERO-44', status: 'active' },
          ].map((c, i) => (
            <div key={i} className="bg-white rounded-2xl border-2 border-dashed border-surface-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center">
                  <Ticket size={32} />
                </div>
                <div>
                  <h5 className="text-xl font-serif text-surface-900">{c.partner}</h5>
                  <p className="text-surface-500">{c.offer}</p>
                </div>
              </div>
              <div className="flex flex-col items-center sm:items-end gap-2">
                <div className="px-6 py-2 bg-surface-100 rounded-xl font-mono text-lg font-bold tracking-widest text-surface-700">
                  {c.code}
                </div>
                <button className="text-xs text-brand-600 font-semibold flex items-center gap-1 hover:underline">
                  <ExternalLink size={12} /> How to redeem
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
