import React, { useState } from 'react';
import { Card, Badge, Button } from '../components/UI';
import { BADGES, CHALLENGES, LEADERBOARD_CITY, LEADERBOARD_AREA, ECO_LEVELS } from '../constants';
import { 
  Trophy, 
  Medal, 
  Target, 
  Users, 
  MapPin, 
  Globe, 
  ChevronRight, 
  Star,
  Sprout,
  Recycle,
  Bus,
  Shield,
  Crown,
  TrendingUp
} from 'lucide-react';
import { motion } from 'motion/react';

export const GamificationView: React.FC = () => {
  const [leaderboardTab, setLeaderboardTab] = useState<'city' | 'area' | 'group'>('city');

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sprout': return <Sprout size={24} />;
      case 'Recycle': return <Recycle size={24} />;
      case 'Bus': return <Bus size={24} />;
      case 'Users': return <Users size={24} />;
      default: return <Star size={24} />;
    }
  };

  const getLevelIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return <Shield size={16} />;
      case 'Trophy': return <Trophy size={16} />;
      case 'Crown': return <Crown size={16} />;
      default: return <Sprout size={16} />;
    }
  };

  return (
    <div className="space-y-10 pb-12">
      {/* Progression Header */}
      <section>
        <Card className="bg-brand-900 text-white overflow-hidden relative">
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <Badge color="brand" className="bg-brand-500/20 text-brand-200 border-brand-500/30 mb-2">
                  Current Status
                </Badge>
                <h3 className="text-4xl font-serif mb-2">Green Champion</h3>
                <p className="text-brand-200">You are in the top 5% of citizens this month!</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-brand-300 uppercase font-bold tracking-wider mb-1">Total Points</p>
                <p className="text-5xl font-bold">8,540</p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between text-sm">
                <span>Progress to <span className="text-amber-400 font-bold">Climate Leader</span></span>
                <span>1,460 points to go</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '85%' }}
                  className="h-full bg-brand-400"
                />
              </div>
              <div className="flex justify-between text-[10px] text-brand-300 uppercase font-bold tracking-widest">
                <span>Green Champion</span>
                <span>Climate Leader</span>
              </div>
            </div>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl"></div>
        </Card>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Challenges & Badges */}
        <div className="lg:col-span-2 space-y-10">
          {/* Weekly & Monthly Challenges */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-2xl font-serif flex items-center gap-2">
                <Target className="text-brand-600" />
                Active Challenges
              </h4>
              <div className="flex gap-2">
                <Badge color="brand">Weekly</Badge>
                <Badge color="blue">Monthly</Badge>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CHALLENGES.map((challenge) => (
                <Card key={challenge.id} className="hover:border-brand-200 transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-surface-50 rounded-lg text-surface-600 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                      {challenge.category === 'transport' && <Bus size={20} />}
                      {challenge.category === 'plantation' && <Sprout size={20} />}
                      {challenge.category === 'waste' && <Recycle size={20} />}
                    </div>
                    <Badge color={challenge.type === 'weekly' ? 'brand' : 'blue'}>
                      {challenge.points} pts
                    </Badge>
                  </div>
                  <h5 className="font-bold text-surface-900 mb-1">{challenge.title}</h5>
                  <p className="text-xs text-surface-500 mb-4 line-clamp-2">{challenge.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold text-surface-400">
                      <span>{challenge.progress} / {challenge.target} {challenge.unit}</span>
                      <span>{Math.round((challenge.progress / challenge.target) * 100)}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${challenge.type === 'weekly' ? 'bg-brand-500' : 'bg-blue-500'}`}
                        style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Achievement Badges */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-2xl font-serif flex items-center gap-2">
                <Medal className="text-amber-500" />
                Achievement Badges
              </h4>
              <button className="text-brand-600 text-sm font-semibold flex items-center gap-1">
                View All <ChevronRight size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {BADGES.map((badge) => (
                <Card 
                  key={badge.id} 
                  className={`text-center p-6 flex flex-col items-center gap-3 transition-all ${
                    badge.unlockedAt ? 'bg-white border-brand-100 shadow-sm' : 'bg-surface-50 border-transparent opacity-50 grayscale'
                  }`}
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    badge.unlockedAt ? 'bg-brand-50 text-brand-600' : 'bg-surface-200 text-surface-400'
                  }`}>
                    {getBadgeIcon(badge.icon)}
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-surface-900">{badge.name}</h6>
                    <p className="text-[10px] text-surface-500 mt-1">{badge.description}</p>
                  </div>
                  {badge.unlockedAt && (
                    <div className="mt-2 text-[10px] bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full font-bold">
                      Unlocked
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Leaderboards */}
        <div className="space-y-8">
          <section>
            <div className="flex items-center gap-2 mb-6">
              <Trophy className="text-amber-500" />
              <h4 className="text-2xl font-serif">Leaderboards</h4>
            </div>
            
            <Card className="p-0 overflow-hidden">
              <div className="flex border-b border-surface-100">
                {(['city', 'area', 'group'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setLeaderboardTab(tab)}
                    className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-all ${
                      leaderboardTab === tab 
                        ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50/30' 
                        : 'text-surface-400 hover:text-surface-600'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-4 space-y-4">
                {(leaderboardTab === 'city' ? LEADERBOARD_CITY : LEADERBOARD_AREA).map((entry, i) => (
                  <div 
                    key={entry.id} 
                    className={`flex items-center gap-4 p-3 rounded-2xl transition-all ${
                      entry.id === 'u1' ? 'bg-brand-50 border border-brand-100' : 'hover:bg-surface-50'
                    }`}
                  >
                    <div className="w-8 text-center font-bold text-surface-400">
                      {i === 0 ? <Crown size={20} className="text-amber-500 mx-auto" /> : i + 1}
                    </div>
                    <img 
                      src={entry.avatar} 
                      alt={entry.name} 
                      className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h6 className="text-sm font-bold text-surface-900 truncate flex items-center gap-1">
                        {entry.name}
                        {entry.id === 'u1' && <Badge color="brand" className="text-[8px] py-0 px-1">You</Badge>}
                      </h6>
                      <div className="flex items-center gap-1 text-[10px] text-surface-500">
                        {getLevelIcon(ECO_LEVELS.find(l => l.name === entry.level)?.icon || '')}
                        <span>{entry.level}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-surface-900">{entry.points.toLocaleString()}</p>
                      <p className="text-[10px] text-surface-400 uppercase font-bold">Points</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-surface-50 border-t border-surface-100">
                <Button variant="outline" className="w-full text-xs py-2">
                  View Full Leaderboard
                </Button>
              </div>
            </Card>
          </section>

          {/* Scoring Logic Info */}
          <Card className="bg-surface-900 text-white">
            <h5 className="font-serif text-lg mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-brand-400" />
              Scoring Logic
            </h5>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-surface-400">Plant a Tree</span>
                <span className="text-brand-400 font-bold">+100 pts</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-surface-400">Green Commute</span>
                <span className="text-brand-400 font-bold">+50 pts</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-surface-400">Waste Report</span>
                <span className="text-brand-400 font-bold">+30 pts</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-surface-400">Daily Mission</span>
                <span className="text-brand-400 font-bold">+20 pts</span>
              </div>
              <p className="text-[10px] text-surface-500 mt-4 italic">
                * Points contribute to your Eco Level and can be redeemed in the Reward Store.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
