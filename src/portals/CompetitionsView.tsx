import React from 'react';
import { Card, Button, Badge } from '../components/UI';
import { COMPETITIONS } from '../constants';
import { Trophy, Calendar, Users, ArrowRight, Camera, Star } from 'lucide-react';

export const CompetitionsView: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Active Competitions */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <div>
            <h3 className="text-2xl font-serif">Active Competitions</h3>
            <p className="text-surface-500">Participate and win exclusive Eco-Certificates.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COMPETITIONS.map((comp) => (
            <Card key={comp.id} className="p-0 overflow-hidden flex flex-col">
              <div className="h-48 relative">
                <img 
                  src={`https://picsum.photos/seed/${comp.id}/800/400`} 
                  alt={comp.title} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute top-4 left-4">
                  <Badge color={comp.type === 'waste-to-best' ? 'amber' : 'brand'}>
                    {comp.type === 'waste-to-best' ? 'Waste From Best' : 'EcoHero Drive'}
                  </Badge>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="text-xl font-medium text-surface-900 mb-2">{comp.title}</h4>
                <p className="text-surface-600 text-sm mb-6 flex-1">{comp.description}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-surface-100">
                  <div className="flex items-center gap-4 text-xs text-surface-500">
                    <span className="flex items-center gap-1"><Calendar size={14} /> Ends in 10 days</span>
                    <span className="flex items-center gap-1"><Users size={14} /> 1.2k joined</span>
                  </div>
                  <Button variant="primary" className="px-4 py-2 text-sm">Join Now</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Waste From Best Gallery */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-serif">Waste From Best Gallery</h3>
          <Button variant="outline" icon={Camera}>Submit Entry</Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: 'Bottle Planter', user: 'Sarah J.', votes: 124 },
            { title: 'Tire Ottoman', user: 'Mike R.', votes: 89 },
            { title: 'Can Lanterns', user: 'Emma W.', votes: 210 },
            { title: 'Cardboard Desk', user: 'Leo K.', votes: 56 },
          ].map((entry, i) => (
            <div key={i} className="bg-white rounded-2xl border border-surface-200 overflow-hidden group">
              <div className="aspect-square relative">
                <img src={`https://picsum.photos/seed/waste${i}/400`} alt={entry.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-lg shadow-sm flex items-center gap-1 text-xs font-bold text-amber-600">
                  <Star size={12} fill="currentColor" /> {entry.votes}
                </div>
              </div>
              <div className="p-3">
                <p className="font-medium text-surface-900 text-sm truncate">{entry.title}</p>
                <p className="text-xs text-surface-500">by {entry.user}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hall of Fame / Certificates */}
      <section>
        <h3 className="text-2xl font-serif mb-6">Hall of Fame</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Top Plantation Hero', user: 'Alice Green', date: 'Feb 2026' },
            { title: 'Waste to Best Winner', user: 'Emma W.', date: 'Jan 2026' },
            { title: 'Community Leader', user: 'Bob Planter', date: 'Dec 2025' },
          ].map((cert, i) => (
            <Card key={i} className="bg-surface-100/50 border-2 border-brand-100 flex flex-col items-center text-center p-8">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-brand-600 mb-4 shadow-sm relative">
                <Trophy size={40} />
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-amber-400 rounded-full border-4 border-white flex items-center justify-center text-white">
                  <Star size={14} fill="currentColor" />
                </div>
              </div>
              <h5 className="font-serif text-lg text-surface-900">{cert.title}</h5>
              <p className="text-brand-600 font-bold text-sm mb-1">{cert.user}</p>
              <p className="text-surface-400 text-xs">{cert.date}</p>
              <div className="mt-6 pt-4 border-t border-brand-100 w-full">
                <button className="text-xs font-semibold text-brand-700 hover:underline">View Digital Certificate</button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
