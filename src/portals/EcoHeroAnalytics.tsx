import React from 'react';
import { Card } from '../components/UI';
import { ECOHERO_BY_AREA } from '../constants';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Users, MapPin } from 'lucide-react';

export const EcoHeroAnalytics: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Distribution Chart */}
        <Card className="lg:col-span-2 h-[500px] flex flex-col">
          <h4 className="text-xl font-serif mb-6">EcoHero Distribution by Zone</h4>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ECOHERO_BY_AREA}
                  cx="50%"
                  cy="50%"
                  innerRadius={100}
                  outerRadius={140}
                  paddingAngle={5}
                  dataKey="count"
                  nameKey="area"
                >
                  {ECOHERO_BY_AREA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Area Stats List */}
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
                <Users size={20} />
              </div>
              <h4 className="font-serif">Zone Breakdown</h4>
            </div>
            <div className="space-y-4">
              {ECOHERO_BY_AREA.map((zone, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-surface-50">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: zone.color }}></div>
                    <span className="text-sm font-medium text-surface-700">{zone.area}</span>
                  </div>
                  <span className="text-sm font-bold text-surface-900">{zone.count}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-brand-600 text-white">
            <h4 className="text-lg font-serif mb-2">Top Performing Zone</h4>
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={18} />
              <span className="text-2xl font-bold">South Zone</span>
            </div>
            <p className="text-brand-100 text-sm">
              South Zone has seen a 24% increase in EcoHero registrations this quarter.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
