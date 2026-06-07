'use client';
// src/app/(dashboard)/dashboard/documents/page.tsx
import { useState } from 'react';
import { cn, formatDate } from '@/lib/utils';
import {
  FileText, Upload, Search, FolderOpen, Download, Eye,
  Trash2, File, FileImage, FileCode, FilePdf, X, Check,
  Plus, Filter, Clock, HardDrive
} from 'lucide-react';

interface DocDemo {
  id: string; name: string; type: string; size: string;
  project: string; category: string; uploadedBy: string;
  uploadedAt: string; url: string;
}

const DOCS: DocDemo[] = [
  { id: '1', name: 'Raj_Residency_FloorPlan_v2.pdf', type: 'pdf', size: '4.2 MB', project: 'Raj Residency', category: 'Plans', uploadedBy: 'Admin', uploadedAt: '2024-04-20', url: '#' },
  { id: '2', name: 'Foundation_Approval_Letter.pdf', type: 'pdf', size: '1.1 MB', project: 'Raj Residency', category: 'Approvals', uploadedBy: 'Admin', uploadedAt: '2024-04-18', url: '#' },
  { id: '3', name: 'Site_Progress_April_Week3.jpg', type: 'image', size: '3.8 MB', project: 'Metro Hub', category: 'Progress Photos', uploadedBy: 'Contractor', uploadedAt: '2024-04-22', url: '#' },
  { id: '4', name: 'Cement_Bill_Batch4.pdf', type: 'pdf', size: '0.5 MB', project: 'Raj Residency', category: 'Bills', uploadedBy: 'Admin', uploadedAt: '2024-04-19', url: '#' },
  { id: '5', name: 'Green_Valley_StructuralDrawing.dwg', type: 'dwg', size: '12.4 MB', project: 'Green Valley', category: 'Plans', uploadedBy: 'Architect', uploadedAt: '2024-04-15', url: '#' },
  { id: '6', name: 'MetroHub_Electrical_Layout.pdf', type: 'pdf', size: '2.7 MB', project: 'Metro Hub', category: 'Plans', uploadedBy: 'Engineer', uploadedAt: '2024-04-12', url: '#' },
  { id: '7', name: 'Site_Inspection_Report_March.pdf', type: 'pdf', size: '1.9 MB', project: 'Tech Park P2', category: 'Reports', uploadedBy: 'Inspector', uploadedAt: '2024-03-31', url: '#' },
  { id: '8', name: 'Worker_Contract_Template.docx', type: 'doc', size: '0.3 MB', project: 'General', category: 'Contracts', uploadedBy: 'HR', uploadedAt: '2024-03-20', url: '#' },
];

const CATEGORIES = ['All', 'Plans', 'Approvals', 'Bills', 'Progress Photos', 'Reports', 'Contracts'];

function FileIcon({ type }: { type: string }) {
  const cls = 'w-8 h-8';
  if (type === 'pdf') return <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center"><FileText className={cn(cls, 'text-red-400')} /></div>;
  if (type === 'image') return <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center"><FileImage className={cn(cls, 'text-blue-400')} /></div>;
  if (type === 'dwg') return <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center"><FileCode className={cn(cls, 'text-green-400')} /></div>;
  return <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center"><File className={cn(cls, 'text-slate-400')} /></div>;
}

export default function DocumentsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showUpload, setShowUpload] = useState(false);
  const [dragging, setDragging] = useState(false);

  const filtered = DOCS.filter(d => {
    const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.project.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || d.category === category;
    return matchSearch && matchCat;
  });

  const totalSize = '26.4 MB';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Document Management</h1>
          <p className="text-muted mt-1">{DOCS.length} files · {totalSize} total</p>
        </div>
        <button onClick={() => setShowUpload(true)} className="btn-primary">
          <Upload className="w-4 h-4" /> Upload Files
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Files', value: DOCS.length, icon: FileText, color: 'text-blue-400 bg-blue-500/10' },
          { label: 'Plans & Drawings', value: DOCS.filter(d => d.category === 'Plans').length, icon: FolderOpen, color: 'text-brand-400 bg-brand-500/10' },
          { label: 'Bills & Receipts', value: DOCS.filter(d => d.category === 'Bills').length, icon: File, color: 'text-green-400 bg-green-500/10' },
          { label: 'Storage Used', value: totalSize, icon: HardDrive, color: 'text-purple-400 bg-purple-500/10' },
        ].map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-4 flex items-center gap-3">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', stat.color.split(' ')[1])}>
                <Icon className={cn('w-5 h-5', stat.color.split(' ')[0])} />
              </div>
              <div>
                <div className="text-lg font-bold text-white font-mono">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="input pl-10" placeholder="Search documents..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={cn('px-3 py-2 rounded-xl text-sm font-medium transition-all',
                category === c ? 'bg-brand-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200')}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Files grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map(doc => (
          <div key={doc.id} className="card-hover p-4 flex items-start gap-3 group">
            <FileIcon type={doc.type} />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-slate-200 truncate group-hover:text-white">{doc.name}</div>
              <div className="flex items-center gap-2 mt-1">
                <span className="badge bg-slate-700/80 text-slate-400 text-xs">{doc.category}</span>
                <span className="text-xs text-slate-600">{doc.size}</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">{doc.project}</div>
              <div className="flex items-center gap-1 text-xs text-slate-600 mt-0.5">
                <Clock className="w-3 h-3" /> {formatDate(doc.uploadedAt)} · {doc.uploadedBy}
              </div>
            </div>
            <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-500 hover:text-blue-400 transition-colors" title="Preview">
                <Eye className="w-3.5 h-3.5" />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-500 hover:text-green-400 transition-colors" title="Download">
                <Download className="w-3.5 h-3.5" />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-500 hover:text-red-400 transition-colors" title="Delete">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-lg p-6 slide-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Upload Documents</h2>
              <button onClick={() => setShowUpload(false)} className="p-2 hover:bg-slate-700 rounded-xl">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={e => { e.preventDefault(); setDragging(false); }}
              className={cn(
                'border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer',
                dragging ? 'border-brand-500 bg-brand-500/10' : 'border-slate-600 hover:border-slate-500 hover:bg-slate-800/40'
              )}>
              <Upload className="w-10 h-10 text-slate-500 mx-auto mb-3" />
              <p className="text-slate-300 font-medium">Drop files here or click to browse</p>
              <p className="text-slate-500 text-sm mt-1">PDF, DWG, Images, DOC up to 50MB each</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div>
                <label className="label">Project</label>
                <select className="input">
                  {['Raj Residency', 'Green Valley', 'Metro Hub', 'General'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Category</label>
                <select className="input">
                  {CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowUpload(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={() => setShowUpload(false)} className="btn-primary flex-1 justify-center">
                <Upload className="w-4 h-4" /> Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
