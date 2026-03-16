export type PortalType = 'citizen' | 'admin';

export interface EcoAction {
  id: string;
  title: string;
  category: 'transport' | 'waste' | 'energy' | 'water' | 'plantation';
  points: number;
  carbonSaved: number; // in kg
  icon: string;
}

export interface PlantationUpdate {
  id: string;
  userId: string;
  treeName: string;
  imageUrl: string;
  status: string;
  timestamp: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  deadline: number;
  status: 'available' | 'completed' | 'expired';
}

export interface Competition {
  id: string;
  title: string;
  description: string;
  startDate: number;
  endDate: number;
  type: 'waste-to-best' | 'drive';
}

export interface CompetitionEntry {
  id: string;
  competitionId: string;
  userId: string;
  title: string;
  photoUrl: string;
  votes: number;
  timestamp: number;
}

export interface EcoGroup {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  creatorId: string;
  avatar: string;
}

export interface ChatMessage {
  id: string;
  groupId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
}

export interface Certificate {
  id: string;
  userId: string;
  title: string;
  issuedDate: number;
  type: 'plantation_winner' | 'top_ecohero';
}

export interface Coupon {
  id: string;
  partnerName: string;
  description: string;
  cost: number;
  code: string;
  expiryDate: number;
}

export interface CityMetric {
  label: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  change: number;
}

export interface EnvironmentalReport {
  id: string;
  userId: string;
  title: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  status: 'pending' | 'verified' | 'resolved';
  timestamp: number;
  imageUrl?: string;
}

export interface CarbonFootprint {
  transportKm: number;
  transportType: 'petrol' | 'diesel' | 'electric' | 'public';
  electricityKwh: number;
  wasteKg: number;
  calculatedFootprint: number;
  timestamp: number;
}

export interface AdoptedTree {
  id: string;
  userId: string;
  treeId: string;
  name: string;
  location: string;
  adoptionDate: number;
  updates: PlantationUpdate[];
}

export interface MarketplaceItem {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: 'donate' | 'exchange' | 'repair' | 'sell';
  price?: number;
  imageUrl: string;
  status: 'available' | 'taken';
}

export interface Neighborhood {
  id: string;
  name: string;
  type: 'society' | 'street';
  score: number;
  treesPlanted: number;
  cleanlinessRating: number;
}

export type EcoLevelName = 'Beginner' | 'EcoHero' | 'Green Champion' | 'Climate Leader';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: number;
  category: 'plantation' | 'waste' | 'transport' | 'community';
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  points: number;
  type: 'weekly' | 'monthly';
  progress: number;
  target: number;
  unit: string;
  deadline: number;
  category: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  rank: number;
  avatar: string;
  level: EcoLevelName;
  area?: string;
}

export interface Quiz {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  points: number;
}

export interface VolunteeringEvent {
  id: string;
  title: string;
  description: string;
  date: number;
  location: string;
  organizer: string;
  participants: number;
  maxParticipants: number;
  points: number;
  category: string;
}

export interface AwarenessPost {
  id: string;
  title: string;
  content: string;
  author: string;
  date: number;
  category: string;
  likes: number;
}

export interface InfrastructureAsset {
  id: string;
  name: string;
  type: 'solar' | 'ev_charger' | 'waste_plant' | 'green_building';
  status: 'active' | 'maintenance' | 'offline';
  location: string;
  lastMaintenance: number;
  efficiency: number; // percentage
}

export interface Vendor {
  id: string;
  name: string;
  category: 'waste' | 'plantation' | 'energy' | 'consultancy';
  contactPerson: string;
  email: string;
  rating: number;
  activeContracts: number;
}

export interface SustainabilityBudget {
  id: string;
  category: string;
  allocated: number;
  spent: number;
  fiscalYear: string;
}

export interface EnvironmentalCampaign {
  id: string;
  title: string;
  description: string;
  category: 'plantation' | 'plastic_reduction' | 'cleanup' | 'energy_saving';
  startDate: number;
  endDate: number;
  participants: number;
  targetParticipants: number;
  status: 'upcoming' | 'active' | 'completed';
  imageUrl: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  points: number;
  level: number;
  levelName: EcoLevelName;
  avatar: string;
  isEcoHero: boolean;
  treesPlanted: number;
  ecoScore: number;
  adoptedTrees: number;
  badges: Badge[];
  streak: number;
}
