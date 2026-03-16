import React, { useState } from 'react';
import { Card, Button, Badge } from '../components/UI';
import { ENVIRONMENTAL_CAMPAIGNS } from '../constants';
import { Plus, Users, Calendar, Target, Trash2, Edit3, Filter, Search } from 'lucide-react';
import { motion } from 'motion/react';

export const CampaignManagement: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'active' | 'upcoming' | 'completed'>('all');

  const filteredCampaigns = ENVIRONMENTAL_CAMPAIGNS.filter(c => 
    filter === 'all' ? true : c.status === filter
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'brand';
      case 'upcoming': return 'blue';
      case 'completed': return 'surface';
      default: return 'surface';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-serif">Environmental Campaigns</h3>
          <p className="text-surface-500">Create and manage city-wide sustainability drives.</p>
        </div>
        <Button icon={Plus}>Create New Campaign</Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-brand-50 text-brand-600 rounded-xl">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-surface-500">Active Campaigns</p>
            <h4 className="text-2xl font-bold">
              {ENVIRONMENTAL_CAMPAIGNS.filter(c => c.status === 'active').length}
            </h4>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-surface-500">Total Participants</p>
            <h4 className="text-2xl font-bold">
              {ENVIRONMENTAL_CAMPAIGNS.reduce((acc, c) => acc + c.participants, 0).toLocaleString()}
            </h4>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-surface-500">Upcoming Drives</p>
            <h4 className="text-2xl font-bold">
              {ENVIRONMENTAL_CAMPAIGNS.filter(c => c.status === 'upcoming').length}
            </h4>
          </div>
        </Card>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-2xl border border-surface-200">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" size={18} />
          <input 
            type="text" 
            placeholder="Search campaigns..." 
            className="w-full pl-10 pr-4 py-2 bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-surface-400" />
          <div className="flex bg-surface-100 p-1 rounded-xl">
            {(['all', 'active', 'upcoming', 'completed'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all capitalize ${
                  filter === f ? 'bg-white text-brand-600 shadow-sm' : 'text-surface-500 hover:text-surface-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredCampaigns.map((campaign) => (
          <Card key={campaign.id} className="p-0 overflow-hidden flex flex-col md:flex-row group">
            <div className="md:w-48 h-48 md:h-auto relative overflow-hidden">
              <img 
                src={campaign.imageUrl} 
                alt={campaign.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3">
                <Badge color={getStatusColor(campaign.status)} className="shadow-lg">
                  {campaign.status}
                </Badge>
              </div>
            </div>
            
            <div className="flex-1 p-6 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-surface-900">{campaign.title}</h4>
                <div className="flex gap-2">
                  <button className="p-2 text-surface-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
                    <Edit3 size={18} />
                  </button>
                  <button className="p-2 text-surface-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              
              <p className="text-surface-500 text-sm line-clamp-2 mb-4">
                {campaign.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-xs text-surface-500">
                  <Calendar size={14} />
                  <span>{new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-surface-500">
                  <Users size={14} />
                  <span>{campaign.participants.toLocaleString()} / {campaign.targetParticipants.toLocaleString()} joined</span>
                </div>
              </div>

              <div className="mt-auto space-y-2">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-surface-400">Campaign Progress</span>
                  <span className="text-brand-600">{Math.round((campaign.participants / campaign.targetParticipants) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-surface-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(campaign.participants / campaign.targetParticipants) * 100}%` }}
                    className="h-full bg-brand-500 rounded-full"
                  />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
