import React from 'react';
import { Card, Button, Badge } from '../components/UI';
import { NEIGHBORHOODS } from '../constants';
import { Map, MapPin, Trophy, Star, Leaf, Trash2, ArrowRight } from 'lucide-react';

export const NeighborhoodsView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-serif">Neighborhood Competitions</h3>
          <p className="text-surface-500">Compete for the title of the Greenest Society or Cleanest Street.</p>
        </div>
        <Button variant="outline" className="text-sm">Register My Society</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-amber-50 border-amber-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
              <Trophy size={20} />
            </div>
            <h4 className="font-bold text-amber-900">Current Leader</h4>
          </div>
          <p className="text-amber-800 font-serif text-xl mb-1">Eco Park Society</p>
          <p className="text-amber-600 text-sm">9,100 EcoPoints earned this month</p>
        </Card>

        <Card className="bg-brand-50 border-brand-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-brand-100 text-brand-600 rounded-lg">
              <Leaf size={20} />
            </div>
            <h4 className="font-bold text-brand-900">Greenest Society</h4>
          </div>
          <p className="text-brand-800 font-serif text-xl mb-1">Green Valley</p>
          <p className="text-brand-600 text-sm">450 trees planted in common areas</p>
        </Card>

        <Card className="bg-blue-50 border-blue-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Trash2 size={20} />
            </div>
            <h4 className="font-bold text-blue-900">Cleanest Street</h4>
          </div>
          <p className="text-blue-800 font-serif text-xl mb-1">Main Street</p>
          <p className="text-blue-600 text-sm">4.8/5 average cleanliness rating</p>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="bg-surface-900 p-6 text-white flex justify-between items-center">
          <div>
            <h4 className="text-xl font-serif">Neighborhood Leaderboard</h4>
            <p className="text-surface-400 text-sm">Updated every 24 hours</p>
          </div>
          <div className="flex gap-2">
            <Badge color="white" className="bg-white/10 text-white border-none">Society</Badge>
            <Badge color="white" className="bg-white/10 text-white border-none opacity-50">Street</Badge>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-50 border-b border-surface-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider">Neighborhood</th>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-center">Trees</th>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-center">Cleanliness</th>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {NEIGHBORHOODS.sort((a, b) => b.score - a.score).map((n, i) => (
                <tr key={n.id} className="hover:bg-surface-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      i === 0 ? 'bg-amber-100 text-amber-700' : 
                      i === 1 ? 'bg-slate-200 text-slate-700' :
                      i === 2 ? 'bg-orange-100 text-orange-700' : 'text-surface-400'
                    }`}>
                      {i + 1}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-surface-100 flex items-center justify-center text-surface-400">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-surface-900">{n.name}</p>
                        <p className="text-[10px] text-surface-400 uppercase font-bold tracking-wider">{n.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center font-medium text-brand-600">{n.treesPlanted}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-1 text-amber-500 font-bold">
                      <Star size={14} fill="currentColor" />
                      {n.cleanlinessRating}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-surface-900">{n.score.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <h4 className="text-xl font-serif mb-4">Upcoming Neighborhood Events</h4>
          <div className="space-y-4">
            {[
              { title: 'Mega Plantation Drive', neighborhood: 'Sunshine Residency', date: 'Mar 22' },
              { title: 'Waste Management Seminar', neighborhood: 'Green Valley', date: 'Mar 25' },
            ].map((event, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-surface-50 rounded-2xl border border-surface-100">
                <div>
                  <p className="font-medium text-surface-900">{event.title}</p>
                  <p className="text-xs text-surface-500">{event.neighborhood} • {event.date}</p>
                </div>
                <Button variant="ghost" className="p-2"><ArrowRight size={18} /></Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col items-center justify-center text-center p-8 bg-brand-600 text-white">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
            <Map size={32} />
          </div>
          <h4 className="text-2xl font-serif mb-2">Neighborhood Map</h4>
          <p className="text-brand-100 text-sm mb-6">View real-time sustainability metrics of all neighborhoods in the city.</p>
          <Button variant="primary" className="bg-white text-brand-600 hover:bg-brand-50 border-none w-full">Open Interactive Map</Button>
        </Card>
      </section>
    </div>
  );
};
