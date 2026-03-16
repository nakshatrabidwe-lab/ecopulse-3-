import React from 'react';
import { Card } from '../components/UI';
import { ADMIN_DASHBOARD_STATS } from '../constants';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Leaf, Users, Trophy, Activity, TrendingUp } from 'lucide-react';

const MOCK_CHART_DATA = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

export const AdminAnalytics: React.FC = () => {
  const getIcon = (label: string) => {
    switch (label) {
      case 'Trees Planted': return <Leaf className="text-brand-600" />;
      case 'Active EcoHeroes': return <Users className="text-blue-600" />;
      case 'Competitions Completed': return <Trophy className="text-amber-500" />;
      case 'Missions Completed': return <Activity className="text-emerald-600" />;
      default: return <Activity />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Environmental Activity Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {ADMIN_DASHBOARD_STATS.map((stat, i) => (
          <Card key={i} className="flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-surface-50 rounded-lg">
                {getIcon(stat.label)}
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend === 'up' ? 'text-brand-600' : 'text-red-600'}`}>
                {stat.change}
              </div>
            </div>
            <div>
              <p className="text-surface-500 text-sm mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold text-surface-900">{stat.value}</h3>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Participation Trends */}
        <Card className="h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-xl font-serif">Participation Trends</h4>
            <div className="flex items-center gap-2 text-xs text-surface-400">
              <TrendingUp size={14} />
              +15% overall growth
            </div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Activity Breakdown */}
        <Card className="h-[400px] flex flex-col">
          <h4 className="text-xl font-serif mb-6">Activity Breakdown</h4>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Plantation', value: 450 },
                { name: 'Waste Mgmt', value: 320 },
                { name: 'Cleanliness', value: 280 },
                { name: 'Awareness', value: 150 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
