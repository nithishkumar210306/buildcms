'use client';
// src/app/(dashboard)/dashboard/tasks/page.tsx
import { useState } from 'react';
import { cn, formatDate, getStatusColor } from '@/lib/utils';
import {
  CheckSquare, Plus, Calendar, User, Clock, AlertTriangle,
  CheckCircle, Circle, PlayCircle, Pause, X, Check, ChevronDown
} from 'lucide-react';

interface TaskDemo {
  id: string; title: string; projectName: string; category: string;
  status: string; assignedTo: string; dueDate: string; completionPercentage: number;
  estimatedCost: number;
}

const TASKS: TaskDemo[] = [
  { id: '1', title: 'Foundation excavation and soil testing', projectName: 'Raj Residency', category: 'FOUNDATION', status: 'COMPLETED', assignedTo: 'Arjun Mehta', dueDate: '2024-03-15', completionPercentage: 100, estimatedCost: 350000 },
  { id: '2', title: 'Column and beam casting - Ground floor', projectName: 'Raj Residency', category: 'STRUCTURE', status: 'COMPLETED', assignedTo: 'Arjun Mehta', dueDate: '2024-03-30', completionPercentage: 100, estimatedCost: 800000 },
  { id: '3', title: 'Brickwork - 1st to 3rd floor', projectName: 'Raj Residency', category: 'STRUCTURE', status: 'IN_PROGRESS', assignedTo: 'Suresh Balaji', dueDate: '2024-05-15', completionPercentage: 65, estimatedCost: 500000 },
  { id: '4', title: 'Plumbing rough-in work', projectName: 'Raj Residency', category: 'PLUMBING', status: 'IN_PROGRESS', assignedTo: 'Pradeep Kumar', dueDate: '2024-05-30', completionPercentage: 40, estimatedCost: 280000 },
  { id: '5', title: 'Electrical conduit laying', projectName: 'Metro Hub', category: 'ELECTRICAL', status: 'IN_PROGRESS', assignedTo: 'Pradeep Kumar', dueDate: '2024-06-01', completionPercentage: 30, estimatedCost: 420000 },
  { id: '6', title: 'Roofing and waterproofing', projectName: 'Metro Hub', category: 'ROOFING', status: 'PENDING', assignedTo: 'Suresh Balaji', dueDate: '2024-07-15', completionPercentage: 0, estimatedCost: 650000 },
  { id: '7', title: 'Interior wall plastering', projectName: 'Green Valley', category: 'FINISHING', status: 'PENDING', assignedTo: '', dueDate: '2024-08-01', completionPercentage: 0, estimatedCost: 380000 },
  { id: '8', title: 'Tile laying - All floors', projectName: 'Metro Hub', category: 'FINISHING', status: 'BLOCKED', assignedTo: 'Ravi Shankar', dueDate: '2024-06-30', completionPercentage: 0, estimatedCost: 720000 },
];

const CATEGORY_COLORS: Record<string, string> = {
  FOUNDATION: 'bg-amber-500/10 text-amber-400',
  STRUCTURE: 'bg-blue-500/10 text-blue-400',
  PLUMBING: 'bg-cyan-500/10 text-cyan-400',
  ELECTRICAL: 'bg-yellow-500/10 text-yellow-400',
  FINISHING: 'bg-purple-500/10 text-purple-400',
  ROOFING: 'bg-orange-500/10 text-orange-400',
  INTERIOR: 'bg-pink-500/10 text-pink-400',
};

const STATUS_ICONS: Record<string, React.ElementType> = {
  PENDING: Circle,
  IN_PROGRESS: PlayCircle,
  COMPLETED: CheckCircle,
  BLOCKED: Pause,
  CANCELLED: X,
};

