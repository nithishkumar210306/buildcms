'use client';
// src/app/(dashboard)/dashboard/contractors/page.tsx
import { useState } from 'react';
import { formatCurrency, cn } from '@/lib/utils';
import {
  Wrench, Search, Star, CheckCircle, Clock, MapPin,
  Phone, Mail, ExternalLink, Award, X, Check, Filter
} from 'lucide-react';

interface ContractorDemo {
  id: string; name: string; company: string; specializations: string[];
  yearsExperience: number; dailyRate: number; rating: number;
  reviews: number; completedProjects: number; status: string;
  city: string; phone: string; email: string; summary: string;
}

const DEMO_CONTRACTORS: ContractorDemo[] = [
  {
    id: '1', name: 'Arjun Mehta', company: 'Mehta Constructions Pvt Ltd',
    specializations: ['Foundation', 'Structure', 'RCC'], yearsExperience: 15,
    dailyRate: 8000, rating: 4.8, reviews: 47, completedProjects: 32,
    status: 'AVAILABLE', city: 'Chennai', phone: '9876543210', email: 'arjun@mehtaconstructions.com',
    summary: 'Experienced RCC specialist with 15 years in residential and commercial projects.'
  },
  {
    id: '2', name: 'Pradeep Kumar', company: 'Kumar Civil Works',
    specializations: ['Plumbing', 'Electrical', 'Interior'], yearsExperience: 10,
    dailyRate: 5500, rating: 4.6, reviews: 28, completedProjects: 21,
    status: 'BUSY', city: 'Bangalore', phone: '9845123456', email: 'pradeep@kumarcivil.in',
    summary: 'MEP contractor specializing in integrated plumbing and electrical systems.'
  },
  {
    id: '3', name: 'Suresh Balaji', company: 'Balaji Infra Solutions',
    specializations: ['Foundation', 'Structure', 'Roofing', 'Finishing'], yearsExperience: 20,
    dailyRate: 12000, rating: 4.9, reviews: 63, completedProjects: 58,
    status: 'AVAILABLE', city: 'Mumbai', phone: '9912345678', email: 'suresh@balaji-infra.com',
    summary: '20 years end-to-end construction experience. Expert in high-rise residential buildings.'
  },
  {
    id: '4', name: 'Ravi Shankar', company: 'Shankar Builders',
    specializations: ['Finishing', 'Interior', 'Painting'], yearsExperience: 8,
    dailyRate: 4000, rating: 4.4, reviews: 19, completedProjects: 15,
    status: 'AVAILABLE', city: 'Hyderabad', phone: '9823456789', email: 'ravi@shankarbuilders.com',
    summary: 'Interior finishing specialist with a focus on luxury residential projects.'
  },
  {
    id: '5', name: 'Mohammed Ali', company: 'Ali Construction Group',
    specializations: ['Structure', 'Foundation', 'Masonry'], yearsExperience: 12,
    dailyRate: 7000, rating: 4.7, reviews: 35, completedProjects: 27,
    status: 'AVAILABLE', city: 'Pune', phone: '9867543210', email: 'ali@aliconstruction.in',
    summary: 'Structural specialist for G+5 and above. Strong safety compliance record.'
  },
];

const SPEC_FILTERS = ['All', 'Foundation', 'Structure', 'Plumbing', 'Electrical', 'Interior', 'Finishing'];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <Star key={s} className={cn('w-3.5 h-3.5',
          s <= Math.floor(rating) ? 'text-brand-400 fill-brand-400' :
          s - 0.5 <= rating ? 'text-brand-400 fill-brand-400/50' : 'text-slate-600')} />
      ))}
      <span className="text-sm font-semibold text-slate-200 ml-1">{rating}</span>
    </div>
  );
}

