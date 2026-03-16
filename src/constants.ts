import { EcoAction, CityMetric, Mission, EcoGroup, Competition, Coupon, Neighborhood, MarketplaceItem, PlantationUpdate, Badge, Challenge, LeaderboardEntry, Quiz, VolunteeringEvent, AwarenessPost, InfrastructureAsset, Vendor, SustainabilityBudget, EnvironmentalCampaign } from './types';

export const QUIZZES: Quiz[] = [
  {
    id: 'q1',
    question: 'Which of these is the most effective way to reduce your carbon footprint?',
    options: ['Recycling paper', 'Using public transport', 'Switching to LED bulbs', 'Composting food waste'],
    correctAnswer: 1,
    explanation: 'Transportation accounts for a significant portion of individual carbon emissions. Using public transport is highly effective.',
    points: 50
  },
   {
    id: 'q2',
    question: 'How much water can a single leaky faucet waste in a year?',
    options: ['500 liters', '1,000 liters', '3,000 liters', '10,000 liters'],
    correctAnswer: 3,
    explanation: 'A leaky faucet can waste more than 10,000 liters of water per year if not fixed.',
    points: 50
  },

];

export const VOLUNTEERING_EVENTS: VolunteeringEvent[] = [
  {
    id: 'v1',
    title: 'Beach Cleanup Drive',
    description: 'Join us for a morning of cleaning up our local coastline. Gloves and bags provided.',
    date: Date.now() + 86400000 * 5,
    location: 'Silver Beach',
    organizer: 'Ocean Guardians',
    participants: 24,
    maxParticipants: 50,
    points: 200,
    category: 'Cleanliness'
  },
  {
    id: 'v2',
    title: 'Urban Garden Maintenance',
    description: 'Help maintain the community garden in the heart of the city.',
    date: Date.now() + 86400000 * 2,
    location: 'Central Community Garden',
    organizer: 'Green City Initiative',
    participants: 12,
    maxParticipants: 20,
    points: 150,
    category: 'Plantation'
  }
];

export const AWARENESS_POSTS: AwarenessPost[] = [
  {
    id: 'p1',
    title: '5 Simple Ways to Reduce Plastic at Home',
    content: 'Start by replacing plastic bags with cloth ones, using glass containers, and avoiding single-use straws...',
    author: 'EcoPulse Admin',
    date: Date.now() - 86400000 * 1,
    category: 'Waste',
    likes: 142
  },
  {
    id: 'p2',
    title: 'The Importance of Urban Trees',
    content: 'Urban trees help reduce the heat island effect, improve air quality, and provide habitats for local wildlife...',
    author: 'City Arborist',
    date: Date.now() - 86400000 * 3,
    category: 'Plantation',
    likes: 89
  }
];

export const BADGES: Badge[] = [
  { id: 'b1', name: 'Tree Planter', description: 'Planted your first 5 trees.', icon: 'Sprout', unlockedAt: Date.now() - 86400000 * 10, category: 'plantation' },
  { id: 'b2', name: 'Waste Warrior', description: 'Composted 50kg of waste.', icon: 'Recycle', category: 'waste' },
  { id: 'b3', name: 'Green Traveler', description: 'Used public transport for 30 consecutive days.', icon: 'Bus', category: 'transport' },
  { id: 'b4', name: 'Community Leader', description: 'Created an eco-group with 50+ members.', icon: 'Users', category: 'community' },
];

export const CHALLENGES: Challenge[] = [
  { id: 'ch1', title: 'Weekly Commuter', description: 'Save 10kg of CO2 using public transport this week.', points: 150, type: 'weekly', progress: 6.5, target: 10, unit: 'kg', deadline: Date.now() + 86400000 * 3, category: 'transport' },
  { id: 'ch2', title: 'Monthly Planter', description: 'Plant 5 trees this month.', points: 500, type: 'monthly', progress: 2, target: 5, unit: 'trees', deadline: Date.now() + 86400000 * 15, category: 'plantation' },
  { id: 'ch3', title: 'Zero Waste Week', description: 'Report 0kg of non-recyclable waste for 7 days.', points: 200, type: 'weekly', progress: 4, target: 7, unit: 'days', deadline: Date.now() + 86400000 * 2, category: 'waste' },
];

