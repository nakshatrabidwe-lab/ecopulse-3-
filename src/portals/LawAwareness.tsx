import React from 'react';
import { Card, Badge, Button } from '../components/UI';
import { ENVIRONMENTAL_POLICIES } from '../constants';
import { ShieldCheck, Info, ExternalLink, Megaphone } from 'lucide-react';

export const LawAwareness: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Policies List */}
        <div className="lg:col-span-2 space-y-6">
          <h4 className="text-xl font-serif">Environmental Policies & Laws</h4>
          <div className="space-y-4">
            {ENVIRONMENTAL_POLICIES.map((policy) => (
              <Card key={policy.id} className="hover:border-brand-200 transition-colors cursor-pointer">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-brand-50 rounded-xl text-brand-600">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h5 className="font-serif text-lg text-surface-900">{policy.title}</h5>
                      <p className="text-sm text-surface-500">Category: {policy.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge color={policy.status === 'Active' ? 'brand' : 'amber'}>
                      {policy.status}
                    </Badge>
                    <button className="p-2 text-surface-400 hover:text-brand-600">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Campaigns & Awareness */}
        <div className="space-y-6">
          <h4 className="text-xl font-serif">Active Campaigns</h4>
          <Card className="bg-emerald-900 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Megaphone size={20} className="text-emerald-400" />
              <span className="font-bold uppercase tracking-wider text-xs">Live Campaign</span>
            </div>
            <h5 className="text-xl font-serif mb-2">#GreenCity2026</h5>
            <p className="text-emerald-100 text-sm mb-6">
              Encouraging citizens to plant at least one tree this monsoon season.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-xs">
                <span>Goal: 50,000 Trees</span>
                <span>72% Reached</span>
              </div>
              <div className="w-full h-2 bg-emerald-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 w-[72%]"></div>
              </div>
            </div>
            <Button className="w-full bg-white text-emerald-900 hover:bg-emerald-50">
              Manage Campaign
            </Button>
          </Card>

          <Card>
            <h5 className="font-serif mb-4 flex items-center gap-2">
              <Info size={18} className="text-blue-500" />
              Awareness Tips
            </h5>
            <ul className="space-y-3 text-sm text-surface-600">
              <li className="flex gap-2">
                <span className="text-brand-600 font-bold">•</span>
                Proper segregation of wet and dry waste is mandatory.
              </li>
              <li className="flex gap-2">
                <span className="text-brand-600 font-bold">•</span>
                Rainwater harvesting systems get 5% property tax rebate.
              </li>
              <li className="flex gap-2">
                <span className="text-brand-600 font-bold">•</span>
                Illegal tree cutting attracts a fine of up to $5,000.
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};
