'use client';
// src/app/(dashboard)/dashboard/page.tsx
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatNumber, getStatusColor, formatDate } from '@/lib/utils';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  TrendingUp, TrendingDown, FolderKanban, Clock, CheckCircle,
  AlertTriangle, Users, Wrench, DollarSign, Activity, ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  DRAFT: '#64748b', PLANNING: '#3b82f6', IN_PROGRESS: '#f59e0b',
  ON_HOLD: '#f97316', COMPLETED: '#22c55e', CANCELLED: '#ef4444',
};

export default function DashboardPage() {
  const { user } = useAuthStore();

  // Mock data for demo (replace with real API calls)
  const stats = {
    totalProjects: 24,
    activeProjects: 8,
    completedProjects: 12,
    delayedProjects: 3,
    totalBudget: 45000000,
    totalActualCost: 31500000,
    averageCompletion: 68,
    totalWorkers: 142,
    totalContractors: 18,
  };

  const recentProjects = [
    { id: '1', name: 'Raj Residency Block A', status: 'IN_PROGRESS', completionPercentage: 72, city: 'Chennai', estimatedBudget: 8500000, actualCost: 6200000 },
    { id: '2', name: 'Green Valley Apartments', status: 'PLANNING', completionPercentage: 15, city: 'Bangalore', estimatedBudget: 12000000, actualCost: 1800000 },
    { id: '3', name: 'Metro Commercial Hub', status: 'IN_PROGRESS', completionPercentage: 55, city: 'Mumbai', estimatedBudget: 25000000, actualCost: 14000000 },
    { id: '4', name: 'Sunrise Villa', status: 'COMPLETED', completionPercentage: 100, city: 'Hyderabad', estimatedBudget: 4500000, actualCost: 4300000 },
    { id: '5', name: 'Tech Park Phase 2', status: 'ON_HOLD', completionPercentage: 38, city: 'Pune', estimatedBudget: 18000000, actualCost: 7000000 },
  ];

  const budgetTrend = [
    { month: 'Nov', estimated: 8500000, actual: 6200000 },
    { month: 'Dec', estimated: 9200000, actual: 8100000 },
    { month: 'Jan', estimated: 10500000, actual: 9400000 },
    { month: 'Feb', estimated: 11000000, actual: 10200000 },
    { month: 'Mar', estimated: 12500000, actual: 11800000 },
    { month: 'Apr', estimated: 14000000, actual: 13200000 },
  ];

  const pieData = [
    { name: 'Foundation', value: 30 },
    { name: 'Structure', value: 25 },
    { name: 'Plumbing', value: 12 },
    { name: 'Electrical', value: 10 },
    { name: 'Finishing', value: 15 },
    { name: 'Other', value: 8 },
  ];

  const PIE_COLORS = ['#f59e0b', '#3b82f6', '#8b5cf6', '#06b6d4', '#22c55e', '#64748b'];

  const progressByProject = recentProjects.map(p => ({
    name: p.name.split(' ').slice(0, 2).join(' '),
    progress: p.completionPercentage,
  }));

  const statCards = [
    {
      label: 'Total Projects', value: stats.totalProjects, icon: FolderKanban,
      sub: `${stats.activeProjects} active`, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20',
      trend: '+3 this month',
    },
    {
      label: 'Total Budget', value: formatCurrency(stats.totalBudget), icon: DollarSign,
      sub: `${formatCurrency(stats.totalActualCost)} spent`, color: 'text-brand-400', bg: 'bg-brand-500/10', border: 'border-brand-500/20',
      trend: `${Math.round(stats.totalActualCost / stats.totalBudget * 100)}% utilized`,
    },
    {
      label: 'Avg. Completion', value: `${stats.averageCompletion}%`, icon: Activity,
      sub: `${stats.completedProjects} completed`, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20',
      trend: '+5% vs last month',
    },
    {
      label: 'Delayed Projects', value: stats.delayedProjects, icon: AlertTriangle,
      sub: 'Needs attention', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20',
      trend: 'Action required',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">
            Good {new Date().getHours() < 12 ? 'Morning' : 'Afternoon'}, {user?.name.split(' ')[0]} 👋
          </h1>
          <p className="text-muted mt-1">Here&apos;s what&apos;s happening across your projects</p>
        </div>
        <Link href="/dashboard/projects/new" className="btn-primary">
          <FolderKanban className="w-4 h-4" /> New Project
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map(card => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={cn('card-hover p-5 border', card.border)}>
              <div className="flex items-start justify-between mb-4">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', card.bg)}>
                  <Icon className={cn('w-5 h-5', card.color)} />
                </div>
                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded-lg">{card.trend}</span>
              </div>
              <div className={cn('text-2xl font-bold font-mono mb-1', card.color)}>{card.value}</div>
              <div className="text-sm font-medium text-slate-300">{card.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{card.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Budget trend */}
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="section-title">Budget vs Actual Spend</h3>
              <p className="text-muted">Last 6 months overview</p>
            </div>
            <span className="badge bg-green-500/10 text-green-400 border border-green-500/20">
              <TrendingUp className="w-3 h-3" /> On track
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={budgetTrend}>
              <defs>
                <linearGradient id="gradEst" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradAct" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={v => `₹${formatNumber(v)}`} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12 }}
                labelStyle={{ color: '#94a3b8' }}
                formatter={(v: number) => [formatCurrency(v), '']}
              />
              <Legend />
              <Area type="monotone" dataKey="estimated" stroke="#3b82f6" fill="url(#gradEst)" strokeWidth={2} name="Estimated" />
              <Area type="monotone" dataKey="actual" stroke="#f59e0b" fill="url(#gradAct)" strokeWidth={2} name="Actual" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cost breakdown pie */}
        <div className="card p-5">
          <h3 className="section-title mb-1">Cost Breakdown</h3>
          <p className="text-muted mb-4">By construction phase</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={72}
                dataKey="value" paddingAngle={3}>
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12 }}
                formatter={(v: number) => [`${v}%`, '']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {pieData.map((item, i) => (
              <div key={item.name} className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i] }} />
                <span className="text-slate-400 truncate">{item.name}</span>
                <span className="text-slate-300 font-medium ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress + Recent projects */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Project progress bar chart */}
        <div className="card p-5 xl:col-span-2">
          <h3 className="section-title mb-1">Project Progress</h3>
          <p className="text-muted mb-5">Completion by project</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={progressByProject} layout="vertical" barSize={10}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} stroke="#475569"
                tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={v => `${v}%`} />
              <YAxis type="category" dataKey="name" width={90} stroke="#475569"
                tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12 }}
                formatter={(v: number) => [`${v}%`, 'Progress']}
              />
              <Bar dataKey="progress" fill="#f59e0b" radius={[0, 5, 5, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent projects table */}
        <div className="card p-5 xl:col-span-3">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="section-title">Recent Projects</h3>
              <p className="text-muted">Latest project activity</p>
            </div>
            <Link href="/dashboard/projects" className="text-brand-400 hover:text-brand-300 text-sm flex items-center gap-1">
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentProjects.map(project => (
              <div key={project.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-800/40 transition-all group">
                <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                  <FolderKanban className="w-4 h-4 text-brand-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-200 truncate">{project.name}</div>
                  <div className="text-xs text-slate-500">{project.city}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={cn('badge text-xs', getStatusColor(project.status))}>
                    {project.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="w-24 flex-shrink-0">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Progress</span>
                    <span className="text-slate-300 font-mono">{project.completionPercentage}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-brand-500"
                      style={{ width: `${project.completionPercentage}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'New Project', icon: FolderKanban, href: '/dashboard/projects/new', color: 'text-blue-400 bg-blue-500/10' },
          { label: 'Cost Estimate', icon: DollarSign, href: '/dashboard/estimation', color: 'text-brand-400 bg-brand-500/10' },
          { label: 'Add Worker', icon: Users, href: '/dashboard/workers', color: 'text-purple-400 bg-purple-500/10' },
          { label: 'View Reports', icon: Activity, href: '/dashboard/budget', color: 'text-green-400 bg-green-500/10' },
        ].map(action => {
          const Icon = action.icon;
          return (
            <Link key={action.label} href={action.href}
              className="card-hover p-4 flex items-center gap-3 group">
              <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', action.color)}>
                <Icon className="w-4.5 h-4.5" />
              </div>
              <span className="text-sm font-medium text-slate-300 group-hover:text-white">{action.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400 ml-auto" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
