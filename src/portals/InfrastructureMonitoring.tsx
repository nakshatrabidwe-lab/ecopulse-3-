import React from 'react';
import { Card, Badge } from '../components/UI';
import { INFRASTRUCTURE_ASSETS } from '../constants';
import { Zap, Battery, Trash2, Building2, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

export const InfrastructureMonitoring: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'solar': return <Zap className="text-amber-500" />;
      case 'ev_charger': return <Battery className="text-blue-500" />;
      case 'waste_plant': return <Trash2 className="text-emerald-500" />;
      case 'green_building': return <Building2 className="text-purple-500" />;
      default: return <Building2 />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge color="brand">Active</Badge>;
      case 'maintenance': return <Badge color="amber">Maintenance</Badge>;
      case 'offline': return <Badge color="red">Offline</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-brand-50 text-brand-600 rounded-xl">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm text-surface-500">Operational Assets</p>
            <h4 className="text-2xl font-bold">24 / 28</h4>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-surface-500">Maintenance Due</p>
            <h4 className="text-2xl font-bold">4</h4>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Zap size={24} />
          </div>
          <div>
            <p className="text-sm text-surface-500">Energy Generated</p>
            <h4 className="text-2xl font-bold">142 MWh</h4>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="p-6 border-b border-surface-100">
          <h3 className="text-xl font-serif">City Green Infrastructure</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-50 text-xs font-bold text-surface-400 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Asset Name</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Efficiency</th>
                <th className="px-6 py-4">Last Maintenance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {INFRASTRUCTURE_ASSETS.map((asset) => (
                <tr key={asset.id} className="hover:bg-surface-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-surface-900">{asset.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getIcon(asset.type)}
                      <span className="capitalize">{asset.type.replace('_', ' ')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-surface-600">{asset.location}</td>
                  <td className="px-6 py-4">{getStatusBadge(asset.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 w-16 h-1.5 bg-surface-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${asset.efficiency > 85 ? 'bg-brand-500' : 'bg-amber-500'}`} 
                          style={{ width: `${asset.efficiency}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold">{asset.efficiency}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-surface-500 text-sm">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      {new Date(asset.lastMaintenance).toLocaleDateString()}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
