'use client';
// src/app/(dashboard)/dashboard/budget/page.tsx
import { useState } from 'react';
import { formatCurrency, cn } from '@/lib/utils';
import {
  Wallet, TrendingUp, TrendingDown, AlertTriangle,
  Plus, ArrowUpRight, ArrowDownRight, BarChart2, Filter, X, Check
} from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Legend
} from 'recharts';

const PROJECTS_BUDGET = [
  { name: 'Raj Residency', estimated: 8500000, actual: 6200000, status: 'IN_PROGRESS' },
  { name: 'Green Valley', estimated: 12000000, actual: 1800000, status: 'PLANNING' },
  { name: 'Metro Hub', estimated: 25000000, actual: 14000000, status: 'IN_PROGRESS' },
  { name: 'Sunrise Villa', estimated: 4500000, actual: 4300000, status: 'COMPLETED' },
  { name: 'Tech Park P2', estimated: 18000000, actual: 7000000, status: 'ON_HOLD' },
];

const TRANSACTIONS = [
  { id: '1', desc: 'Cement Purchase - 500 bags', amount: 190000, type: 'EXPENSE', category: 'Materials', date: '2024-04-22', project: 'Raj Residency' },
  { id: '2', desc: 'Steel Rebar - 10 tonnes', amount: 700000, type: 'EXPENSE', category: 'Materials', date: '2024-04-20', project: 'Metro Hub' },
  { id: '3', desc: 'Contractor Payment - Foundation Phase', amount: 1500000, type: 'EXPENSE', category: 'Labour', date: '2024-04-18', project: 'Metro Hub' },
  { id: '4', desc: 'Customer Milestone Payment #3', amount: 2000000, type: 'INCOME', category: 'Payment', date: '2024-04-17', project: 'Raj Residency' },
  { id: '5', desc: 'Plumbing Materials', amount: 320000, type: 'EXPENSE', category: 'Materials', date: '2024-04-15', project: 'Green Valley' },
  { id: '6', desc: 'Worker Wages - April Week 2', amount: 280000, type: 'EXPENSE', category: 'Labour', date: '2024-04-14', project: 'Raj Residency' },
];

const MONTHLY_TREND = [
  { month: 'Nov', inflow: 3000000, outflow: 2100000 },
  { month: 'Dec', inflow: 4500000, outflow: 3800000 },
  { month: 'Jan', inflow: 5000000, outflow: 4200000 },
  { month: 'Feb', inflow: 3500000, outflow: 5100000 },
  { month: 'Mar', inflow: 6000000, outflow: 4800000 },
  { month: 'Apr', inflow: 4800000, outflow: 3900000 },
];

