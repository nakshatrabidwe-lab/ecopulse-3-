import React from 'react';
import { Card, Button, Badge } from '../components/UI';
import { MISSIONS } from '../constants';
import { Clock, CheckCircle2, ArrowRight } from 'lucide-react';

export const MissionsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-serif">Weekly Missions</h3>
          <p className="text-surface-500">Complete these tasks to earn massive EcoPoints.</p>
        </div>
        <Badge color="amber">New Missions in 2 days</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MISSIONS.map((mission) => (
          <Card key={mission.id} className="flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-brand-50 text-brand-600 rounded-xl">
                <CheckCircle2 size={24} />
              </div>
              <div className="text-right">
                <p className="text-xs text-surface-400 uppercase font-bold tracking-wider">Reward</p>
                <p className="text-xl font-bold text-brand-600">+{mission.points} pts</p>
              </div>
            </div>
            
            <h4 className="text-xl font-medium text-surface-900 mb-2">{mission.title}</h4>
            <p className="text-surface-600 mb-6 flex-1">{mission.description}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-surface-100">
              <div className="flex items-center gap-2 text-sm text-surface-500">
                <Clock size={16} />
                <span>Ends in {Math.ceil((mission.deadline - Date.now()) / 86400000)} days</span>
              </div>
              <Button variant="primary" className="px-4 py-2 text-sm">Start Mission</Button>
            </div>
          </Card>
        ))}
      </div>

      <section className="mt-12">
        <h4 className="text-xl font-serif mb-4">Completed Missions</h4>
        <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          {[
            { title: 'Switch to LED', date: 'Mar 10, 2026', points: 150 },
            { title: 'No Meat Monday', date: 'Mar 08, 2026', points: 100 },
          ].map((m, i) => (
            <div key={i} className="flex items-center justify-between p-4 border-b border-surface-100 last:border-none bg-surface-50/50">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="font-medium text-surface-900">{m.title}</p>
                  <p className="text-xs text-surface-500">Completed on {m.date}</p>
                </div>
              </div>
              <p className="text-sm font-bold text-brand-600">+{m.points} pts</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
