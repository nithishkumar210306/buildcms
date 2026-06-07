'use client';
// src/app/(dashboard)/dashboard/workers/page.tsx
import { useState } from 'react';
import { formatCurrency, cn } from '@/lib/utils';
import {
  Users, Plus, Search, UserCheck, UserX, Clock,
  Calendar, DollarSign, Phone, Edit2, Trash2, X, Check
} from 'lucide-react';

interface WorkerDemo {
  id: string; name: string; phone: string; skillType: string;
  dailyWage: number; isActive: boolean; projectName: string;
  daysPresent: number; monthlyEarning: number;
}

const DEMO_WORKERS: WorkerDemo[] = [
  { id: '1', name: 'Ramu Naidu', phone: '9876543210', skillType: 'Mason', dailyWage: 750, isActive: true, projectName: 'Raj Residency', daysPresent: 22, monthlyEarning: 16500 },
  { id: '2', name: 'Selvam K', phone: '9845123456', skillType: 'Electrician', dailyWage: 900, isActive: true, projectName: 'Metro Commercial Hub', daysPresent: 20, monthlyEarning: 18000 },
  { id: '3', name: 'Abdul Karim', phone: '9912345678', skillType: 'Plumber', dailyWage: 850, isActive: true, projectName: 'Green Valley Apts', daysPresent: 18, monthlyEarning: 15300 },
  { id: '4', name: 'Suresh Babu', phone: '9867543210', skillType: 'Carpenter', dailyWage: 700, isActive: false, projectName: '—', daysPresent: 0, monthlyEarning: 0 },
  { id: '5', name: 'Venkat Rao', phone: '9823456789', skillType: 'Painter', dailyWage: 650, isActive: true, projectName: 'Sunrise Villa', daysPresent: 24, monthlyEarning: 15600 },
  { id: '6', name: 'Murugan P', phone: '9934567890', skillType: 'Steel Fixer', dailyWage: 800, isActive: true, projectName: 'Raj Residency', daysPresent: 21, monthlyEarning: 16800 },
];

const SKILLS = ['Mason', 'Electrician', 'Plumber', 'Carpenter', 'Painter', 'Steel Fixer', 'Helper', 'Welder', 'Tiler'];

export default function WorkersPage() {
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [attendanceWorkerId, setAttendanceWorkerId] = useState<string | null>(null);
  const [newWorker, setNewWorker] = useState({ name: '', phone: '', skillType: 'Mason', dailyWage: '' });

  const filtered = DEMO_WORKERS.filter(w =>
    !search || w.name.toLowerCase().includes(search.toLowerCase()) ||
    w.skillType.toLowerCase().includes(search.toLowerCase())
  );

  const totalWages = DEMO_WORKERS.filter(w => w.isActive).reduce((s, w) => s + w.monthlyEarning, 0);
  const activeCount = DEMO_WORKERS.filter(w => w.isActive).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Workers</h1>
          <p className="text-muted mt-1">{DEMO_WORKERS.length} workers registered</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">
          <Plus className="w-4 h-4" /> Add Worker
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Workers', value: DEMO_WORKERS.length, icon: Users, color: 'text-blue-400 bg-blue-500/10' },
          { label: 'Active', value: activeCount, icon: UserCheck, color: 'text-green-400 bg-green-500/10' },
          { label: 'Inactive', value: DEMO_WORKERS.length - activeCount, icon: UserX, color: 'text-slate-400 bg-slate-700/50' },
          { label: 'Monthly Payout', value: formatCurrency(totalWages), icon: DollarSign, color: 'text-brand-400 bg-brand-500/10' },
        ].map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-4 flex items-center gap-3">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', stat.color)}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-bold text-white font-mono">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          className="input pl-10 max-w-md" placeholder="Search workers, skills..." />
      </div>

      {/* Workers table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700 text-xs text-slate-500 uppercase tracking-wider">
                <th className="text-left p-4">Worker</th>
                <th className="text-left p-4">Skill</th>
                <th className="text-left p-4">Project</th>
                <th className="text-right p-4">Daily Wage</th>
                <th className="text-right p-4">Days Present</th>
                <th className="text-right p-4">Monthly Earning</th>
                <th className="text-center p-4">Status</th>
                <th className="text-center p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map(worker => (
                <tr key={worker.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 text-sm font-bold">
                        {worker.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-200">{worker.name}</div>
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <Phone className="w-3 h-3" /> {worker.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="badge bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs">
                      {worker.skillType}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-400">{worker.projectName}</td>
                  <td className="p-4 text-right font-mono text-sm text-slate-300">
                    ₹{worker.dailyWage.toLocaleString()}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1 text-sm text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" /> {worker.daysPresent}
                    </div>
                  </td>
                  <td className="p-4 text-right font-mono text-sm text-brand-400 font-semibold">
                    {worker.isActive ? formatCurrency(worker.monthlyEarning) : '—'}
                  </td>
                  <td className="p-4 text-center">
                    <span className={cn('badge text-xs', worker.isActive
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : 'bg-slate-700 text-slate-500')}>
                      {worker.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-1">
                      <button onClick={() => setAttendanceWorkerId(worker.id)}
                        className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-500 hover:text-green-400 transition-colors"
                        title="Mark attendance">
                        <Clock className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-500 hover:text-blue-400 transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Worker Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-md p-6 slide-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Add New Worker</h2>
              <button onClick={() => setShowAdd(false)} className="p-2 hover:bg-slate-700 rounded-xl">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label">Full Name</label>
                <input className="input" placeholder="Worker's full name"
                  value={newWorker.name} onChange={e => setNewWorker(w => ({ ...w, name: e.target.value }))} />
              </div>
              <div>
                <label className="label">Phone Number</label>
                <input className="input" placeholder="+91 XXXXX XXXXX"
                  value={newWorker.phone} onChange={e => setNewWorker(w => ({ ...w, phone: e.target.value }))} />
              </div>
              <div>
                <label className="label">Skill Type</label>
                <select className="input" value={newWorker.skillType}
                  onChange={e => setNewWorker(w => ({ ...w, skillType: e.target.value }))}>
                  {SKILLS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Daily Wage (₹)</label>
                <input type="number" className="input" placeholder="e.g. 750"
                  value={newWorker.dailyWage} onChange={e => setNewWorker(w => ({ ...w, dailyWage: e.target.value }))} />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAdd(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button className="btn-primary flex-1 justify-center">
                <Check className="w-4 h-4" /> Add Worker
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Attendance Modal */}
      {attendanceWorkerId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-sm p-6 slide-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Mark Attendance</h2>
              <button onClick={() => setAttendanceWorkerId(null)} className="p-2 hover:bg-slate-700 rounded-xl">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            {(() => {
              const w = DEMO_WORKERS.find(w => w.id === attendanceWorkerId)!;
              return (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-800/60 rounded-xl">
                    <div className="font-medium text-slate-200">{w.name}</div>
                    <div className="text-sm text-slate-500">{w.skillType} · ₹{w.dailyWage}/day</div>
                  </div>
                  <div>
                    <label className="label">Date</label>
                    <input type="date" className="input" defaultValue={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div>
                    <label className="label">Hours Worked</label>
                    <input type="number" className="input" defaultValue="8" min="0" max="16" step="0.5" />
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setAttendanceWorkerId(null)}
                      className="flex-1 btn-secondary justify-center">Cancel</button>
                    <button onClick={() => setAttendanceWorkerId(null)}
                      className="flex-1 btn-primary justify-center">
                      <Check className="w-4 h-4" /> Mark Present
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
