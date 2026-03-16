import React, { useState } from 'react';
import { Card, Badge, Button } from '../components/UI';
import { WASTE_REPORTS } from '../constants';
import { AlertTriangle, CheckCircle2, Clock, MapPin, User, Eye } from 'lucide-react';

export const ComplaintManagement: React.FC = () => {
  const [reports, setReports] = useState(WASTE_REPORTS);

  const resolveReport = (id: string) => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, status: 'resolved' } : r));
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h4 className="text-xl font-serif">Environmental Complaints & Waste Reports</h4>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <span className="text-sm text-surface-600">Pending</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-brand-600"></div>
            <span className="text-sm text-surface-600">Resolved</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {reports.map((report) => (
          <Card key={report.id} className="hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="w-full lg:w-64 h-48 rounded-xl overflow-hidden shrink-0">
                <img 
                  src={report.image} 
                  alt="Issue" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="text-xl font-serif text-surface-900">{report.issue}</h5>
                    <div className="flex items-center gap-2 text-sm text-surface-500 mt-1">
                      <MapPin size={14} />
                      <span>{report.location}</span>
                    </div>
                  </div>
                  <Badge color={report.status === 'resolved' ? 'brand' : 'amber'}>
                    {report.status}
                  </Badge>
                </div>

                <p className="text-surface-600 text-sm">
                  Reported by <span className="font-semibold">{report.citizen}</span> on {report.date}. 
                  The citizen reported a significant accumulation of waste that needs immediate attention from the municipal cleaning crew.
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-surface-100">
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Eye size={16} /> View Details
                  </Button>
                  {report.status === 'pending' && (
                    <Button 
                      size="sm" 
                      className="flex items-center gap-2"
                      onClick={() => resolveReport(report.id)}
                    >
                      <CheckCircle2 size={16} /> Mark as Resolved
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
