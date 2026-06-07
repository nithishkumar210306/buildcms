'use client';
// src/app/(dashboard)/dashboard/estimation/page.tsx
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import api from '@/lib/api';
import { CostEstimationResponse, BuildingType } from '@/types';
import { formatCurrency, cn } from '@/lib/utils';
import {
  Calculator, Sparkles, Building2, Layers, MapPin,
  CheckCircle, Clock, TrendingUp, ChevronDown, Info,
  Package, Zap, AlertCircle
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const BUILDING_TYPES: { value: BuildingType; label: string }[] = [
  { value: 'RESIDENTIAL_HOUSE', label: 'Residential House' },
  { value: 'APARTMENT', label: 'Apartment Complex' },
  { value: 'VILLA', label: 'Villa / Bungalow' },
  { value: 'DUPLEX', label: 'Duplex' },
  { value: 'COMMERCIAL', label: 'Commercial Building' },
  { value: 'INDUSTRIAL', label: 'Industrial Structure' },
  { value: 'WAREHOUSE', label: 'Warehouse' },
];

const QUALITY_OPTIONS = [
  { value: 'BASIC', label: 'Basic', desc: 'Economy construction', color: 'border-slate-600 hover:border-slate-400' },
  { value: 'STANDARD', label: 'Standard', desc: 'Good quality materials', color: 'border-blue-500/40 hover:border-blue-400' },
  { value: 'PREMIUM', label: 'Premium', desc: 'High-end finishes', color: 'border-brand-500/40 hover:border-brand-400' },
  { value: 'LUXURY', label: 'Luxury', desc: 'Top-tier materials', color: 'border-purple-500/40 hover:border-purple-400' },
];

const PIE_COLORS = ['#f59e0b', '#3b82f6', '#8b5cf6', '#06b6d4', '#22c55e', '#ef4444', '#f97316', '#64748b', '#84cc16'];

export default function EstimationPage() {
  const [form, setForm] = useState({
    buildingType: 'RESIDENTIAL_HOUSE' as BuildingType,
    builtUpAreaSqft: '',
    numberOfFloors: '1',
    city: '',
    constructionQuality: 'STANDARD',
  });
  const [result, setResult] = useState<CostEstimationResponse | null>(null);

  const mutation = useMutation({
    mutationFn: async (data: typeof form) => {
      // Demo: simulate API response
      await new Promise(r => setTimeout(r, 1200));
      const area = parseFloat(data.builtUpAreaSqft);
      const floors = parseInt(data.numberOfFloors);
      const qualityMult = { BASIC: 1800, STANDARD: 2500, PREMIUM: 3500, LUXURY: 5000 }[data.constructionQuality] || 2500;
      const cityMult = data.city.toUpperCase() === 'MUMBAI' ? 1.4 : data.city.toUpperCase() === 'BANGALORE' ? 1.25 : 1.0;
      const floorMult = floors <= 1 ? 1.0 : 1.0 + (floors - 1) * 0.08;
      const costPerSqft = qualityMult * cityMult * floorMult;
      const total = area * costPerSqft;

      return {
        totalEstimatedCost: total,
        costPerSqft,
        estimatedDurationMonths: Math.max(3, Math.ceil(area / 1500)),
        constructionQuality: data.constructionQuality,
        aiConfidenceScore: data.city ? '92%' : '78%',
        materials: [
          { materialName: 'Cement (OPC 53 Grade)', quantity: Math.round(area * 0.4), unit: 'Bags', unitCost: 380 * cityMult, totalCost: Math.round(area * 0.4) * 380 * cityMult },
          { materialName: 'TMT Steel Bars', quantity: Math.round(area * 45), unit: 'Kg', unitCost: 70 * cityMult, totalCost: Math.round(area * 45) * 70 * cityMult },
          { materialName: 'Bricks / AAC Blocks', quantity: Math.round(area * 8), unit: 'Units', unitCost: 8.5 * cityMult, totalCost: Math.round(area * 8) * 8.5 * cityMult },
          { materialName: 'River Sand / M-Sand', quantity: Math.round(area * 1.2), unit: 'CFT', unitCost: 45 * cityMult, totalCost: Math.round(area * 1.2) * 45 * cityMult },
          { materialName: 'Coarse Aggregate', quantity: Math.round(area * 0.9), unit: 'CFT', unitCost: 55 * cityMult, totalCost: Math.round(area * 0.9) * 55 * cityMult },
          { materialName: 'Floor & Wall Tiles', quantity: Math.round(area * 0.8), unit: 'Sqft', unitCost: 75 * cityMult, totalCost: Math.round(area * 0.8) * 75 * cityMult },
        ],
        costBreakdown: {
          'Foundation & Structure': total * 0.30,
          'Brickwork & Masonry': total * 0.15,
          'Roofing': total * 0.10,
          'Plumbing': total * 0.08,
          'Electrical': total * 0.07,
          'Flooring & Tiling': total * 0.10,
          'Doors & Windows': total * 0.07,
          'Painting & Finishing': total * 0.08,
          'Miscellaneous': total * 0.05,
        },
        suggestions: [
          floors > 3 ? 'For G+3 and above, consider RCC framed structure for better stability.' : null,
          total > 5000000 ? 'Consider phased construction to manage cash flow effectively.' : null,
          'Allocate 10-15% of budget as contingency for unforeseen expenses.',
          'Get at least 3 contractor quotes before finalizing.',
        ].filter(Boolean) as string[],
      } as CostEstimationResponse;
    },
    onSuccess: setResult,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.builtUpAreaSqft || parseFloat(form.builtUpAreaSqft) < 100) return;
    mutation.mutate(form);
  };

  const pieData = result
    ? Object.entries(result.costBreakdown).map(([name, value]) => ({ name, value: Math.round(value) }))
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-brand-400" /> AI Cost Estimation Engine
        </h1>
        <p className="text-muted mt-1">Get instant, AI-powered construction cost estimates with material breakdown</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Form */}
        <div className="xl:col-span-2">
          <form onSubmit={handleSubmit} className="card p-6 space-y-5">
            <h2 className="section-title flex items-center gap-2">
              <Calculator className="w-5 h-5 text-brand-400" /> Project Parameters
            </h2>

            {/* Building type */}
            <div>
              <label className="label">Building Type</label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 z-10" />
                <select value={form.buildingType}
                  onChange={e => setForm(f => ({ ...f, buildingType: e.target.value as BuildingType }))}
                  className="input pl-10 appearance-none cursor-pointer">
                  {BUILDING_TYPES.map(bt => <option key={bt.value} value={bt.value}>{bt.label}</option>)}
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              </div>
            </div>

            {/* Area */}
            <div>
              <label className="label">Built-up Area (sqft)</label>
              <input type="number" min="100" max="1000000"
                value={form.builtUpAreaSqft}
                onChange={e => setForm(f => ({ ...f, builtUpAreaSqft: e.target.value }))}
                className="input" placeholder="e.g. 2000" required />
            </div>

            {/* Floors */}
            <div>
              <label className="label">Number of Floors</label>
              <div className="relative">
                <Layers className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input type="number" min="1" max="50"
                  value={form.numberOfFloors}
                  onChange={e => setForm(f => ({ ...f, numberOfFloors: e.target.value }))}
                  className="input pl-10" />
              </div>
            </div>

            {/* City */}
            <div>
              <label className="label">City <span className="text-slate-600 text-xs">(for location pricing)</span></label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input type="text" value={form.city}
                  onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  className="input pl-10" placeholder="e.g. Mumbai, Bangalore" />
              </div>
            </div>

            {/* Quality */}
            <div>
              <label className="label">Construction Quality</label>
              <div className="grid grid-cols-2 gap-2">
                {QUALITY_OPTIONS.map(q => (
                  <button key={q.value} type="button"
                    onClick={() => setForm(f => ({ ...f, constructionQuality: q.value }))}
                    className={cn(
                      'p-3 rounded-xl border-2 text-left transition-all',
                      form.constructionQuality === q.value
                        ? 'border-brand-500 bg-brand-500/10'
                        : cn('border-slate-700 bg-slate-800/40', q.color)
                    )}>
                    <div className="text-sm font-semibold text-slate-200">{q.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{q.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" disabled={mutation.isPending || !form.builtUpAreaSqft}
              className="btn-primary w-full justify-center py-3">
              {mutation.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Calculating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Calculate Estimate
                </span>
              )}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="xl:col-span-3 space-y-4">
          {!result && !mutation.isPending && (
            <div className="card p-16 text-center">
              <Calculator className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-400 font-medium">Enter project details to get an estimate</p>
              <p className="text-slate-600 text-sm mt-1">Our AI engine will calculate materials, costs, and timeline</p>
            </div>
          )}

          {mutation.isPending && (
            <div className="card p-16 text-center">
              <div className="w-12 h-12 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin mx-auto mb-4" />
              <p className="text-slate-300 font-medium">Analyzing your project...</p>
              <p className="text-slate-500 text-sm mt-1">AI is calculating cost estimates</p>
            </div>
          )}

          {result && (
            <>
              {/* Summary cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="card p-4 border border-brand-500/20">
                  <div className="text-xs text-slate-500 mb-1">Total Estimate</div>
                  <div className="text-xl font-bold text-brand-400 font-mono">
                    {formatCurrency(result.totalEstimatedCost)}
                  </div>
                </div>
                <div className="card p-4">
                  <div className="text-xs text-slate-500 mb-1">Cost / Sqft</div>
                  <div className="text-xl font-bold text-blue-400 font-mono">
                    ₹{Math.round(result.costPerSqft).toLocaleString()}
                  </div>
                </div>
                <div className="card p-4">
                  <div className="text-xs text-slate-500 mb-1">Duration</div>
                  <div className="text-xl font-bold text-purple-400 font-mono">
                    {result.estimatedDurationMonths} mo
                  </div>
                </div>
              </div>

              {/* AI confidence */}
              <div className="card p-4 flex items-center gap-3 border border-green-500/20">
                <div className="w-9 h-9 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-200">AI Confidence Score: <span className="text-green-400 font-bold">{result.aiConfidenceScore}</span></div>
                  <div className="text-xs text-slate-500">Based on market data, location, and historical projects</div>
                </div>
              </div>

              {/* Cost breakdown pie */}
              <div className="card p-5">
                <h3 className="section-title mb-4">Cost Breakdown by Phase</h3>
                <div className="flex gap-4">
                  <ResponsiveContainer width="50%" height={200}>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={85}
                        dataKey="value" paddingAngle={2}>
                        {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12 }}
                        formatter={(v: number) => [formatCurrency(v), '']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex-1 space-y-2">
                    {pieData.map((item, i) => (
                      <div key={item.name} className="flex items-center gap-2 text-xs">
                        <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                        <span className="text-slate-400 flex-1 truncate">{item.name}</span>
                        <span className="text-slate-300 font-mono font-medium">{formatCurrency(item.value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Materials table */}
              <div className="card p-5">
                <h3 className="section-title mb-4 flex items-center gap-2">
                  <Package className="w-4 h-4 text-brand-400" /> Material Quantities & Cost
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-slate-500 text-xs border-b border-slate-700">
                        <th className="text-left pb-2">Material</th>
                        <th className="text-right pb-2">Qty</th>
                        <th className="text-right pb-2">Unit Rate</th>
                        <th className="text-right pb-2">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {result.materials.map((m) => (
                        <tr key={m.materialName} className="hover:bg-slate-800/30">
                          <td className="py-2.5 text-slate-300">{m.materialName}</td>
                          <td className="py-2.5 text-right text-slate-400 font-mono">
                            {m.quantity.toLocaleString()} <span className="text-slate-600 text-xs">{m.unit}</span>
                          </td>
                          <td className="py-2.5 text-right text-slate-400 font-mono">
                            ₹{Math.round(m.unitCost).toLocaleString()}
                          </td>
                          <td className="py-2.5 text-right text-brand-400 font-mono font-semibold">
                            {formatCurrency(m.totalCost)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Suggestions */}
              {result.suggestions.length > 0 && (
                <div className="card p-5 border border-blue-500/20">
                  <h3 className="section-title mb-3 flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-400" /> AI Recommendations
                  </h3>
                  <ul className="space-y-2">
                    {result.suggestions.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                        <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
