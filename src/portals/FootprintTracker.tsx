import React, { useState, useMemo } from 'react';
import { Card, Button, Badge } from '../components/UI';
import { CARBON_FACTORS } from '../constants';
import { Activity, Zap, Trash2, Bus, Car, Bike, Wind, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';

export const FootprintTracker: React.FC = () => {
  const [transportKm, setTransportKm] = useState(10);
  const [transportType, setTransportType] = useState<keyof typeof CARBON_FACTORS.transport>('petrol');
  const [electricityKwh, setElectricityKwh] = useState(5);
  const [wasteKg, setWasteKg] = useState(2);

  const footprint = useMemo(() => {
    const t = transportKm * CARBON_FACTORS.transport[transportType];
    const e = electricityKwh * CARBON_FACTORS.electricity;
    const w = wasteKg * CARBON_FACTORS.waste;
    return parseFloat((t + e + w).toFixed(2));
  }, [transportKm, transportType, electricityKwh, wasteKg]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="text-2xl font-serif mb-6">Daily Footprint Calculator</h3>
            <div className="space-y-8">
              {/* Transport */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-surface-900 font-medium">
                  <Bus size={20} className="text-brand-600" />
                  <h4>Transportation</h4>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['petrol', 'diesel', 'electric', 'public'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setTransportType(type)}
                      className={`p-3 rounded-xl border-2 transition-all text-sm capitalize ${
                        transportType === type 
                          ? 'border-brand-500 bg-brand-50 text-brand-700 font-bold' 
                          : 'border-surface-100 hover:border-surface-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-surface-500">
                    <span>Distance Traveled</span>
                    <span className="font-bold text-surface-900">{transportKm} km</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={transportKm} 
                    onChange={(e) => setTransportKm(parseInt(e.target.value))}
                    className="w-full h-2 bg-surface-100 rounded-lg appearance-none cursor-pointer accent-brand-600"
                  />
                </div>
              </div>

              {/* Electricity */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-surface-900 font-medium">
                  <Zap size={20} className="text-amber-500" />
                  <h4>Electricity Usage (Daily Est.)</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-surface-500">
                    <span>Usage in kWh</span>
                    <span className="font-bold text-surface-900">{electricityKwh} kWh</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="50" 
                    value={electricityKwh} 
                    onChange={(e) => setElectricityKwh(parseInt(e.target.value))}
                    className="w-full h-2 bg-surface-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </div>

              {/* Waste */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-surface-900 font-medium">
                  <Trash2 size={20} className="text-surface-400" />
                  <h4>Waste Generated</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-surface-500">
                    <span>Weight in kg</span>
                    <span className="font-bold text-surface-900">{wasteKg} kg</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="20" 
                    value={wasteKg} 
                    onChange={(e) => setWasteKg(parseInt(e.target.value))}
                    className="w-full h-2 bg-surface-100 rounded-lg appearance-none cursor-pointer accent-surface-400"
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-brand-50 border-brand-100">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white rounded-2xl text-brand-600 shadow-sm">
                <Wind size={24} />
              </div>
              <div>
                <h4 className="font-bold text-brand-900">Eco Tip</h4>
                <p className="text-brand-700 text-sm mt-1">
                  Switching from a petrol car to public transport for just 10km a day can reduce your annual carbon footprint by over 500kg!
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="eco-gradient text-white text-center py-10">
            <p className="text-white/80 text-sm uppercase font-bold tracking-widest mb-2">Your Daily Impact</p>
            <h3 className="text-6xl font-bold mb-2">{footprint}</h3>
            <p className="text-xl opacity-80 mb-6">kg CO2e</p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm backdrop-blur-md">
              <TrendingDown size={16} />
              15% lower than city average
            </div>
          </Card>

          <Card>
            <h4 className="text-lg font-serif mb-4">Footprint Breakdown</h4>
            <div className="space-y-4">
              {[
                { label: 'Transport', value: transportKm * CARBON_FACTORS.transport[transportType], color: 'bg-brand-500' },
                { label: 'Electricity', value: electricityKwh * CARBON_FACTORS.electricity, color: 'bg-amber-500' },
                { label: 'Waste', value: wasteKg * CARBON_FACTORS.waste, color: 'bg-surface-400' },
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs text-surface-500">
                    <span>{item.label}</span>
                    <span>{item.value.toFixed(2)} kg</span>
                  </div>
                  <div className="w-full bg-surface-100 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.value / footprint) * 100}%` }}
                      className={`${item.color} h-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button variant="primary" className="w-full mt-8">Save Daily Log</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
