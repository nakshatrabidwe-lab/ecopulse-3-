import React from 'react';
import { Card, Button, Badge } from '../components/UI';
import { ECO_ACTIONS } from '../constants';
import { Trophy, TrendingUp, Leaf, MapPin, Star, Activity, Zap, Recycle, Bus, Bike, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const CitizenDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="eco-gradient text-white border-none">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/20 rounded-lg">
              <Star size={24} />
            </div>
            <Badge color="white" className="bg-white/20 text-white border-none">Green Champion</Badge>
          </div>
          <p className="text-white/80 text-sm mb-1">Eco Score</p>
          <h3 className="text-4xl font-bold mb-4">8,540</h3>
          <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '85%' }}
              className="bg-white h-full"
            />
          </div>
          <p className="text-xs mt-2 text-white/70">1,460 pts to Climate Leader</p>
        </Card>

        <Card>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-brand-50 text-brand-600 rounded-lg">
              <TrendingUp size={24} />
            </div>
          </div>
          <p className="text-surface-500 text-sm mb-1">Carbon Saved</p>
          <h3 className="text-4xl font-bold text-surface-900">142.5 <span className="text-lg font-normal text-surface-400">kg</span></h3>
          <p className="text-xs mt-2 text-brand-600 font-medium flex items-center gap-1">
            <TrendingUp size={12} /> +12% from last month
          </p>
        </Card>

        <Card>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Trophy size={24} />
            </div>
          </div>
          <p className="text-surface-500 text-sm mb-1">EcoPoints</p>
          <h3 className="text-4xl font-bold text-surface-900">2,450</h3>
          <p className="text-xs mt-2 text-amber-600 font-medium">Redeemable for coupons</p>
        </Card>

        <Card>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Activity size={24} />
            </div>
          </div>
          <p className="text-surface-500 text-sm mb-1">Active Streak</p>
          <h3 className="text-4xl font-bold text-surface-900">8 <span className="text-lg font-normal text-surface-400">days</span></h3>
          <p className="text-xs mt-2 text-surface-500">Keep it up, EcoHero!</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Log / Green Transport */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-serif">Quick Log</h4>
            <Button variant="ghost" className="text-sm">View All</Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Walked/Cycled', icon: Bike, points: 10, color: 'text-brand-600', bg: 'bg-brand-50' },
              { label: 'Public Transport', icon: Bus, points: 5, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Recycled Waste', icon: Recycle, points: 15, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Saved Energy', icon: Zap, points: 5, color: 'text-amber-600', bg: 'bg-amber-50' },
            ].map((action, i) => (
              <Card key={i} onClick={() => {}} className="p-4 flex items-center gap-4 hover:border-brand-500 transition-all cursor-pointer group">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${action.bg} ${action.color}`}>
                  <action.icon size={24} />
                </div>
                <div>
                  <p className="font-medium text-surface-900 text-sm">{action.label}</p>
                  <p className="text-xs text-brand-600">+{action.points} pts</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Eco Habit Tracker */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-serif">Eco Habit Tracker</h4>
            <Badge color="brand">Current Streak: 8 Days</Badge>
          </div>
          <Card className="p-6">
            <div className="grid grid-cols-7 gap-2 mb-6">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                <div key={i} className="text-center space-y-2">
                  <p className="text-[10px] font-bold text-surface-400 uppercase">{day}</p>
                  <div className={`w-full aspect-square rounded-lg flex items-center justify-center transition-all ${
                    i < 6 ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20' : 'bg-surface-100 text-surface-300'
                  }`}>
                    {i < 6 ? <CheckCircle2 size={16} /> : <div className="w-1.5 h-1.5 rounded-full bg-surface-300"></div>}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between p-4 bg-brand-50 rounded-2xl border border-brand-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-900">Daily Mission</p>
                  <p className="text-xs text-brand-700">Turn off lights when leaving a room</p>
                </div>
              </div>
              <Button size="sm" className="bg-brand-600 hover:bg-brand-700 text-white border-none">Complete</Button>
            </div>
          </Card>
        </section>

        {/* Local Initiatives */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-serif">City Initiatives</h4>
            <Button variant="ghost" className="text-sm">Explore Map</Button>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Community Tree Planting', location: 'Central Park', date: 'Sat, 20 Mar', participants: 42 },
              { title: 'Zero Waste Workshop', location: 'Library Hall', date: 'Wed, 24 Mar', participants: 15 },
            ].map((init, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-surface-200">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={`https://picsum.photos/seed/eco${i}/200`} alt="Event" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className="font-medium text-surface-900 truncate">{init.title}</h5>
                  <div className="flex items-center gap-3 text-xs text-surface-500 mt-1">
                    <span className="flex items-center gap-1"><MapPin size={12} /> {init.location}</span>
                    <span>{init.date}</span>
                  </div>
                </div>
                <Button variant="outline" className="px-3 py-2 text-xs">Join</Button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recent Activity Timeline */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-xl font-serif">Green Activity Timeline</h4>
          <Button variant="ghost" className="text-sm">View Full History</Button>
        </div>
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-500 before:via-surface-200 before:to-transparent">
          {[
            { action: 'Used Public Transport', time: '2 hours ago', impact: '2.5kg CO2 saved', points: 50, icon: Bus, color: 'bg-blue-500' },
            { action: 'Reported Water Leak', time: 'Yesterday', impact: 'Pending Verification', points: 0, icon: AlertTriangle, color: 'bg-amber-500' },
            { action: 'Composted Waste', time: '2 days ago', impact: '0.8kg CO2 saved', points: 30, icon: Recycle, color: 'bg-emerald-500' },
            { action: 'Planted a Sapling', time: '3 days ago', impact: '1.2kg CO2 saved', points: 100, icon: Leaf, color: 'bg-brand-500' },
          ].map((item, i) => (
            <div key={i} className="relative flex items-center justify-between pl-12">
              <div className={`absolute left-0 w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg ${item.color}`}>
                <item.icon size={20} />
              </div>
              <div className="flex-1 bg-white p-4 rounded-2xl border border-surface-200 flex items-center justify-between hover:shadow-md transition-shadow">
                <div>
                  <p className="font-medium text-surface-900">{item.action}</p>
                  <p className="text-xs text-surface-500">{item.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-brand-600">+{item.points} pts</p>
                  <p className="text-xs text-surface-400">{item.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
