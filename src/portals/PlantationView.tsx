import React, { useState } from 'react';
import { Card, Button, Badge } from '../components/UI';
import { Leaf, Camera, Trophy, History, Sprout, Heart, MapPin, Plus, Upload, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PLANTATION_UPDATES } from '../constants';

export const PlantationView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'my-trees' | 'leaderboard' | 'adoption'>('my-trees');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-serif">Plantation Program</h3>
          <p className="text-surface-500">Track your trees, adopt new ones, and climb the leaderboard.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={Camera}>Upload Update</Button>
          <Button icon={Plus}>Plant a Tree</Button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-surface-100 pb-px">
        {[
          { id: 'my-trees', label: 'My Trees', icon: Leaf },
          { id: 'adoption', label: 'Adopt a Tree', icon: Heart },
          { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all relative ${
              activeTab === tab.id ? 'text-brand-600' : 'text-surface-500 hover:text-surface-700'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
            {activeTab === tab.id && (
              <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600" />
            )}
          </button>
        ))}
      </div>

      {activeTab === 'my-trees' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-brand-50 border-brand-100">
              <p className="text-brand-600 text-xs font-bold uppercase tracking-wider mb-1">Total Planted</p>
              <h4 className="text-4xl font-serif text-brand-900">12</h4>
              <p className="text-brand-700/60 text-sm mt-2">Trees contributing to city canopy</p>
            </Card>
            <Card className="bg-emerald-50 border-emerald-100">
              <p className="text-emerald-600 text-xs font-bold uppercase tracking-wider mb-1">CO2 Absorbed</p>
              <h4 className="text-4xl font-serif text-emerald-900">264 <span className="text-lg">kg/yr</span></h4>
              <p className="text-emerald-700/60 text-sm mt-2">Estimated annual absorption</p>
            </Card>
            <Card className="bg-amber-50 border-amber-100">
              <p className="text-amber-600 text-xs font-bold uppercase tracking-wider mb-1">Growth Updates</p>
              <h4 className="text-4xl font-serif text-amber-900">48</h4>
              <p className="text-amber-700/60 text-sm mt-2">Shared with the community</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <h4 className="text-lg font-serif mb-4">Recent Updates</h4>
              <div className="space-y-4">
                {PLANTATION_UPDATES.map((update) => (
                  <div key={update.id} className="flex gap-4 p-3 rounded-2xl hover:bg-surface-50 transition-colors">
                    <img src={update.imageUrl} alt="Tree" className="w-20 h-20 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-surface-900">{update.treeName}</p>
                      <p className="text-xs text-surface-500 mb-2">{new Date(update.timestamp).toLocaleDateString()}</p>
                      <Badge color="brand" className="text-[10px]">{update.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h4 className="text-lg font-serif mb-4 flex items-center gap-2">
                <History size={18} className="text-blue-500" />
                Milestones
              </h4>
              <div className="space-y-6">
                {[
                  { label: 'First Sapling', date: 'Jan 15, 2026', completed: true },
                  { label: '10 Trees Planted', date: 'Feb 28, 2026', completed: true },
                  { label: '50 Growth Updates', progress: 96, completed: false },
                  { label: 'Green Guardian Title', progress: 40, completed: false },
                ].map((m, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className={`text-sm font-medium ${m.completed ? 'text-surface-900' : 'text-surface-500'}`}>{m.label}</span>
                      {m.completed ? (
                        <Badge color="brand">Completed</Badge>
                      ) : (
                        <span className="text-xs text-surface-400">{m.progress}%</span>
                      )}
                    </div>
                    {!m.completed && (
                      <div className="w-full bg-surface-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-brand-500 h-full" style={{ width: `${m.progress}%` }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}

      {activeTab === 'adoption' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: 't1', name: 'Neem Tree', location: 'Central Park, Sector 4', age: '2 years', health: 'Excellent', imageUrl: 'https://picsum.photos/seed/tree1/400' },
              { id: 't2', name: 'Banyan Tree', location: 'Riverside Drive', age: '5 years', health: 'Good', imageUrl: 'https://picsum.photos/seed/tree2/400' },
              { id: 't3', name: 'Mango Tree', location: 'Community Garden', age: '1 year', health: 'Excellent', imageUrl: 'https://picsum.photos/seed/tree3/400' },
            ].map((tree) => (
              <Card key={tree.id} className="p-0 overflow-hidden group">
                <div className="h-40 relative">
                  <img src={tree.imageUrl} alt={tree.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute top-4 right-4">
                    <Badge color="white" className="bg-white/20 text-white backdrop-blur-md border-none">Available</Badge>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-bold text-surface-900">{tree.name}</h4>
                  <p className="text-xs text-surface-500 flex items-center gap-1 mt-1">
                    <MapPin size={12} /> {tree.location}
                  </p>
                  <div className="grid grid-cols-2 gap-4 mt-4 py-3 border-y border-surface-100">
                    <div>
                      <p className="text-[10px] text-surface-400 uppercase font-bold">Age</p>
                      <p className="text-sm font-medium">{tree.age}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-surface-400 uppercase font-bold">Health</p>
                      <p className="text-sm font-medium text-brand-600">{tree.health}</p>
                    </div>
                  </div>
                  <Button variant="primary" className="w-full mt-4">Adopt This Tree</Button>
                </div>
              </Card>
            ))}
          </div>
          <Card className="bg-surface-50 border-dashed border-2 border-surface-200 flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-surface-300 mb-4">
              <Plus size={32} />
            </div>
            <h4 className="text-lg font-serif text-surface-900">Adopted a tree offline?</h4>
            <p className="text-sm text-surface-500 max-w-xs mt-1">Register your adopted tree here to start tracking its growth and earning EcoPoints.</p>
            <Button variant="outline" className="mt-6">Register Adopted Tree</Button>
          </Card>
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <Card className="p-0 overflow-hidden">
          <div className="bg-brand-600 p-6 text-white">
            <h4 className="text-xl font-serif">Plantation Leaderboard</h4>
            <p className="text-brand-100 text-sm">Top contributors to the city's green cover</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-50 border-b border-surface-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider">Rank</th>
                  <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider">EcoHero</th>
                  <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-center">Trees</th>
                  <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-center">Updates</th>
                  <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {[
                  { name: 'Sarah Green', avatar: 'https://i.pravatar.cc/150?u=sarah', trees: 45, updates: 124, points: 8500 },
                  { name: 'David Eco', avatar: 'https://i.pravatar.cc/150?u=david', trees: 38, updates: 98, points: 7200 },
                  { name: 'Elena Root', avatar: 'https://i.pravatar.cc/150?u=elena', trees: 32, updates: 85, points: 6400 },
                  { name: 'Mark Leaf', avatar: 'https://i.pravatar.cc/150?u=mark', trees: 28, updates: 72, points: 5800 },
                ].map((user, i) => (
                  <tr key={i} className="hover:bg-surface-50 transition-colors">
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
                        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
                        <span className="font-medium text-surface-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-brand-600">{user.trees}</td>
                    <td className="px-6 py-4 text-center text-surface-500">{user.updates}</td>
                    <td className="px-6 py-4 text-right font-bold text-surface-900">{user.points.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};