export const LEADERBOARD_CITY: LeaderboardEntry[] = [
  { id: 'u1', name: 'John Doe', points: 8500, rank: 1, avatar: 'https://picsum.photos/seed/u1/100', level: 'Climate Leader' },
  { id: 'u2', name: 'Sarah Green', points: 7200, rank: 2, avatar: 'https://picsum.photos/seed/u2/100', level: 'Green Champion' },
  { id: 'u3', name: 'Mike Ross', points: 6800, rank: 3, avatar: 'https://picsum.photos/seed/u3/100', level: 'Green Champion' },
  { id: 'u4', name: 'Rachel Zane', points: 5400, rank: 4, avatar: 'https://picsum.photos/seed/u4/100', level: 'EcoHero' },
  { id: 'u5', name: 'Harvey Specter', points: 4900, rank: 5, avatar: 'https://picsum.photos/seed/u5/100', level: 'EcoHero' },
];

export const LEADERBOARD_AREA: LeaderboardEntry[] = [
  { id: 'u1', name: 'John Doe', points: 8500, rank: 1, avatar: 'https://picsum.photos/seed/u1/100', level: 'Climate Leader', area: 'South Zone' },
  { id: 'u6', name: 'Louis Litt', points: 4200, rank: 2, avatar: 'https://picsum.photos/seed/u6/100', level: 'EcoHero', area: 'South Zone' },
  { id: 'u7', name: 'Donna Paulsen', points: 3800, rank: 3, avatar: 'https://picsum.photos/seed/u7/100', level: 'Beginner', area: 'South Zone' },
];

export const ECO_LEVELS = [
  { name: 'Beginner', minPoints: 0, icon: 'Seedling', color: 'text-surface-400' },
  { name: 'EcoHero', minPoints: 1000, icon: 'Shield', color: 'text-brand-500' },
  { name: 'Green Champion', minPoints: 5000, icon: 'Trophy', color: 'text-blue-500' },
  { name: 'Climate Leader', minPoints: 10000, icon: 'Crown', color: 'text-amber-500' },
];

export const PLANTATION_UPDATES: PlantationUpdate[] = [
  { id: 'pu1', userId: 'u1', treeName: 'Neem Tree #4', status: 'Healthy', timestamp: Date.now() - 86400000 * 2, imageUrl: 'https://picsum.photos/seed/tree1/400' },
  { id: 'pu2', userId: 'u1', treeName: 'Banyan Tree #1', status: 'Growing', timestamp: Date.now() - 86400000 * 5, imageUrl: 'https://picsum.photos/seed/tree2/400' },
  { id: 'pu3', userId: 'u1', treeName: 'Mango Tree #2', status: 'Flowering', timestamp: Date.now() - 86400000 * 10, imageUrl: 'https://picsum.photos/seed/tree3/400' },
];

export const ECO_ACTIONS: EcoAction[] = [
  { id: '1', title: 'Used Public Transport', category: 'transport', points: 50, carbonSaved: 2.5, icon: 'Bus' },
  { id: '2', title: 'Composted Waste', category: 'waste', points: 30, carbonSaved: 0.8, icon: 'Leaf' },
  { id: '3', title: 'Switched off Unused Lights', category: 'energy', points: 10, carbonSaved: 0.2, icon: 'Zap' },
  { id: '4', title: 'Used Reusable Bag', category: 'waste', points: 15, carbonSaved: 0.1, icon: 'ShoppingBag' },
  { id: '5', title: 'Carpooling', category: 'transport', points: 40, carbonSaved: 1.8, icon: 'Users' },
  { id: '6', title: 'Fixed a Water Leak', category: 'water', points: 60, carbonSaved: 0.5, icon: 'Droplets' },
  { id: '7', title: 'Planted a Sapling', category: 'plantation', points: 100, carbonSaved: 5.0, icon: 'Sprout' },
];

export const MISSIONS: Mission[] = [
  { id: 'm1', title: 'Plastic-Free Week', description: 'Avoid single-use plastics for 7 days.', points: 200, deadline: Date.now() + 86400000 * 5, status: 'available' },
  { id: 'm2', title: 'Local Area Cleanup', description: 'Spend 1 hour cleaning a local park or street.', points: 300, deadline: Date.now() + 86400000 * 2, status: 'available' },
  { id: 'm3', title: 'Plant a Fruit Tree', description: 'Plant a fruit-bearing tree in your garden or community space.', points: 500, deadline: Date.now() + 86400000 * 10, status: 'available' },
];

export const ECO_GROUPS: EcoGroup[] = [
  { id: 'g1', name: 'Green Warriors', description: 'A group dedicated to urban plantation and waste management.', memberCount: 124, creatorId: 'admin', avatar: 'https://picsum.photos/seed/group1/200' },
  { id: 'g2', name: 'Zero Waste Society', description: 'Focusing on composting and reducing household waste.', memberCount: 85, creatorId: 'user1', avatar: 'https://picsum.photos/seed/group2/200' },
];