export default function ContractorsPage() {
  const [search, setSearch] = useState('');
  const [specFilter, setSpecFilter] = useState('All');
  const [selected, setSelected] = useState<ContractorDemo | null>(null);
  const [hireModal, setHireModal] = useState<ContractorDemo | null>(null);

  const filtered = DEMO_CONTRACTORS.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase());
    const matchSpec = specFilter === 'All' || c.specializations.includes(specFilter);
    return matchSearch && matchSpec;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="page-title">Contractor Marketplace</h1>
        <p className="text-muted mt-1">Browse and hire verified contractors for your projects</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Contractors', value: DEMO_CONTRACTORS.length, color: 'text-blue-400' },
          { label: 'Available Now', value: DEMO_CONTRACTORS.filter(c => c.status === 'AVAILABLE').length, color: 'text-green-400' },
          { label: 'Avg. Rating', value: (DEMO_CONTRACTORS.reduce((s, c) => s + c.rating, 0) / DEMO_CONTRACTORS.length).toFixed(1), color: 'text-brand-400' },
        ].map(stat => (
          <div key={stat.label} className="card p-4 text-center">
            <div className={cn('text-2xl font-bold font-mono', stat.color)}>{stat.value}</div>
            <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="input pl-10" placeholder="Search contractors..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {SPEC_FILTERS.map(f => (
            <button key={f} onClick={() => setSpecFilter(f)}
              className={cn('px-3 py-2 rounded-xl text-sm font-medium transition-all',
                specFilter === f ? 'bg-brand-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200')}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(c => (
          <div key={c.id} className="card-hover p-5 flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/20 to-blue-500/20 border border-brand-500/20 flex items-center justify-center text-lg font-bold text-brand-400">
                  {c.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-slate-100">{c.name}</div>
                  <div className="text-xs text-slate-500 truncate max-w-[140px]">{c.company}</div>
                </div>
              </div>
              <span className={cn('badge text-xs', c.status === 'AVAILABLE'
                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                : 'bg-amber-500/10 text-amber-400 border border-amber-500/20')}>
                {c.status}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center justify-between">
              <StarRating rating={c.rating} />
              <span className="text-xs text-slate-500">{c.reviews} reviews</span>
            </div>

            {/* Specializations */}
            <div className="flex flex-wrap gap-1.5">
              {c.specializations.map(s => (
                <span key={s} className="badge bg-slate-700/80 text-slate-400 text-xs">{s}</span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-800/60 rounded-xl p-2">
                <div className="text-sm font-bold text-slate-200">{c.yearsExperience}y</div>
                <div className="text-xs text-slate-600">Experience</div>
              </div>
              <div className="bg-slate-800/60 rounded-xl p-2">
                <div className="text-sm font-bold text-slate-200">{c.completedProjects}</div>
                <div className="text-xs text-slate-600">Projects</div>
              </div>
              <div className="bg-slate-800/60 rounded-xl p-2">
                <div className="text-sm font-bold text-brand-400">₹{(c.dailyRate / 1000).toFixed(0)}K</div>
                <div className="text-xs text-slate-600">Per day</div>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5" /> {c.city}
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-1 border-t border-slate-700/60">
              <button onClick={() => setSelected(c)}
                className="btn-ghost flex-1 justify-center text-sm py-2">
                View Profile
              </button>
              <button onClick={() => setHireModal(c)}
                disabled={c.status !== 'AVAILABLE'}
                className="btn-primary flex-1 justify-center text-sm py-2">
                Hire
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Profile Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-lg p-6 slide-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-brand-500/20 flex items-center justify-center text-2xl font-bold text-brand-400">
                  {selected.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">{selected.name}</h2>
                  <p className="text-sm text-slate-400">{selected.company}</p>
                  <StarRating rating={selected.rating} />
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 hover:bg-slate-700 rounded-xl">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <p className="text-slate-400 text-sm mb-5 leading-relaxed">{selected.summary}</p>

            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: 'Experience', value: `${selected.yearsExperience} Years` },
                { label: 'Projects Done', value: selected.completedProjects },
                { label: 'Daily Rate', value: formatCurrency(selected.dailyRate) },
                { label: 'Reviews', value: `${selected.reviews} reviews` },
              ].map(item => (
                <div key={item.label} className="bg-slate-800/60 rounded-xl p-3">
                  <div className="text-xs text-slate-500">{item.label}</div>
                  <div className="text-sm font-semibold text-slate-200 mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="space-y-2 mb-5">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-slate-500" /> {selected.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="w-4 h-4 text-slate-500" /> {selected.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-slate-500" /> {selected.city}
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setSelected(null)} className="btn-secondary flex-1 justify-center">Close</button>
              <button onClick={() => { setHireModal(selected); setSelected(null); }}
                disabled={selected.status !== 'AVAILABLE'}
                className="btn-primary flex-1 justify-center">
                Hire Contractor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hire Modal */}
      {hireModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-md p-6 slide-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Hire {hireModal.name}</h2>
              <button onClick={() => setHireModal(null)} className="p-2 hover:bg-slate-700 rounded-xl">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label">Select Project</label>
                <select className="input">
                  <option>Raj Residency Block A</option>
                  <option>Green Valley Apartments</option>
                  <option>Metro Commercial Hub</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Start Date</label>
                  <input type="date" className="input" defaultValue={new Date().toISOString().split('T')[0]} />
                </div>
                <div>
                  <label className="label">End Date</label>
                  <input type="date" className="input" />
                </div>
              </div>
              <div>
                <label className="label">Contracted Amount (₹)</label>
                <input type="number" className="input" placeholder="Total contract value" />
              </div>
              <div>
                <label className="label">Scope of Work</label>
                <textarea className="input min-h-[80px] resize-none" placeholder="Describe the work scope..." />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setHireModal(null)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={() => setHireModal(null)} className="btn-primary flex-1 justify-center">
                <Check className="w-4 h-4" /> Confirm Hire
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
