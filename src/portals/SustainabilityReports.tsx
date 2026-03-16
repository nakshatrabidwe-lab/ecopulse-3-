import React from 'react';
import { Card, Button } from '../components/UI';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { FileText, Download, TrendingUp, Filter } from 'lucide-react';

const TREND_DATA = [
  { month: 'Oct', trees: 1200, heroes: 450, adoptions: 300 },
  { month: 'Nov', trees: 1500, heroes: 520, adoptions: 450 },
  { month: 'Dec', trees: 2100, heroes: 680, adoptions: 600 },
  { month: 'Jan', trees: 1800, heroes: 750, adoptions: 550 },
  { month: 'Feb', trees: 2400, heroes: 890, adoptions: 800 },
  { month: 'Mar', trees: 3100, heroes: 1100, adoptions: 950 },
];

const AREA_RANKING = [
  { area: 'South Zone', heroes: 1840, plantation: 4200, participation: '92%', score: 98 },
  { area: 'West Zone', heroes: 1750, plantation: 3800, participation: '88%', score: 94 },
  { area: 'North Zone', heroes: 1250, plantation: 2900, participation: '75%', score: 82 },
  { area: 'East Zone', heroes: 980, plantation: 1550, participation: '62%', score: 70 },
];

export const SustainabilityReports: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h4 className="text-xl font-serif">Sustainability Monitoring & Reporting</h4>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Filter size={16} /> Filter Data
          </Button>
          <Button size="sm" className="flex items-center gap-2">
            <Download size={16} /> Export PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tree Plantation Trends */}
        <Card className="h-[400px] flex flex-col">
          <h5 className="font-serif mb-6">Tree Plantation & Adoption Trends</h5>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Line type="monotone" dataKey="trees" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} name="Trees Planted" />
                <Line type="monotone" dataKey="adoptions" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} name="Tree Adoptions" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Monthly Participation */}
        <Card className="h-[400px] flex flex-col">
          <h5 className="font-serif mb-6">Monthly EcoHero Growth</h5>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="heroes" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="New EcoHeroes" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Area Sustainability Ranking */}
      <section>
        <h5 className="font-serif mb-4">Area Sustainability Ranking</h5>
        <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-surface-50 border-b border-surface-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider">Area / Zone</th>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-center">EcoHeroes</th>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-center">Plantations</th>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-center">Participation</th>
                <th className="px-6 py-4 text-xs font-semibold text-surface-500 uppercase tracking-wider text-right">Sustainability Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {AREA_RANKING.map((area, i) => (
                <tr key={i} className="hover:bg-surface-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      i === 0 ? 'bg-amber-100 text-amber-700' : 
                      i === 1 ? 'bg-surface-200 text-surface-700' : 
                      i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-surface-50 text-surface-500'
                    }`}>
                      {i + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-surface-900">{area.area}</p>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-surface-600">{area.heroes}</td>
                  <td className="px-6 py-4 text-center text-sm text-surface-600">{area.plantation}</td>
                  <td className="px-6 py-4 text-center text-sm text-surface-600">{area.participation}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 bg-surface-100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500" style={{ width: `${area.score}%` }}></div>
                      </div>
                      <span className="text-sm font-bold text-brand-600">{area.score}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Generated Reports List */}
      <section>
        <h5 className="font-serif mb-4">Recent Generated Reports</h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Q1 Sustainability Audit', date: 'Mar 1, 2026', size: '2.4 MB' },
            { title: 'Annual Plantation Impact', date: 'Feb 15, 2026', size: '4.1 MB' },
            { title: 'Waste Management Analysis', date: 'Jan 30, 2026', size: '1.8 MB' },
          ].map((report, i) => (
            <Card key={i} className="flex items-center justify-between p-4 hover:bg-surface-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-surface-100 rounded-lg text-surface-600">
                  <FileText size={20} />
                </div>
                <div>
                  <h6 className="text-sm font-semibold text-surface-900">{report.title}</h6>
                  <p className="text-xs text-surface-500">{report.date} • {report.size}</p>
                </div>
              </div>
              <Download size={16} className="text-surface-400" />
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
