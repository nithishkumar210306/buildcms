'use client';
// src/app/(dashboard)/dashboard/projects/page.tsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import api from '@/lib/api';
import { Project, ProjectStatus } from '@/types';
import { formatCurrency, formatDate, getStatusColor, getStatusDot, cn } from '@/lib/utils';
import {
  Plus, Search, Filter, MapPin, Calendar, TrendingUp,
  TrendingDown, AlertTriangle, ChevronRight, FolderOpen,
  Building2, BarChart2, Clock
} from 'lucide-react';

const STATUS_TABS: { label: string; value: ProjectStatus | 'ALL' }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Draft', value: 'DRAFT' },
  { label: 'Planning', value: 'PLANNING' },
  { label: 'In Progress', value: 'IN_PROGRESS' },
  { label: 'On Hold', value: 'ON_HOLD' },
  { label: 'Completed', value: 'COMPLETED' },
];

// Demo data
const DEMO_PROJECTS: Project[] = [
  {
    id: '1', name: 'Raj Residency Block A', description: '3BHK residential complex with 48 units',
    buildingType: 'APARTMENT', status: 'IN_PROGRESS', city: 'Chennai', state: 'Tamil Nadu',
    builtUpAreaSqft: 45000, numberOfFloors: 6, estimatedBudget: 8500000, actualCost: 6200000,
    completionPercentage: 72, isDelayed: false, delayDays: 0, customerId: '1', customerName: 'Raj Kumar',
    tenantId: '1', createdAt: '2024-01-15', updatedAt: '2024-04-20', startDate: '2024-02-01',
    expectedEndDate: '2025-06-30',
  },
  {
    id: '2', name: 'Green Valley Apartments', description: 'Premium gated community',
    buildingType: 'APARTMENT', status: 'PLANNING', city: 'Bangalore', state: 'Karnataka',
    builtUpAreaSqft: 80000, numberOfFloors: 10, estimatedBudget: 12000000, actualCost: 1800000,
    completionPercentage: 15, isDelayed: false, delayDays: 0, customerId: '2', customerName: 'Priya Sharma',
    tenantId: '1', createdAt: '2024-03-01', updatedAt: '2024-04-18', startDate: '2024-04-01',
    expectedEndDate: '2026-03-31',
  },
  {
    id: '3', name: 'Metro Commercial Hub', description: 'Mixed-use commercial complex',
    buildingType: 'COMMERCIAL', status: 'IN_PROGRESS', city: 'Mumbai', state: 'Maharashtra',
    builtUpAreaSqft: 120000, numberOfFloors: 15, estimatedBudget: 25000000, actualCost: 14000000,
    completionPercentage: 55, isDelayed: true, delayDays: 14, customerId: '3', customerName: 'Vikram Corp',
    tenantId: '1', createdAt: '2023-10-01', updatedAt: '2024-04-22', startDate: '2023-11-01',
    expectedEndDate: '2025-12-31',
  },
  {
    id: '4', name: 'Sunrise Villa', description: 'Luxury standalone villa',
    buildingType: 'VILLA', status: 'COMPLETED', city: 'Hyderabad', state: 'Telangana',
    builtUpAreaSqft: 5000, numberOfFloors: 2, estimatedBudget: 4500000, actualCost: 4300000,
    completionPercentage: 100, isDelayed: false, delayDays: 0, customerId: '4', customerName: 'Anil Reddy',
    tenantId: '1', createdAt: '2023-06-01', updatedAt: '2024-02-15', startDate: '2023-07-01',
    expectedEndDate: '2024-02-28', actualEndDate: '2024-02-15',
  },
  {
    id: '5', name: 'Tech Park Phase 2', description: 'IT campus expansion',
    buildingType: 'COMMERCIAL', status: 'ON_HOLD', city: 'Pune', state: 'Maharashtra',
    builtUpAreaSqft: 95000, numberOfFloors: 8, estimatedBudget: 18000000, actualCost: 7000000,
    completionPercentage: 38, isDelayed: true, delayDays: 28, customerId: '5', customerName: 'TechVentures',
    tenantId: '1', createdAt: '2023-08-15', updatedAt: '2024-04-10', startDate: '2023-09-01',
    expectedEndDate: '2025-09-30',
  },
];

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'ALL'>('ALL');

  const filtered = DEMO_PROJECTS.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.city?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="text-muted mt-1">{DEMO_PROJECTS.length} total projects</p>
        </div>
        <Link href="/dashboard/projects/new" className="btn-primary">
          <Plus className="w-4 h-4" /> New Project
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="input pl-10" placeholder="Search projects, cities..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {STATUS_TABS.map(tab => (
            <button key={tab.value} onClick={() => setStatusFilter(tab.value)}
              className={cn(
                'px-3 py-2 rounded-xl text-sm font-medium transition-all',
                statusFilter === tab.value
                  ? 'bg-brand-500 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              )}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Project cards */}
      {filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <FolderOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg font-medium">No projects found</p>
          <p className="text-slate-600 text-sm mt-1">Try adjusting your filters or create a new project</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {filtered.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const budgetUsed = project.estimatedBudget
    ? Math.round((project.actualCost / project.estimatedBudget) * 100)
    : 0;
  const isOverBudget = budgetUsed > 100;

  return (
    <Link href={`/dashboard/projects/${project.id}`} className="card-hover p-5 block group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn('badge text-xs', getStatusColor(project.status))}>
              <span className={cn('w-1.5 h-1.5 rounded-full', getStatusDot(project.status))} />
              {project.status.replace('_', ' ')}
            </span>
            {project.isDelayed && (
              <span className="badge bg-red-500/10 text-red-400 border border-red-500/20 text-xs">
                <AlertTriangle className="w-3 h-3" /> {project.delayDays}d delay
              </span>
            )}
          </div>
          <h3 className="font-semibold text-slate-100 group-hover:text-white truncate">{project.name}</h3>
          {project.description && (
            <p className="text-slate-500 text-xs mt-0.5 truncate">{project.description}</p>
          )}
        </div>
        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-brand-400 flex-shrink-0 ml-2 transition-colors" />
      </div>

      {/* Meta */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {project.city && (
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs text-slate-400">{project.city}</span>
          </div>
        )}
        {project.builtUpAreaSqft && (
          <div className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs text-slate-400">{project.builtUpAreaSqft.toLocaleString()} sqft</span>
          </div>
        )}
        {project.expectedEndDate && (
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs text-slate-400">{formatDate(project.expectedEndDate)}</span>
          </div>
        )}
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-slate-500">Completion</span>
          <span className="text-slate-300 font-mono font-medium">{project.completionPercentage}%</span>
        </div>
        <div className="progress-bar">
          <div className={cn('progress-fill', project.completionPercentage === 100 ? 'bg-green-500' : 'bg-brand-500')}
            style={{ width: `${project.completionPercentage}%` }} />
        </div>
      </div>

      {/* Budget */}
      <div className="divider pt-4">
        <div className="flex justify-between items-end">
          <div>
            <div className="text-xs text-slate-500 mb-0.5">Budget</div>
            <div className="text-sm font-semibold text-slate-200">
              {formatCurrency(project.estimatedBudget || 0)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500 mb-0.5">Spent</div>
            <div className={cn('text-sm font-semibold', isOverBudget ? 'text-red-400' : 'text-green-400')}>
              {formatCurrency(project.actualCost)} ({budgetUsed}%)
            </div>
          </div>
          <div className="flex items-center gap-1">
            {isOverBudget
              ? <TrendingDown className="w-4 h-4 text-red-400" />
              : <TrendingUp className="w-4 h-4 text-green-400" />
            }
          </div>
        </div>
      </div>
    </Link>
  );
}
