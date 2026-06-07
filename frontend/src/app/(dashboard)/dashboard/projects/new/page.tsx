'use client';
// src/app/(dashboard)/dashboard/projects/new/page.tsx
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Building2, MapPin, Layers, DollarSign, Calendar,
  CheckCircle, ArrowRight, ArrowLeft, Sparkles, HardHat
} from 'lucide-react';
import toast from 'react-hot-toast';

const BUILDING_TYPES = [
  { value: 'RESIDENTIAL_HOUSE', label: 'Residential House', icon: '🏠' },
  { value: 'APARTMENT', label: 'Apartment Complex', icon: '🏢' },
  { value: 'VILLA', label: 'Villa / Bungalow', icon: '🏡' },
  { value: 'DUPLEX', label: 'Duplex', icon: '🏘' },
  { value: 'COMMERCIAL', label: 'Commercial', icon: '🏬' },
  { value: 'INDUSTRIAL', label: 'Industrial', icon: '🏭' },
];

const STEPS = ['Type & Details', 'Location', 'Size & Budget', 'Timeline'];

export default function NewProjectPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '', description: '', buildingType: '',
    address: '', city: '', state: '', pinCode: '',
    landAreaSqft: '', builtUpAreaSqft: '', numberOfFloors: '1',
    estimatedBudget: '', startDate: '', expectedEndDate: '',
  });
  const [loading, setLoading] = useState(false);

  const update = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }));

  const canNext = () => {
    if (step === 0) return form.name && form.buildingType;
    if (step === 1) return form.address && form.city;
    if (step === 2) return form.estimatedBudget;
    return true;
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1000)); // simulate API
      toast.success('Project created successfully!');
      router.push('/dashboard/projects');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="page-title flex items-center gap-2">
          <HardHat className="w-6 h-6 text-brand-400" /> Create New Project
        </h1>
        <p className="text-muted mt-1">Set up your construction project in a few steps</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all flex-shrink-0',
              i < step ? 'bg-green-500 text-white' :
              i === step ? 'bg-brand-500 text-white ring-4 ring-brand-500/20' :
              'bg-slate-800 text-slate-500'
            )}>
              {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
            </div>
            <span className={cn('text-sm hidden sm:block', i === step ? 'text-slate-200 font-medium' : 'text-slate-500')}>{s}</span>
            {i < STEPS.length - 1 && (
              <div className={cn('h-0.5 flex-1 rounded transition-all', i < step ? 'bg-green-500' : 'bg-slate-700')} />
            )}
          </div>
        ))}
      </div>

      {/* Form card */}
      <div className="card p-6">
        {/* Step 0 - Type & Details */}
        {step === 0 && (
          <div className="space-y-5 animate-in">
            <h2 className="section-title">Project Type & Details</h2>
            <div>
              <label className="label">Project Name *</label>
              <input value={form.name} onChange={e => update('name', e.target.value)}
                className="input" placeholder="e.g. Sunrise Residency Block B" />
            </div>
            <div>
              <label className="label">Building Type *</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {BUILDING_TYPES.map(bt => (
                  <button key={bt.value} type="button" onClick={() => update('buildingType', bt.value)}
                    className={cn(
                      'p-3 rounded-xl border-2 text-left transition-all flex items-center gap-2',
                      form.buildingType === bt.value
                        ? 'border-brand-500 bg-brand-500/10'
                        : 'border-slate-700 bg-slate-800/40 hover:border-slate-600'
                    )}>
                    <span className="text-lg">{bt.icon}</span>
                    <span className="text-sm font-medium text-slate-300">{bt.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">Description</label>
              <textarea value={form.description} onChange={e => update('description', e.target.value)}
                className="input min-h-[80px] resize-none" placeholder="Brief project description..." />
            </div>
          </div>
        )}

        {/* Step 1 - Location */}
        {step === 1 && (
          <div className="space-y-5 animate-in">
            <h2 className="section-title flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-400" /> Project Location
            </h2>
            <div>
              <label className="label">Street Address *</label>
              <input value={form.address} onChange={e => update('address', e.target.value)}
                className="input" placeholder="Plot No., Street, Area" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">City *</label>
                <input value={form.city} onChange={e => update('city', e.target.value)}
                  className="input" placeholder="e.g. Chennai" />
              </div>
              <div>
                <label className="label">State</label>
                <input value={form.state} onChange={e => update('state', e.target.value)}
                  className="input" placeholder="e.g. Tamil Nadu" />
              </div>
            </div>
            <div>
              <label className="label">PIN Code</label>
              <input value={form.pinCode} onChange={e => update('pinCode', e.target.value)}
                className="input" placeholder="600001" maxLength={6} />
            </div>
          </div>
        )}

        {/* Step 2 - Size & Budget */}
        {step === 2 && (
          <div className="space-y-5 animate-in">
            <h2 className="section-title flex items-center gap-2">
              <Building2 className="w-4 h-4 text-brand-400" /> Size & Budget
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Land Area (sqft)</label>
                <input type="number" value={form.landAreaSqft} onChange={e => update('landAreaSqft', e.target.value)}
                  className="input" placeholder="e.g. 2400" />
              </div>
              <div>
                <label className="label">Built-up Area (sqft)</label>
                <input type="number" value={form.builtUpAreaSqft} onChange={e => update('builtUpAreaSqft', e.target.value)}
                  className="input" placeholder="e.g. 1800" />
              </div>
            </div>
            <div>
              <label className="label">Number of Floors</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15].map(n => (
                  <button key={n} type="button" onClick={() => update('numberOfFloors', String(n))}
                    className={cn(
                      'w-10 h-10 rounded-xl text-sm font-medium transition-all',
                      form.numberOfFloors === String(n) ? 'bg-brand-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    )}>
                    G+{n - 1}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label flex items-center gap-2">
                Estimated Budget (₹) *
                {form.builtUpAreaSqft && (
                  <span className="text-xs text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-full">
                    <Sparkles className="w-3 h-3 inline mr-1" />
                    AI estimate: ₹{(parseFloat(form.builtUpAreaSqft) * 2500).toLocaleString()}
                  </span>
                )}
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input type="number" value={form.estimatedBudget} onChange={e => update('estimatedBudget', e.target.value)}
                  className="input pl-10" placeholder="e.g. 5000000" />
              </div>
            </div>
          </div>
        )}

        {/* Step 3 - Timeline */}
        {step === 3 && (
          <div className="space-y-5 animate-in">
            <h2 className="section-title flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-400" /> Project Timeline
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Start Date</label>
                <input type="date" value={form.startDate} onChange={e => update('startDate', e.target.value)}
                  className="input" />
              </div>
              <div>
                <label className="label">Expected End Date</label>
                <input type="date" value={form.expectedEndDate} onChange={e => update('expectedEndDate', e.target.value)}
                  className="input" />
              </div>
            </div>

            {/* Summary */}
            <div className="bg-slate-800/60 rounded-2xl p-5 space-y-3 mt-4">
              <h3 className="text-sm font-semibold text-slate-300">Project Summary</h3>
              {[
                { label: 'Project Name', value: form.name },
                { label: 'Type', value: form.buildingType.replace('_', ' ') },
                { label: 'Location', value: `${form.city}, ${form.state}`.replace(', ', form.state ? ', ' : '') },
                { label: 'Area', value: form.builtUpAreaSqft ? `${parseInt(form.builtUpAreaSqft).toLocaleString()} sqft` : '—' },
                { label: 'Budget', value: form.estimatedBudget ? `₹${parseInt(form.estimatedBudget).toLocaleString()}` : '—' },
              ].map(item => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-slate-500">{item.label}</span>
                  <span className="text-slate-200 font-medium">{item.value || '—'}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button onClick={() => step === 0 ? router.back() : setStep(s => s - 1)}
          className="btn-secondary">
          <ArrowLeft className="w-4 h-4" /> {step === 0 ? 'Cancel' : 'Back'}
        </button>
        {step < STEPS.length - 1 ? (
          <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
            className="btn-primary">
            Next <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button onClick={handleSubmit} disabled={loading} className="btn-primary">
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Create Project
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
