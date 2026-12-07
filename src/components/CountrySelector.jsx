import React, { useEffect, useRef, useState } from 'react';
import { COUNTRIES, flagUrl } from '../config/countries.js';

function Flag({ code }) {
  return <img src={flagUrl(code)} alt="" width="20" height="15" className="inline-block h-[15px] w-5 rounded-sm object-cover ring-1 ring-slate-200" onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} />;
}

export default function CountrySelector({ country, onChange, detectedFrom }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const box = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);

  const list = COUNTRIES.filter((c) => c.name.toLowerCase().includes(filter.toLowerCase()));
  const tierA = list.filter((c) => c.tier === 'A');
  const tierB = list.filter((c) => c.tier === 'B');

  const Row = ({ c }) => (
    <li>
      <button type="button" onClick={() => { onChange(c.code); setOpen(false); setFilter(''); }}
        className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-slate-100 ${c.code === country.code ? 'bg-brand-50 font-semibold' : ''}`}>
        <Flag code={c.code} /> {c.name}
      </button>
    </li>
  );

  return (
    <div className="relative" ref={box}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open}
        title={detectedFrom === 'manual' ? 'Manually selected' : 'Auto-detected — click to change'}
        className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:border-slate-900">
        <Flag code={country.code} />
        <span className="max-w-[9rem] truncate">{country.name}</span>
        <span aria-hidden="true" className="text-slate-400">▾</span>
      </button>
      {open && (
        <div className="absolute right-0 z-40 mt-2 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <input autoFocus value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search country…" className="w-full border-b border-slate-200 px-3 py-2 text-sm outline-none" />
          <ul role="listbox" className="max-h-72 overflow-y-auto py-1">
            {tierA.length > 0 && <li className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wide text-emerald-700">Amazon ships here</li>}
            {tierA.map((c) => <Row key={c.code} c={c} />)}
            {tierB.length > 0 && <li className="px-3 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wide text-amber-700">No direct Amazon shipping</li>}
            {tierB.map((c) => <Row key={c.code} c={c} />)}
            {list.length === 0 && <li className="px-3 py-3 text-sm text-slate-500">No match</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