export const COMPETITIONS: Competition[] = [
  { id: 'c1', title: 'Waste from Best #12', description: 'Convert old plastic bottles into something useful.', startDate: Date.now() - 86400000 * 5, endDate: Date.now() + 86400000 * 10, type: 'waste-to-best' },
  { id: 'c2', title: 'EcoHero Drive: Clean Coast', description: 'A drive to clean the local coastline.', startDate: Date.now(), endDate: Date.now() + 86400000 * 3, type: 'drive' },
];

export const COUPONS: Coupon[] = [
  { id: 'cp1', partnerName: 'City Metro', description: '50% off on your next 10 rides.', cost: 1000, code: 'METRO50', expiryDate: Date.now() + 86400000 * 30 },
  { id: 'cp2', partnerName: 'Organic Harvest', description: 'Free organic vegetable basket.', cost: 2500, code: 'HARVESTFREE', expiryDate: Date.now() + 86400000 * 15 },
  { id: 'cp3', partnerName: 'EcoStore', description: '$10 voucher for sustainable products.', cost: 500, code: 'ECO10', expiryDate: Date.now() + 86400000 * 60 },
];

export const CARBON_FACTORS = {
  transport: {
    petrol: 0.192, // kg CO2 per km
    diesel: 0.171,
    electric: 0.05,
    public: 0.03,
  },
  electricity: 0.85, // kg CO2 per kWh
  waste: 0.5, // kg CO2 per kg of waste
};

export const NEIGHBORHOODS: Neighborhood[] = [
  { id: 'n1', name: 'Green Valley Society', type: 'society', score: 8500, treesPlanted: 450, cleanlinessRating: 4.8 },
  { id: 'n2', name: 'Sunshine Residency', type: 'society', score: 7200, treesPlanted: 320, cleanlinessRating: 4.5 },
  { id: 'n3', name: 'Main Street', type: 'street', score: 5400, treesPlanted: 150, cleanlinessRating: 4.2 },
  { id: 'n4', name: 'Eco Park Society', type: 'society', score: 9100, treesPlanted: 600, cleanlinessRating: 4.9 },
];

export const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  { id: 'i1', userId: 'u1', title: 'Old Bicycle', description: 'Needs minor brake repair. Free to anyone who can fix it.', category: 'repair', imageUrl: 'https://picsum.photos/seed/bike/400', status: 'available' },
  { id: 'i2', userId: 'u2', title: 'Study Table', description: 'Wooden table in good condition. Want to exchange for a chair.', category: 'exchange', imageUrl: 'https://picsum.photos/seed/table/400', status: 'available' },
  { id: 'i3', userId: 'u3', title: 'Winter Jackets', description: 'Donating 3 jackets for adults.', category: 'donate', imageUrl: 'https://picsum.photos/seed/jacket/400', status: 'available' },
];

export const CITY_METRICS: CityMetric[] = [
  { label: 'Carbon Reduction', value: 1240, unit: 'Tons', trend: 'down', change: 12 },
  { label: 'Waste Recycled', value: 68, unit: '%', trend: 'up', change: 5 },
  { label: 'Air Quality Index', value: 42, unit: 'AQI', trend: 'down', change: 8 },
  { label: 'Renewable Energy', value: 24, unit: '%', trend: 'up', change: 3 },
];

export const ADMIN_DASHBOARD_STATS = [
  { label: 'Trees Planted', value: '12,450', change: '+12%', trend: 'up' },
  { label: 'Active EcoHeroes', value: '5,820', change: '+8%', trend: 'up' },
  { label: 'Competitions Completed', value: '42', change: '+2', trend: 'up' },
  { label: 'Missions Completed', value: '1,240', change: '+15%', trend: 'up' },
];

export const ECOHERO_BY_AREA = [
  { area: 'North Zone', count: 1250, color: '#10b981' },
  { area: 'South Zone', count: 1840, color: '#3b82f6' },
  { area: 'East Zone', count: 980, color: '#f59e0b' },
  { area: 'West Zone', count: 1750, color: '#8b5cf6' },
];

export const PLANTATION_RECORDS = [
  { 
    id: 'pr1', 
    citizen: 'John Doe', 
    location: 'Central Park, Sector 4', 
    date: '2026-03-10', 
    image: 'https://picsum.photos/seed/tree1/400',
    updates: ['Sprouted', 'First leaves', 'Healthy growth']
  },
  { 
    id: 'pr2', 
    citizen: 'Sarah Green', 
    location: 'Riverside Walkway', 
    date: '2026-03-08', 
    image: 'https://picsum.photos/seed/tree2/400',
    updates: ['Planted', 'Watered daily']
  },
];

