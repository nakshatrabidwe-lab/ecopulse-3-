import React, { useState } from 'react';
import { Card, Button, Badge } from '../components/UI';
import { MARKETPLACE_ITEMS } from '../constants';
import { ShoppingBag, Recycle, Heart, Wrench, Plus, Search, Filter } from 'lucide-react';

export const MarketplaceView: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const filteredItems = filter === 'all' 
    ? MARKETPLACE_ITEMS 
    : MARKETPLACE_ITEMS.filter(item => item.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-serif">Repair & Reuse Marketplace</h3>
          <p className="text-surface-500">Give items a second life. Donate, exchange, or find repairable goods.</p>
        </div>
        <Button icon={Plus}>Post Item</Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400" size={20} />
          <input 
            type="text" 
            placeholder="Search items..." 
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-surface-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 bg-white"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {['all', 'donate', 'exchange', 'repair', 'sell'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                filter === cat 
                  ? 'bg-brand-600 text-white shadow-md' 
                  : 'bg-white text-surface-500 border border-surface-200 hover:bg-surface-50'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className="p-0 overflow-hidden flex flex-col group">
            <div className="h-48 relative overflow-hidden">
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute top-4 left-4">
                <Badge color={
                  item.category === 'donate' ? 'brand' : 
                  item.category === 'repair' ? 'amber' : 
                  item.category === 'exchange' ? 'blue' : 'surface'
                }>
                  {item.category}
                </Badge>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h4 className="text-lg font-bold text-surface-900 mb-1">{item.title}</h4>
              <p className="text-surface-500 text-sm mb-4 line-clamp-2 flex-1">{item.description}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-surface-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-surface-100 flex items-center justify-center text-surface-400">
                    <Heart size={14} />
                  </div>
                  <span className="text-xs text-surface-400">Posted 2d ago</span>
                </div>
                <Button variant="outline" className="px-4 py-2 text-xs">Contact Owner</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Repair Services Section */}
      <section className="mt-12">
        <Card className="bg-surface-900 text-white p-8 overflow-hidden relative">
          <div className="relative z-10 max-w-lg">
            <h3 className="text-3xl font-serif mb-4">Community Repair Hub</h3>
            <p className="text-surface-300 mb-6 leading-relaxed">
              Don't throw it away! Join our weekend repair workshops or connect with local experts who can help you fix electronics, furniture, and clothing.
            </p>
            <div className="flex gap-4">
              <Button variant="primary" className="bg-brand-500 hover:bg-brand-600 border-none">Find a Repairer</Button>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">Volunteer to Fix</Button>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-8 opacity-10 hidden md:block">
            <Wrench size={200} />
          </div>
        </Card>
      </section>
    </div>
  );
};
