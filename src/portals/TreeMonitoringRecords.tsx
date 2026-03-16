import React from 'react';
import { Card, Badge } from '../components/UI';
import { PLANTATION_RECORDS } from '../constants';
import { Calendar, MapPin, User, ChevronRight } from 'lucide-react';

export const TreeMonitoringRecords: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h4 className="text-xl font-serif">Citizen Plantation Records</h4>
        <div className="flex gap-2">
          <Badge color="brand">Total: 12,450 Trees</Badge>
          <Badge color="blue">Verified: 98%</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PLANTATION_RECORDS.map((record) => (
          <Card key={record.id} className="overflow-hidden p-0">
            <div className="flex flex-col md:flex-row h-full">
              <div className="w-full md:w-48 h-48 md:h-auto relative">
                <img 
                  src={record.image} 
                  alt="Tree" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h5 className="font-serif text-lg text-surface-900">{record.location}</h5>
                    <div className="flex items-center gap-2 text-xs text-surface-500 mt-1">
                      <User size={12} />
                      <span>Planted by {record.citizen}</span>
                    </div>
                  </div>
                  <Badge color="brand">Healthy</Badge>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-surface-600">
                    <Calendar size={14} />
                    <span>Planted on {record.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-surface-600">
                    <MapPin size={14} />
                    <span>Zone: Central</span>
                  </div>
                </div>

                <div className="mt-auto">
                  <p className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-2">Growth Updates</p>
                  <div className="flex flex-wrap gap-2">
                    {record.updates.map((update, i) => (
                      <span key={i} className="text-[10px] bg-surface-100 text-surface-600 px-2 py-1 rounded-full">
                        {update}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="mt-6 flex items-center gap-1 text-brand-600 text-sm font-semibold hover:gap-2 transition-all">
                  View Full History <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
