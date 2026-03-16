import React from 'react';
import { Card, Badge, Button } from '../components/UI';
import { VENDORS } from '../constants';
import { Briefcase, Star, Mail, Phone, ExternalLink, Plus } from 'lucide-react';

export const VendorManagement: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-serif">Sustainability Partners</h3>
          <p className="text-surface-500">Manage third-party vendors and service providers.</p>
        </div>
        <Button icon={Plus}>Add New Vendor</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {VENDORS.map((vendor) => (
          <Card key={vendor.id} className="hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-surface-100 rounded-xl">
                <Briefcase className="text-surface-600" size={24} />
              </div>
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star size={16} fill="currentColor" />
                {vendor.rating}
              </div>
            </div>
            
            <h4 className="text-xl font-bold text-surface-900 mb-1">{vendor.name}</h4>
            <Badge color="blue" className="mb-4 capitalize">{vendor.category}</Badge>
            
            <div className="space-y-3 pt-4 border-t border-surface-100">
              <div className="flex items-center gap-2 text-sm text-surface-600">
                <span className="font-medium text-surface-900">Contact:</span> {vendor.contactPerson}
              </div>
              <div className="flex items-center gap-2 text-sm text-surface-600">
                <Mail size={14} /> {vendor.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-surface-600">
                <span className="font-medium text-surface-900">Active Contracts:</span> {vendor.activeContracts}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <Button variant="outline" size="sm" className="w-full">View History</Button>
              <Button variant="ghost" size="sm" className="w-full flex items-center gap-1">
                Details <ExternalLink size={14} />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
