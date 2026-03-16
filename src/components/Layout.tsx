import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Users, 
  AlertTriangle, 
  BarChart3, 
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  Trophy,
  Medal,
  ShoppingBag,
  Leaf,
  Activity,
  Map,
  Ticket,
  ShieldCheck,
  HelpCircle,
  Heart,
  Award,
  Zap,
  Briefcase,
  Wallet,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PortalType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  portal: PortalType;
  onSwitchPortal: (portal: PortalType) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  portal, 
  onSwitchPortal,
  activeTab,
  setActiveTab
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const citizenNav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'footprint', label: 'Footprint', icon: Activity },
    { id: 'plantation', label: 'Plantation', icon: Leaf },
    { id: 'gamification', label: 'Leaderboard', icon: Trophy },
    { id: 'competitions', label: 'Competitions', icon: Medal },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'volunteering', label: 'Volunteering', icon: Heart },
    { id: 'neighborhoods', label: 'Neighborhoods', icon: Map },
    { id: 'quiz', label: 'Eco Quiz', icon: HelpCircle },
    { id: 'recognition', label: 'Wall of Fame', icon: Award },
    { id: 'rewards', label: 'Rewards', icon: Ticket },
  ];

  const adminNav = [
    { id: 'analytics', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ecoheroes', label: 'EcoHero Analytics', icon: Users },
    { id: 'trees', label: 'Tree Monitoring', icon: Leaf },
    { id: 'complaints', label: 'Complaints', icon: AlertTriangle },
    { id: 'laws', label: 'Policies', icon: ShieldCheck },
    { id: 'reports', label: 'Sustainability Reports', icon: BarChart3 },
    { id: 'campaigns', label: 'Campaigns', icon: Target },
    { id: 'infrastructure', label: 'Infrastructure', icon: Zap },
    { id: 'vendors', label: 'Vendors', icon: Briefcase },
    { id: 'budget', label: 'Budget Allocation', icon: Wallet },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const navItems = portal === 'citizen' ? citizenNav : adminNav;

  return (
    <div className="min-h-screen bg-surface-50 flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 bg-white border-r border-surface-200 flex-col sticky top-0 h-screen">
        {/* Sidebar Header - Fixed */}
        <div className="p-6 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 eco-gradient rounded-lg flex items-center justify-center text-white font-bold">E</div>
            <h1 className="text-2xl font-serif text-brand-700">EcoPulse</h1>
          </div>
        </div>

        {/* Sidebar Navigation - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-2 sidebar-scroll">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-brand-50 text-brand-700 font-medium' 
                    : 'text-surface-500 hover:bg-surface-100'
                }`}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer - Fixed */}
        <div className="p-6 border-t border-surface-200 space-y-4">
          <button 
            onClick={() => onSwitchPortal(portal === 'citizen' ? 'admin' : 'citizen')}
            className="w-full text-xs text-surface-400 hover:text-brand-600 transition-colors flex items-center gap-2"
          >
            Switch to {portal === 'citizen' ? 'Admin' : 'Citizen'} Portal
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold">
              {portal === 'citizen' ? 'JD' : 'MC'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-surface-900 truncate">
                {portal === 'citizen' ? 'John Doe' : 'City Admin'}
              </p>
              <p className="text-xs text-surface-500 truncate">
                {portal === 'citizen' ? 'Level 12 Eco-Warrior' : 'Municipal Corp.'}
              </p>
            </div>
            <button className="text-surface-400 hover:text-red-500">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-surface-200 p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 eco-gradient rounded-lg flex items-center justify-center text-white font-bold">E</div>
          <h1 className="text-xl font-serif text-brand-700">EcoPulse</h1>
        </div>
        <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-surface-600">
          <Menu size={24} />
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-[60] p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-2xl font-serif text-brand-700">Menu</h1>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                <X size={24} />
              </button>
            </div>
            <nav className="space-y-4 flex-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-lg ${
                    activeTab === item.id 
                      ? 'bg-brand-50 text-brand-700 font-medium' 
                      : 'text-surface-600'
                  }`}
                >
                  <item.icon size={24} />
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="pt-6 border-t border-surface-200">
              <button 
                onClick={() => {
                  onSwitchPortal(portal === 'citizen' ? 'admin' : 'citizen');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-4 text-brand-600 font-medium text-center"
              >
                Switch to {portal === 'citizen' ? 'Admin' : 'Citizen'} Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-serif text-surface-900 capitalize">
              {activeTab.replace('-', ' ')}
            </h2>
            <p className="text-surface-500">
              {portal === 'citizen' ? 'Your contribution to a greener city' : 'Managing city sustainability metrics'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-white border border-surface-200 flex items-center justify-center text-surface-600 hover:bg-surface-50 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};
