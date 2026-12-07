import React, { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import CategoryPills from './components/CategoryPills.jsx';
import ProductCard from './components/ProductCard.jsx';
import ProductModal from './components/ProductModal.jsx';
import CompareTable from './components/CompareTable.jsx';
import LegalPage from './components/LegalPage.jsx';
import Footer from './components/Footer.jsx';
import { useCountry } from './hooks/useCountry.js';
import { searchProducts, CATEGORIES } from './services/productService.js';

const MAX_COMPARE = 3;

export default function App() {
  const { country, setCountry, detectedFrom } = useCountry();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [detail, setDetail] = useState(null);
  const [legal, setLegal] = useState(null);

  useEffect(() => {
    let alive = true;
    setStatus('loading');
    const t = setTimeout(() => {
      searchProducts({ query, category, country: country.code })
        .then((r) => { if (alive) { setProducts(r); setStatus('ready'); } })
        .catch(() => alive && setStatus('error'));
    }, 150); // debounce typing
    return () => { alive = false; clearTimeout(t); };
  }, [query, category, country.code]);

  // Keep selected products even if filtered out of the grid: store full objects by id lookup.
  const [known, setKnown] = useState({});
  useEffect(() => { setKnown((k) => ({ ...k, ...Object.fromEntries(products.map((p) => [p.id, p])) })); }, [products]);
  const selectedProducts = useMemo(() => selected.map((id) => known[id]).filter(Boolean), [selected, known]);

  const toggleSelect = (id) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length < MAX_COMPARE ? [...s, id] : s));

  const toggleCompareMode = () => {
    setCompareMode((m) => { if (m) setSelected([]); return !m; });
  };

  return (
    <div className="min-h-screen">
      <Header query={query} onQuery={setQuery} country={country} onCountry={setCountry} detectedFrom={detectedFrom}
        compareMode={compareMode} onToggleCompare={toggleCompareMode} />

      <main className="mx-auto max-w-7xl px-4 pb-28 pt-6">
        <section className="mb-6">
          <h1 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">Compare specs. Buy with confidence.</h1>
          <p className="mt-2 max-w-2xl text-slate-600">Side-by-side specifications for popular products, with live shipping availability for <strong>{country.name}</strong>.</p>
        </section>

        <CategoryPills categories={CATEGORIES} active={category} onChange={setCategory} />

        {compareMode && (
          <p className="mt-4 rounded-lg bg-brand-50 px-4 py-2 text-sm text-brand-700">
            Compare mode: tick up to {MAX_COMPARE} products ({selected.length}/{MAX_COMPARE} selected).
          </p>
        )}

        <div className="mt-6" aria-live="polite">
          {status === 'error' && <p className="rounded-lg bg-red-50 p-4 text-red-800">Couldn't load products. Please try again.</p>}
          {status === 'loading' && products.length === 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-96 animate-pulse rounded-xl bg-slate-200" />)}
            </div>
          )}
          {status === 'ready' && products.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-300 p-10 text-center text-slate-500">No products match “{query}”. Try a different search or category.</p>
          )}
          {products.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => {
                const isSel = selected.includes(p.id);
                return (
                  <ProductCard key={p.id} product={p} country={country} compareMode={compareMode}
                    selected={isSel} selectDisabled={!isSel && selected.length >= MAX_COMPARE}
                    onToggleCompare={toggleSelect} onOpen={setDetail} />
                );
              })}
            </div>
          )}
        </div>
      </main>

      {compareMode && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-4px_12px_rgba(0,0,0,.06)] backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <p className="truncate text-sm text-slate-600">
              {selectedProducts.length === 0 ? 'Select 2–3 products to compare' : selectedProducts.map((p) => p.brand + ' ' + p.title.split(' ').slice(1, 3).join(' ')).join('  ·  ')}
            </p>
            <button disabled={selected.length < 2} onClick={() => setShowCompare(true)}
              className="shrink-0 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-slate-300">
              Compare {selected.length > 0 ? `(${selected.length})` : ''}
            </button>
          </div>
        </div>
      )}

      <Footer onOpenPage={setLegal} />

      {detail && <ProductModal product={detail} country={country} onClose={() => setDetail(null)} />}
      {showCompare && selectedProducts.length >= 2 && (
        <CompareTable products={selectedProducts} country={country} onClose={() => setShowCompare(false)} onRemove={(id) => { toggleSelect(id); if (selected.length <= 2) setShowCompare(false); }} />
      )}
      {legal && <LegalPage page={legal} onClose={() => setLegal(null)} />}
    </div>
  );
}
