'use client';
// src/app/(dashboard)/dashboard/projects/[id]/page.tsx
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import {
  ArrowLeft, MapPin, Calendar, Building2, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle, Clock, Users, Wrench, DollarSign,
  FileText, Activity, Layers, Edit2, PlayCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PROJECT_DATA: Record<string, any> = {
  '1': {
    id: '1', name: 'Raj Residency Block A', description: '3BHK residential complex with 48 units across 6 floors.',
    buildingType: 'APARTMENT', status: 'IN_PROGRESS', city: 'Chennai', state: 'Tamil Nadu', address: '12, Anna Nagar East',
    builtUpAreaSqft: 45000, numberOfFloors: 6, estimatedBudget: 8500000, actualCost: 6200000,
    completionPercentage: 72, isDelayed: false, delayDays: 0,
    startDate: '2024-02-01', expectedEndDate: '2025-06-30', customerName: 'Raj Kumar',
    predictedCost: 8200000, predictedCompletionDate: '2025-07-15',
    tasks: [
      { title: 'Foundation', status: 'COMPLETED', pct: 100 },
      { title: 'Structure', status: 'COMPLETED', pct: 100 },
      { title: 'Brickwork', status: 'IN_PROGRESS', pct: 65 },
      { title: 'Plumbing', status: 'IN_PROGRESS', pct: 40 },
      { title: 'Electrical', status: 'PENDING', pct: 0 },
      { title: 'Finishing', status: 'PENDING', pct: 0 },
    ],
    contractors: [
      { name: 'Arjun Mehta', role: 'Structural', rating: 4.8, status: 'Active' },
      { name: 'Pradeep Kumar', role: 'MEP', rating: 4.6, status: 'Active' },
    ],
    workers: 28,
    spendTrend: [
      { month: 'Feb', spend: 800000 }, { month: 'Mar', spend: 1500000 },
      { month: 'Apr-1', spend: 2800000 }, { month: 'Apr-2', spend: 4200000 },
      { month: 'May', spend: 5500000 }, { month: 'Jun', spend: 6200000 },
    ],
    materials: [
      { name: 'Cement', estimated: 380000, actual: 362000, unit: '950 bags' },
      { name: 'Steel', estimated: 1260000, actual: 1180000, unit: '18,000 kg' },
      { name: 'Bricks', estimated: 340000, actual: 310000, unit: '40,000 units' },
      { name: 'Sand & Aggregate', estimated: 280000, actual: 255000, unit: 'Bulk' },
    ],
  }
};

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');

  const project = PROJECT_DATA[id as string] || PROJECT_DATA['1'];
  const budgetPct = Math.round((project.actualCost / project.estimatedBudget) * 100);

  const tabs = ['overview', 'tasks', 'contractors', 'materials', 'documents'];

  return (
    <div className="space-y-6">
      {/* Back + header */}
      <div className="flex items-start gap-4">
        <button onClick={() => router.back()}
          className="p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-all mt-1">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="page-title">{project.name}</h1>
            <span className={cn('badge', getStatusColor(project.status))}>
              {project.status.replace('_', ' ')}
            </span>
            {project.isDelayed && (
              <span className="badge bg-red-500/10 text-red-400 border border-red-500/20">
                <AlertTriangle className="w-3 h-3" /> {project.delayDays}d delay
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 mt-1 text-sm text-slate-500 flex-wrap">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {project.city}, {project.state}</span>
            <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> {project.builtUpAreaSqft?.toLocaleString()} sqft · G+{project.numberOfFloors - 1}</span>
            <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {project.customerName}</span>
          </div>
        </div>
        <button className="btn-secondary text-sm">
          <Edit2 className="w-4 h-4" /> Edit
        </button>
      </div>

      {/* Top KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Estimated Budget', value: formatCurrency(project.estimatedBudget), icon: DollarSign, color: 'text-blue-400' },
          { label: 'Actual Cost', value: formatCurrency(project.actualCost), sub: `${budgetPct}% utilized`, icon: TrendingUp, color: budgetPct > 90 ? 'text-red-400' : 'text-brand-400' },
          { label: 'Completion', value: `${project.completionPercentage}%`, sub: 'Overall progress', icon: Activity, color: 'text-green-400' },
          { label: 'Due Date', value: formatDate(project.expectedEndDate), sub: project.startDate ? `Started ${formatDate(project.startDate)}` : '', icon: Calendar, color: 'text-purple-400' },
        ].map(kpi => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon className={cn('w-4 h-4', kpi.color)} />
                <span className="text-xs text-slate-500">{kpi.label}</span>
              </div>
              <div className={cn('text-lg font-bold font-mono', kpi.color)}>{kpi.value}</div>
              {kpi.sub && <div className="text-xs text-slate-500 mt-0.5">{kpi.sub}</div>}
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="card p-5">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-slate-300">Overall Completion</span>
          <span className="text-sm font-mono font-bold text-brand-400">{project.completionPercentage}%</span>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full transition-all duration-700"
            style={{ width: `${project.completionPercentage}%` }} />
        </div>
        <div className="flex justify-between text-xs text-slate-600 mt-1">
          <span>Start: {formatDate(project.startDate)}</span>
          <span>Target: {formatDate(project.expectedEndDate)}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-slate-700">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-2.5 text-sm font-medium capitalize transition-all border-b-2 -mb-px',
              activeTab === tab
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            )}>
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 animate-in">
          {/* Spend trend */}
          <div className="card p-5">
            <h3 className="section-title mb-4">Cumulative Spend</h3>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={project.spendTrend}>
                <defs>
                  <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
                <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={v => `₹${(v/100000).toFixed(0)}L`} />
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12 }}
                  formatter={(v: number) => [formatCurrency(v), 'Spent']} />
                <Area type="monotone" dataKey="spend" stroke="#f59e0b" fill="url(#spendGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Phase breakdown */}
          <div className="card p-5">
            <h3 className="section-title mb-4">Phase Progress</h3>
            <div className="space-y-3">
              {project.tasks.map((task: any) => (
                <div key={task.title}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300 flex items-center gap-1.5">
                      {task.status === 'COMPLETED' ? <CheckCircle className="w-3.5 h-3.5 text-green-400" /> :
                       task.status === 'IN_PROGRESS' ? <PlayCircle className="w-3.5 h-3.5 text-amber-400" /> :
                       <Clock className="w-3.5 h-3.5 text-slate-500" />}
                      {task.title}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{task.pct}%</span>
                  </div>
                  <div className="progress-bar h-1.5">
                    <div className={cn('progress-fill h-full',
                      task.status === 'COMPLETED' ? 'bg-green-500' :
                      task.status === 'IN_PROGRESS' ? 'bg-brand-500' : 'bg-slate-600')}
                      style={{ width: `${task.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tasks' && (
        <div className="space-y-3 animate-in">
          {project.tasks.map((task: any, i: number) => (
            <div key={i} className="card p-4 flex items-center gap-4">
              {task.status === 'COMPLETED' ? <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" /> :
               task.status === 'IN_PROGRESS' ? <PlayCircle className="w-5 h-5 text-amber-400 flex-shrink-0" /> :
               <Clock className="w-5 h-5 text-slate-500 flex-shrink-0" />}
              <div className="flex-1">
                <div className="font-medium text-slate-200">{task.title}</div>
                <div className="progress-bar mt-2 w-48">
                  <div className={cn('progress-fill', task.status === 'COMPLETED' ? 'bg-green-500' : 'bg-brand-500')}
                    style={{ width: `${task.pct}%` }} />
                </div>
              </div>
              <span className={cn('badge text-xs', getStatusColor(task.status))}>{task.status.replace('_', ' ')}</span>
              <span className="text-sm font-mono text-slate-400 w-10 text-right">{task.pct}%</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'contractors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in">
          {project.contractors.map((c: any) => (
            <div key={c.name} className="card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center text-xl font-bold text-brand-400">
                {c.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-slate-100">{c.name}</div>
                <div className="text-sm text-slate-500">{c.role} Contractor</div>
                <div className="flex items-center gap-1 mt-1 text-xs text-brand-400">
                  ★ {c.rating} rating
                </div>
              </div>
              <span className="badge bg-green-500/10 text-green-400 border border-green-500/20 text-xs">{c.status}</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'materials' && (
        <div className="card overflow-hidden animate-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-slate-500 uppercase tracking-wider border-b border-slate-700">
                  <th className="text-left p-4">Material</th>
                  <th className="text-right p-4">Quantity</th>
                  <th className="text-right p-4">Estimated</th>
                  <th className="text-right p-4">Actual</th>
                  <th className="text-right p-4">Variance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {project.materials.map((m: any) => {
                  const variance = m.estimated - m.actual;
                  return (
                    <tr key={m.name} className="hover:bg-slate-800/30">
                      <td className="p-4 font-medium text-slate-200">{m.name}</td>
                      <td className="p-4 text-right text-sm text-slate-400">{m.unit}</td>
                      <td className="p-4 text-right font-mono text-slate-300">{formatCurrency(m.estimated)}</td>
                      <td className="p-4 text-right font-mono text-slate-300">{formatCurrency(m.actual)}</td>
                      <td className={cn('p-4 text-right font-mono font-semibold', variance >= 0 ? 'text-green-400' : 'text-red-400')}>
                        {variance >= 0 ? '+' : ''}{formatCurrency(variance)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="card p-8 text-center animate-in">
          <FileText className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No documents uploaded yet</p>
          <p className="text-slate-600 text-sm mt-1">Upload plans, approvals, and bills</p>
          <Link href="/dashboard/documents" className="btn-primary inline-flex mt-4">
            Go to Documents
          </Link>
        </div>
      )}
    </div>
  );
}