export default function TasksPage() {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showAdd, setShowAdd] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const statuses = ['ALL', 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'BLOCKED'];
  const filtered = TASKS.filter(t => statusFilter === 'ALL' || t.status === statusFilter);

  const counts = {
    pending: TASKS.filter(t => t.status === 'PENDING').length,
    inProgress: TASKS.filter(t => t.status === 'IN_PROGRESS').length,
    completed: TASKS.filter(t => t.status === 'COMPLETED').length,
    blocked: TASKS.filter(t => t.status === 'BLOCKED').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Task Management</h1>
          <p className="text-muted mt-1">{TASKS.length} tasks across all projects</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">
          <Plus className="w-4 h-4" /> New Task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Pending', value: counts.pending, color: 'text-slate-400', bg: 'bg-slate-700/50' },
          { label: 'In Progress', value: counts.inProgress, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Completed', value: counts.completed, color: 'text-green-400', bg: 'bg-green-500/10' },
          { label: 'Blocked', value: counts.blocked, color: 'text-red-400', bg: 'bg-red-500/10' },
        ].map(stat => (
          <div key={stat.label} className="card p-4 text-center">
            <div className={cn('text-2xl font-bold font-mono', stat.color)}>{stat.value}</div>
            <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {statuses.map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={cn('px-3 py-1.5 rounded-xl text-sm font-medium transition-all',
              statusFilter === s ? 'bg-brand-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200')}>
            {s.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Tasks */}
      <div className="space-y-2">
        {filtered.map(task => {
          const StatusIcon = STATUS_ICONS[task.status] || Circle;
          const isExpanded = expandedId === task.id;

          return (
            <div key={task.id} className={cn('card transition-all', task.status === 'BLOCKED' && 'border-red-500/20')}>
              <div className="p-4 flex items-start gap-4 cursor-pointer"
                onClick={() => setExpandedId(isExpanded ? null : task.id)}>
                <StatusIcon className={cn('w-5 h-5 flex-shrink-0 mt-0.5',
                  task.status === 'COMPLETED' ? 'text-green-400' :
                  task.status === 'IN_PROGRESS' ? 'text-amber-400' :
                  task.status === 'BLOCKED' ? 'text-red-400' : 'text-slate-500')} />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-medium text-slate-200">{task.title}</span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-500">{task.projectName}</span>
                        <span className={cn('badge text-xs', CATEGORY_COLORS[task.category] || 'bg-slate-700 text-slate-400')}>
                          {task.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={cn('badge text-xs', getStatusColor(task.status))}>
                        {task.status.replace('_', ' ')}
                      </span>
                      <ChevronDown className={cn('w-4 h-4 text-slate-500 transition-transform', isExpanded && 'rotate-180')} />
                    </div>
                  </div>

                  {/* Progress bar */}
                  {task.status !== 'PENDING' && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">Progress</span>
                        <span className="text-slate-300 font-mono">{task.completionPercentage}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className={cn('progress-fill',
                          task.status === 'COMPLETED' ? 'bg-green-500' :
                          task.status === 'BLOCKED' ? 'bg-red-500' : 'bg-brand-500')}
                          style={{ width: `${task.completionPercentage}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-0 border-t border-slate-700/50 mt-0">
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="flex items-center gap-2 text-sm">
                      <User className="w-4 h-4 text-slate-500" />
                      <span className="text-slate-400">{task.assignedTo || 'Unassigned'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-slate-500" />
                      <span className="text-slate-400">Due: {formatDate(task.dueDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-slate-500 text-xs">Est. Cost:</span>
                      <span className="text-brand-400 font-mono text-sm">₹{task.estimatedCost.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button className="btn-secondary text-sm py-1.5 px-3">Edit</button>
                    <button className="btn-secondary text-sm py-1.5 px-3">Update Progress</button>
                    <button className="text-sm py-1.5 px-3 rounded-xl bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20 transition-all">
                      Mark Complete
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Task Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-lg p-6 slide-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Create New Task</h2>
              <button onClick={() => setShowAdd(false)} className="p-2 hover:bg-slate-700 rounded-xl">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label">Task Title</label>
                <input className="input" placeholder="e.g. Foundation excavation" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Project</label>
                  <select className="input">
                    {['Raj Residency', 'Green Valley Apts', 'Metro Hub'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Category</label>
                  <select className="input">
                    {['FOUNDATION', 'STRUCTURE', 'PLUMBING', 'ELECTRICAL', 'FINISHING', 'ROOFING'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Start Date</label>
                  <input type="date" className="input" />
                </div>
                <div>
                  <label className="label">Due Date</label>
                  <input type="date" className="input" />
                </div>
              </div>
              <div>
                <label className="label">Estimated Cost (₹)</label>
                <input type="number" className="input" placeholder="0" />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input min-h-[80px] resize-none" placeholder="Task description..." />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAdd(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={() => setShowAdd(false)} className="btn-primary flex-1 justify-center">
                <Check className="w-4 h-4" /> Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