export const ENVIRONMENTAL_POLICIES = [
  { id: 'p1', title: 'Single-Use Plastic Ban 2026', category: 'Waste', status: 'Active' },
  { id: 'p2', title: 'Urban Forest Initiative', category: 'Plantation', status: 'Active' },
  { id: 'p3', title: 'Solar Subsidy Scheme', category: 'Energy', status: 'Upcoming' },
];

export const WASTE_REPORTS = [
  { 
    id: 'wr1', 
    citizen: 'Mike Ross', 
    issue: 'Garbage Pileup', 
    location: 'Oak Street Corner', 
    status: 'pending', 
    date: '2026-03-14',
    image: 'https://picsum.photos/seed/waste1/400'
  },
  { 
    id: 'wr2', 
    citizen: 'Rachel Zane', 
    issue: 'Open Drainage', 
    location: 'Market Road', 
    status: 'resolved', 
    date: '2026-03-12',
    image: 'https://picsum.photos/seed/waste2/400'
  },
];

export const INFRASTRUCTURE_ASSETS: InfrastructureAsset[] = [
  { id: 'ia1', name: 'Solar Park A', type: 'solar', status: 'active', location: 'North District', lastMaintenance: Date.now() - 86400000 * 30, efficiency: 92 },
  { id: 'ia2', name: 'EV Station 04', type: 'ev_charger', status: 'maintenance', location: 'City Center', lastMaintenance: Date.now() - 86400000 * 5, efficiency: 75 },
  { id: 'ia3', name: 'Waste-to-Energy Plant', type: 'waste_plant', status: 'active', location: 'Industrial Zone', lastMaintenance: Date.now() - 86400000 * 60, efficiency: 88 },
];

export const VENDORS: Vendor[] = [
  { id: 'v1', name: 'GreenCycle Solutions', category: 'waste', contactPerson: 'John Smith', email: 'john@greencycle.com', rating: 4.8, activeContracts: 3 },
  { id: 'v2', name: 'EcoPlant Nursery', category: 'plantation', contactPerson: 'Maria Garcia', email: 'maria@ecoplant.com', rating: 4.5, activeContracts: 1 },
  { id: 'v3', name: 'SolarTech Systems', category: 'energy', contactPerson: 'David Chen', email: 'david@solartech.com', rating: 4.9, activeContracts: 2 },
];

export const SUSTAINABILITY_BUDGET: SustainabilityBudget[] = [
  { id: 'b1', category: 'Urban Forestry', allocated: 500000, spent: 320000, fiscalYear: '2025-26' },
  { id: 'b2', category: 'Waste Management', allocated: 800000, spent: 750000, fiscalYear: '2025-26' },
  { id: 'b3', category: 'Renewable Energy', allocated: 1200000, spent: 450000, fiscalYear: '2025-26' },
];

export const ENVIRONMENTAL_CAMPAIGNS: EnvironmentalCampaign[] = [
  {
    id: 'ec1',
    title: 'City-Wide Tree Plantation Drive',
    description: 'Aiming to plant 10,000 trees across the city suburbs this monsoon season.',
    category: 'plantation',
    startDate: Date.now() - 86400000 * 10,
    endDate: Date.now() + 86400000 * 20,
    participants: 4520,
    targetParticipants: 10000,
    status: 'active',
    imageUrl: 'https://picsum.photos/seed/plantation/800/400'
  },
  {
    id: 'ec2',
    title: 'Plastic-Free Market Campaign',
    description: 'Encouraging local vendors and customers to switch to cloth bags and biodegradable packaging.',
    category: 'plastic_reduction',
    startDate: Date.now() + 86400000 * 5,
    endDate: Date.now() + 86400000 * 25,
    participants: 0,
    targetParticipants: 5000,
    status: 'upcoming',
    imageUrl: 'https://picsum.photos/seed/plastic/800/400'
  },
  {
    id: 'ec3',
    title: 'River Bank Cleanup',
    description: 'A massive cleanup operation for the city river banks involving local NGOs and student groups.',
    category: 'cleanup',
    startDate: Date.now() - 86400000 * 30,
    endDate: Date.now() - 86400000 * 5,
    participants: 2800,
    targetParticipants: 3000,
    status: 'completed',
    imageUrl: 'https://picsum.photos/seed/cleanup/800/400'
  }
];