export default function BudgetPage() {
  const [showAdd, setShowAdd] = useState(false);

  const totalEstimated = PROJECTS_BUDGET.reduce((s, p) => s + p.estimated, 0);
  const totalActual = PROJECTS_BUDGET.reduce((s, p) => s + p.actual, 0);
  const totalSaved = totalEstimated - totalActual;
  const overBudget = PROJECTS_BUDGET.filter(p => p.actual > p.estimated);

  const budgetCompare = PROJECTS_BUDGET.map(p => ({
    name: p.name.split(' ').slice(0, 2).join(' '),
    estimated: p.estimated,
    actual: p.actual,
    variance: p.estimated - p.actual,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Budget Tracking</h1>
          <p className="text-muted mt-1">Monitor spending across all projects</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">
          <Plus className="w-4 h-4" /> Add Transaction
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Budget', value: formatCurrency(totalEstimated), icon: Wallet, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
          { label: 'Total Spent', value: formatCurrency(totalActual), icon: TrendingDown, color: 'text-brand-400 bg-brand-500/10 border-brand-500/20' },
          { label: 'Remaining', value: formatCurrency(totalSaved), icon: TrendingUp, color: 'text-green-400 bg-green-500/10 border-green-500/20' },
          { label: 'Over Budget', value: `${overBudget.length} projects`, icon: AlertTriangle, color: overBudget.length > 0 ? 'text-red-400 bg-red-500/10 border-red-500/20' : 'text-slate-400 bg-slate-700/50 border-slate-600/20' },
        ].map(card => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={cn('card p-5 border', card.color.split(' ')[2])}>
              <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', card.color.split(' ').slice(1, 3).join(' '))}>
                <Icon className={cn('w-4.5 h-4.5', card.color.split(' ')[0])} />
              </div>
              <div className={cn('text-xl font-bold font-mono', card.color.split(' ')[0])}>{card.value}</div>
              <div className="text-sm text-slate-400 mt-0.5">{card.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Budget vs Actual by project */}
        <div className="card p-5">
          <h3 className="section-title mb-1">Estimated vs Actual by Project</h3>
          <p className="text-muted mb-4">Budget performance comparison</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={budgetCompare} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }}
                tickFormatter={v => `₹${v >= 1000000 ? `${(v/1000000).toFixed(0)}M` : `${(v/1000).toFixed(0)}K`}`} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12 }}
                formatter={(v: number) => [formatCurrency(v), '']}
              />
              <Legend />
              <Bar dataKey="estimated" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Estimated" />
              <Bar dataKey="actual" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Actual" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly cash flow */}
        <div className="card p-5">
          <h3 className="section-title mb-1">Monthly Cash Flow</h3>
          <p className="text-muted mb-4">Income vs Expenditure</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={MONTHLY_TREND}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }}
                tickFormatter={v => `₹${(v/1000000).toFixed(1)}M`} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12 }}
                formatter={(v: number) => [formatCurrency(v), '']}
              />
              <Legend />
              <Line type="monotone" dataKey="inflow" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e' }} name="Inflow" />
              <Line type="monotone" dataKey="outflow" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} name="Outflow" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Project budget table */}
      <div className="card overflow-hidden">
        <div className="p-5 border-b border-slate-700">
          <h3 className="section-title">Project Budget Summary</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-slate-500 uppercase tracking-wider border-b border-slate-700">
                <th className="text-left p-4">Project</th>
                <th className="text-right p-4">Estimated</th>
                <th className="text-right p-4">Actual Spend</th>
                <th className="text-right p-4">Remaining</th>
                <th className="text-left p-4">Utilization</th>
                <th className="text-center p-4">Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {PROJECTS_BUDGET.map(p => {
                const util = Math.round((p.actual / p.estimated) * 100);
                const remaining = p.estimated - p.actual;
                const isOver = p.actual > p.estimated;
                return (
                  <tr key={p.name} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-4 font-medium text-slate-200">{p.name}</td>
                    <td className="p-4 text-right font-mono text-slate-300">{formatCurrency(p.estimated)}</td>
                    <td className="p-4 text-right font-mono text-slate-300">{formatCurrency(p.actual)}</td>
                    <td className={cn('p-4 text-right font-mono font-semibold', isOver ? 'text-red-400' : 'text-green-400')}>
                      {isOver ? `-${formatCurrency(Math.abs(remaining))}` : formatCurrency(remaining)}
                    </td>
                    <td className="p-4 w-48">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 progress-bar">
                          <div className={cn('progress-fill', util > 100 ? 'bg-red-500' : util > 85 ? 'bg-amber-500' : 'bg-green-500')}
                            style={{ width: `${Math.min(util, 100)}%` }} />
                        </div>
                        <span className="text-xs font-mono text-slate-400 w-10 text-right">{util}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      {isOver ? (
                        <span className="badge bg-red-500/10 text-red-400 border border-red-500/20 text-xs">
                          <AlertTriangle className="w-3 h-3" /> Over Budget
                        </span>
                      ) : util > 85 ? (
                        <span className="badge bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs">
                          Warning
                        </span>
                      ) : (
                        <span className="badge bg-green-500/10 text-green-400 border border-green-500/20 text-xs">
                          On Track
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent transactions */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-5">
          <h3 className="section-title">Recent Transactions</h3>
          <button className="btn-ghost text-sm">
            <Filter className="w-3.5 h-3.5" /> Filter
          </button>
        </div>
        <div className="space-y-2">
          {TRANSACTIONS.map(tx => (
            <div key={tx.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-800/40 transition-all">
              <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0',
                tx.type === 'INCOME' ? 'bg-green-500/10' : 'bg-red-500/10')}>
                {tx.type === 'INCOME'
                  ? <ArrowDownRight className="w-4 h-4 text-green-400" />
                  : <ArrowUpRight className="w-4 h-4 text-red-400" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-200 truncate">{tx.desc}</div>
                <div className="text-xs text-slate-500">{tx.project} · {tx.category} · {tx.date}</div>
              </div>
              <div className={cn('text-sm font-semibold font-mono flex-shrink-0',
                tx.type === 'INCOME' ? 'text-green-400' : 'text-red-400')}>
                {tx.type === 'INCOME' ? '+' : '-'}{formatCurrency(tx.amount)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-md p-6 slide-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Add Transaction</h2>
              <button onClick={() => setShowAdd(false)} className="p-2 hover:bg-slate-700 rounded-xl">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label">Transaction Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {['EXPENSE', 'INCOME'].map(t => (
                    <button key={t} type="button"
                      className={cn('p-3 rounded-xl border-2 font-medium text-sm transition-all',
                        t === 'EXPENSE'
                          ? 'border-red-500 bg-red-500/10 text-red-400'
                          : 'border-slate-700 text-slate-400 hover:border-slate-500')}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Project</label>
                <select className="input">
                  {PROJECTS_BUDGET.map(p => <option key={p.name}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Description</label>
                <input className="input" placeholder="e.g. Cement Purchase - 200 bags" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Amount (₹)</label>
                  <input type="number" className="input" placeholder="0" />
                </div>
                <div>
                  <label className="label">Date</label>
                  <input type="date" className="input" defaultValue={new Date().toISOString().split('T')[0]} />
                </div>
              </div>
              <div>
                <label className="label">Category</label>
                <select className="input">
                  {['Materials', 'Labour', 'Equipment', 'Services', 'Payment', 'Other'].map(c => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAdd(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={() => setShowAdd(false)} className="btn-primary flex-1 justify-center">
                <Check className="w-4 h-4" /> Save Transaction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
