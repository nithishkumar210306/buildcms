// src/types/index.ts

export type Role = 'ADMIN' | 'CUSTOMER' | 'CONTRACTOR' | 'WORKER';

export type ProjectStatus = 'DRAFT' | 'PLANNING' | 'IN_PROGRESS' | 'ON_HOLD' | 'COMPLETED' | 'CANCELLED';

export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'BLOCKED' | 'CANCELLED';

export type TaskCategory = 'FOUNDATION' | 'STRUCTURE' | 'PLUMBING' | 'ELECTRICAL' | 'FINISHING' | 'ROOFING' | 'INTERIOR' | 'EXTERIOR' | 'LANDSCAPING';

export type BuildingType = 'RESIDENTIAL_HOUSE' | 'APARTMENT' | 'COMMERCIAL' | 'INDUSTRIAL' | 'VILLA' | 'DUPLEX' | 'WAREHOUSE';

export type ContractorStatus = 'AVAILABLE' | 'BUSY' | 'INACTIVE' | 'SUSPENDED';

export interface User {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  role: Role;
  profilePictureUrl?: string;
  isActive: boolean;
  tenantId: string;
  tenantName: string;
  createdAt: string;
  lastLoginAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: User;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  buildingType?: BuildingType;
  status: ProjectStatus;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  latitude?: number;
  longitude?: number;
  landAreaSqft?: number;
  builtUpAreaSqft?: number;
  numberOfFloors: number;
  estimatedBudget?: number;
  actualCost: number;
  startDate?: string;
  expectedEndDate?: string;
  actualEndDate?: string;
  completionPercentage: number;
  isDelayed: boolean;
  delayDays: number;
  predictedCost?: number;
  predictedCompletionDate?: string;
  customerId: string;
  customerName: string;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  projectName: string;
  assignedToId?: string;
  assignedToName?: string;
  title: string;
  description?: string;
  category?: TaskCategory;
  status: TaskStatus;
  startDate?: string;
  dueDate?: string;
  completedDate?: string;
  completionPercentage: number;
  estimatedCost?: number;
  actualCost: number;
  sequenceOrder: number;
  createdAt: string;
}

export interface Contractor {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  companyName?: string;
  licenseNumber?: string;
  specializations: string[];
  yearsOfExperience: number;
  dailyRate?: number;
  averageRating: number;
  totalReviews: number;
  completedProjects: number;
  status: ContractorStatus;
  portfolioUrl?: string;
  profileSummary?: string;
  createdAt: string;
}

export interface Worker {
  id: string;
  projectId?: string;
  projectName?: string;
  name: string;
  phone?: string;
  skillType?: string;
  dailyWage?: number;
  isActive: boolean;
  createdAt: string;
}

export interface MaterialBreakdown {
  materialName: string;
  quantity: number;
  unit: string;
  unitCost: number;
  totalCost: number;
}

export interface CostEstimationResponse {
  totalEstimatedCost: number;
  costPerSqft: number;
  estimatedDurationMonths: number;
  materials: MaterialBreakdown[];
  costBreakdown: Record<string, number>;
  constructionQuality: string;
  aiConfidenceScore: string;
  suggestions: string[];
}

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  delayedProjects: number;
  totalBudget: number;
  totalActualCost: number;
  averageCompletion: number;
  totalWorkers: number;
  totalContractors: number;
  recentProjects: Project[];
  projectsByStatus: Record<string, number>;
  budgetByMonth: Record<string, number>;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  timestamp: string;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}
