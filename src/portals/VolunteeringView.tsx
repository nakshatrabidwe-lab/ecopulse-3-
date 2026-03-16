import React from 'react';
import { Card, Button, Badge } from '../components/UI';
import { VOLUNTEERING_EVENTS } from '../constants';
import { Calendar, MapPin, Users, Heart, ChevronRight } from 'lucide-react';

export const VolunteeringView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-serif flex items-center gap-2">
          <Heart className="text-red-500" />
          Community Volunteering
        </h3>
        <Badge color="brand">Earn up to 500 pts/week</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {VOLUNTEERING_EVENTS.map((event) => (
          <Card key={event.id} className="overflow-hidden p-0 flex flex-col">
            <div className="h-48 relative">
              <img 
                src={`https://picsum.photos/seed/${event.id}/600/400`} 
                alt={event.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <Badge color="brand" className="backdrop-blur-md bg-brand-500/80 text-white border-none">
                  {event.category}
                </Badge>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col space-y-4">
              <div>
                <h4 className="text-xl font-serif text-surface-900 mb-2">{event.title}</h4>
                <p className="text-sm text-surface-500 line-clamp-2">{event.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs text-surface-600">
                  <Calendar size={14} className="text-brand-600" />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-surface-600">
                  <MapPin size={14} className="text-brand-600" />
                  <span className="truncate">{event.location}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-surface-600">
                  <Users size={14} className="text-brand-600" />
                  <span>{event.participants}/{event.maxParticipants} Joined</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-brand-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-600"></div>
                  <span>+{event.points} pts</span>
                </div>
              </div>

              <div className="pt-6 mt-auto">
                <Button variant="primary" className="w-full flex items-center justify-center gap-2">
                  Volunteer Now <ChevronRight size={18} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="bg-surface-900 text-white p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h4 className="text-2xl font-serif">Organize an Event?</h4>
            <p className="text-surface-400">Want to lead a cleanup or a workshop in your area? Submit a proposal.</p>
          </div>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
            Submit Proposal
          </Button>
        </div>
      </Card>
    </div>
  );
};
