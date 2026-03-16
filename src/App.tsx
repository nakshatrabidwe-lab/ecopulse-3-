import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { CitizenDashboard } from './portals/CitizenDashboard';
import { AdminAnalytics } from './portals/AdminAnalytics';
import { EcoHeroAnalytics } from './portals/EcoHeroAnalytics';
import { TreeMonitoringRecords } from './portals/TreeMonitoringRecords';
import { LawAwareness } from './portals/LawAwareness';
import { ComplaintManagement } from './portals/ComplaintManagement';
import { SustainabilityReports } from './portals/SustainabilityReports';
import { CampaignManagement } from './portals/CampaignManagement';
import { InfrastructureMonitoring } from './portals/InfrastructureMonitoring';
import { VendorManagement } from './portals/VendorManagement';
import { BudgetAllocation } from './portals/BudgetAllocation';
import { MissionsView } from './portals/MissionsView';
import { PlantationView } from './portals/PlantationView';
import { CompetitionsView } from './portals/CompetitionsView';
import { CommunityView } from './portals/CommunityView';
import { RewardsView } from './portals/RewardsView';
import { FootprintTracker } from './portals/FootprintTracker';
import { MarketplaceView } from './portals/MarketplaceView';
import { NeighborhoodsView } from './portals/NeighborhoodsView';
import { GamificationView } from './portals/GamificationView';
import { QuizView } from './portals/QuizView';
import { VolunteeringView } from './portals/VolunteeringView'
import { RecognitionWall } from './portals/RecognitionWall';
import  CitizenRecognition from './portals/CitizenRecognition';
import { PortalType } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, ShieldCheck, ArrowRight, PlusCircle, Shield } from 'lucide-react';
import { Button, Card } from './components/UI';

export default function App() {
  const [portal, setPortal] = useState<PortalType | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isEcoHero, setIsEcoHero] = useState(false);

  const handleSwitchPortal = (newPortal: PortalType) => {
    setPortal(newPortal);
    setActiveTab(newPortal === 'citizen' ? 'dashboard' : 'analytics');
  };

  if (!portal) {
    return (
      <div className="min-h-screen bg-surface-50 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 eco-gradient rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-brand-600/20">
                E
              </div>
              <h1 className="text-4xl font-serif text-brand-700">EcoPulse</h1>
            </div>
            <h2 className="text-5xl font-serif leading-tight text-surface-900">
              The heartbeat of a <span className="text-brand-600 italic">sustainable</span> city.
            </h2>
            <p className="text-lg text-surface-600 leading-relaxed">
              Join thousands of citizens in making our city greener. Track your impact, report issues, and earn rewards for eco-friendly habits.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <button
              onClick={() => handleSwitchPortal('citizen')}
              className="w-full group bg-white p-8 rounded-3xl border-2 border-surface-200 hover:border-brand-500 transition-all text-left shadow-sm hover:shadow-xl hover:shadow-brand-600/5"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Leaf size={32} />
                </div>
                <ArrowRight className="text-surface-300 group-hover:text-brand-600 group-hover:translate-x-2 transition-all" />
              </div>
              <h3 className="text-2xl font-serif text-surface-900 mb-2">Citizen Portal</h3>
              <p className="text-surface-500">Log actions, earn EcoPoints, and participate in community challenges.</p>
            </button>

            <button
              onClick={() => handleSwitchPortal('admin')}
              className="w-full group bg-white p-8 rounded-3xl border-2 border-surface-200 hover:border-brand-500 transition-all text-left shadow-sm hover:shadow-xl hover:shadow-brand-600/5"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-surface-100 text-surface-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ShieldCheck size={32} />
                </div>
                <ArrowRight className="text-surface-300 group-hover:text-brand-600 group-hover:translate-x-2 transition-all" />
              </div>
              <h3 className="text-2xl font-serif text-surface-900 mb-2">Municipal Admin</h3>
              <p className="text-surface-500">Monitor city metrics, manage civic reports, and launch sustainability campaigns.</p>
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (portal === 'citizen' && !isEcoHero) {
    return (
      <div className="min-h-screen bg-surface-100 flex items-center justify-center p-6">
        <Card className="max-w-xl w-full p-12 text-center space-y-8">
          <div className="w-24 h-24 bg-brand-50 text-brand-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
            <Shield size={48} />
          </div>
          <div className="space-y-4">
            <h2 className="text-4xl font-serif text-surface-900">Become an EcoHero</h2>
            <p className="text-surface-600 leading-relaxed">
              Register for the EcoHero program to unlock plantation tracking, community challenges, and exclusive rewards from the Municipal Corporation.
            </p>
          </div>
          <div className="space-y-4 pt-4">
            <Button 
              variant="primary" 
              className="w-full py-4 text-lg" 
              onClick={() => setIsEcoHero(true)}
            >
              Register Now
            </Button>
            <button 
              onClick={() => setPortal(null)}
              className="text-surface-400 hover:text-surface-600 text-sm font-medium"
            >
              Go Back
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-surface-100">
            <div>
              <p className="text-xl font-bold text-brand-600">5k+</p>
              <p className="text-[10px] text-surface-400 uppercase font-bold">Heroes</p>
            </div>
            <div>
              <p className="text-xl font-bold text-brand-600">12k+</p>
              <p className="text-[10px] text-surface-400 uppercase font-bold">Trees</p>
            </div>
            <div>
              <p className="text-xl font-bold text-brand-600">50t+</p>
              <p className="text-[10px] text-surface-400 uppercase font-bold">CO2 Saved</p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <Layout 
      portal={portal} 
      onSwitchPortal={handleSwitchPortal}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {portal === 'citizen' ? (
        <>
          {activeTab === 'dashboard' && <CitizenDashboard />}
          {activeTab === 'footprint' && <FootprintTracker />}
          {activeTab === 'plantation' && <PlantationView />}
          {activeTab === 'gamification' && <GamificationView />}
          {activeTab === 'competitions' && <CompetitionsView />}
          {activeTab === 'marketplace' && <MarketplaceView />}
          {activeTab === 'community' && <CommunityView />}
          {activeTab === 'volunteering' && <VolunteeringView />}
          {activeTab === 'neighborhoods' && <NeighborhoodsView />}
          {activeTab === 'quiz' && <QuizView />}
          {activeTab === 'recognition' && (
            <>
              <RecognitionWall />
              <CitizenRecognition />
            </>
          )}
          {activeTab === 'rewards' && <RewardsView />}
        </>
      ) : (
        <>
          {activeTab === 'analytics' && <AdminAnalytics />}
          {activeTab === 'ecoheroes' && <EcoHeroAnalytics />}
          {activeTab === 'trees' && <TreeMonitoringRecords />}
          {activeTab === 'complaints' && <ComplaintManagement />}
          {activeTab === 'laws' && <LawAwareness />}
          {activeTab === 'reports' && <SustainabilityReports />}
          {activeTab === 'campaigns' && <CampaignManagement />}
          {activeTab === 'infrastructure' && <InfrastructureMonitoring />}
          {activeTab === 'vendors' && <VendorManagement />}
          {activeTab === 'budget' && <BudgetAllocation />}
          {activeTab === 'settings' && (
            <div className="py-12 text-center">
              <h3 className="text-2xl font-serif mb-4">Admin Settings</h3>
              <p className="text-surface-500">Configure city-wide parameters and reward systems.</p>
            </div>
          )}
        </>
      )}
    </Layout>
  );
}
