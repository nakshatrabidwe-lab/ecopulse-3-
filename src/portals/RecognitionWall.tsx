import React from 'react';
import { Card, Badge } from '../components/UI';
import { LEADERBOARD_CITY } from '../constants';
import { Star, Award, Heart, MessageSquare } from 'lucide-react';

export const RecognitionWall: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h3 className="text-4xl font-serif text-surface-900">Citizen Recognition Wall</h3>
        <p className="text-surface-500">Celebrating the heroes who go above and beyond for our city's environment.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {LEADERBOARD_CITY.map((citizen, i) => (
          <Card key={citizen.id} className="relative overflow-hidden group hover:shadow-xl transition-all">
            {/* Background Decoration */}
            <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-10 ${
              i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-blue-500' : 'bg-brand-500'
            }`}></div>

            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-start">
                <div className="relative">
                  <img 
                    src={citizen.avatar} 
                    alt={citizen.name} 
                    className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {i < 3 && (
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-white shadow-md">
                      <Award size={16} />
                    </div>
                  )}
                </div>
                <Badge color={i === 0 ? 'amber' : i === 1 ? 'blue' : 'brand'}>
                  {citizen.level}
                </Badge>
              </div>

              <div>
                <h4 className="text-xl font-serif text-surface-900">{citizen.name}</h4>
                <p className="text-sm text-surface-500 mt-1">
                  {i === 0 ? 'City Top Contributor' : i === 1 ? 'Green Visionary' : 'Eco Enthusiast'}
                </p>
              </div>

              <div className="bg-surface-50 rounded-2xl p-4 italic text-sm text-surface-600">
                "I believe every small action counts. Planting trees in my neighborhood has not only improved the air but also brought the community together."
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-surface-100">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1 text-xs text-surface-400 hover:text-red-500 transition-colors">
                    <Heart size={14} /> 124
                  </button>
                  <button className="flex items-center gap-1 text-xs text-surface-400 hover:text-brand-600 transition-colors">
                    <MessageSquare size={14} /> 12
                  </button>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-brand-600">
                  <Star size={14} fill="currentColor" />
                  <span>{citizen.points.toLocaleString()} pts</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex justify-center">
        <button className="text-brand-600 font-bold hover:underline">Load More Stories</button>
      </div>
    </div>
  );
};
