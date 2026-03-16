import React from 'react';
import { Card, Badge } from '../components/UI';
import { SUSTAINABILITY_BUDGET } from '../constants';
import { Wallet, PieChart, TrendingUp, DollarSign } from 'lucide-react';

export const BudgetAllocation: React.FC = () => {
  const totalAllocated = SUSTAINABILITY_BUDGET.reduce((acc, b) => acc + b.allocated, 0);
  const totalSpent = SUSTAINABILITY_BUDGET.reduce((acc, b) => acc + b.spent, 0);
  const utilization = (totalSpent / totalAllocated) * 100;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-brand-600 text-white border-none">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/20 rounded-lg">
              <Wallet size={24} />
            </div>
            <Badge color="white" className="bg-white/20 text-white border-none">FY 2025-26</Badge>
          </div>
          <p className="text-white/80 text-sm mb-1">Total Sustainability Budget</p>
          <h3 className="text-3xl font-bold">${(totalAllocated / 1000000).toFixed(1)}M</h3>
        </Card>
        <Card>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <TrendingUp size={24} />
            </div>
          </div>
          <p className="text-surface-500 text-sm mb-1">Total Spent</p>
          <h3 className="text-3xl font-bold text-surface-900">${(totalSpent / 1000).toFixed(0)}K</h3>
          <p className="text-xs mt-2 text-surface-500">{utilization.toFixed(1)}% Utilization</p>
        </Card>
        <Card>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <PieChart size={24} />
            </div>
          </div>
          <p className="text-surface-500 text-sm mb-1">Remaining Balance</p>
          <h3 className="text-3xl font-bold text-surface-900">${((totalAllocated - totalSpent) / 1000).toFixed(0)}K</h3>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-0 overflow-hidden">
          <div className="p-6 border-b border-surface-100">
            <h4 className="text-lg font-bold">Budget by Category</h4>
          </div>
          <div className="p-6 space-y-6">
            {SUSTAINABILITY_BUDGET.map((budget) => {
              const percent = (budget.spent / budget.allocated) * 100;
              return (
                <div key={budget.id} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-surface-900">{budget.category}</span>
                    <span className="text-surface-500">${budget.spent.toLocaleString()} / ${budget.allocated.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2 bg-surface-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${percent > 90 ? 'bg-red-500' : percent > 70 ? 'bg-amber-500' : 'bg-brand-500'}`} 
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <h4 className="text-lg font-bold mb-6">Recent Disbursements</h4>
          <div className="space-y-4">
            {[
              { title: 'Tree Sapling Procurement', amount: 45000, date: '2026-03-10', vendor: 'EcoPlant Nursery' },
              { title: 'Solar Panel Maintenance', amount: 12000, date: '2026-03-08', vendor: 'SolarTech Systems' },
              { title: 'Waste Collection Fleet Fuel', amount: 28000, date: '2026-03-05', vendor: 'GreenCycle Solutions' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-surface-50 rounded-xl border border-surface-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg text-brand-600">
                    <DollarSign size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-surface-900">{item.title}</p>
                    <p className="text-xs text-surface-500">{item.vendor} • {item.date}</p>
                  </div>
                </div>
                <p className="font-bold text-surface-900">${item.amount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
