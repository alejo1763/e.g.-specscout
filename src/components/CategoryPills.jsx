import React from 'react';

export default function CategoryPills({ categories, active, onChange }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-1" role="tablist" aria-label="Categories">
      <div className="flex gap-2">
        {['All', ...categories].map((c) => (
          <button key={c} role="tab" aria-selected={active === c} onClick={() => onChange(c)}
            className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-semibold transition ${active === c ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-slate-900'}`}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
