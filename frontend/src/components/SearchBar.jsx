import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CITIES, SCHOOL_TYPES } from '../data/schoolsData';

// ─── Search & Filter Bar ──────────────────────────────────────────────────────
const SearchBar = ({ filters, onChange, resultCount }) => {
  const set = (key, val) => onChange({ ...filters, [key]: val });

  const hasFilters = filters.search || filters.cityId || filters.type || filters.rating;

  const clearAll = () => onChange({ search: '', cityId: '', type: '', rating: '' });

  return (
    <div className="schools-search-card" style={{
      background: '#fff',
      border: '1.5px solid var(--slate-200)',
      borderRadius: 'var(--radius-lg)',
      padding: '16px 20px',
      boxShadow: 'var(--shadow-sm)',
    }}>
      {/* Search input */}
      <div style={{ position: 'relative', marginBottom: 14 }}>
        <Search size={16} style={{
          position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
          color: 'var(--slate-400)',
        }} />
        <input
          type="text"
          placeholder="Search schools, principals..."
          value={filters.search}
          onChange={(e) => set('search', e.target.value)}
          className="input-field"
          style={{ paddingLeft: 38, paddingRight: filters.search ? 34 : 14 }}
        />
        {filters.search && (
          <button
            onClick={() => set('search', '')}
            style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--slate-400)', lineHeight: 1 }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter row */}
      <div className="schools-search-row" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--slate-500)' }}>
          <SlidersHorizontal size={14} />
          <span style={{ fontSize: 13, fontWeight: 600 }}>Filter:</span>
        </div>

        {/* City filter */}
        <select
          value={filters.cityId}
          onChange={(e) => set('cityId', e.target.value)}
          className="input-field"
          style={{ width: 'auto', paddingTop: 8, paddingBottom: 8, fontSize: 13 }}
        >
          <option value="">All Cities</option>
          {CITIES.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        {/* Type filter */}
        <select
          value={filters.type}
          onChange={(e) => set('type', e.target.value)}
          className="input-field"
          style={{ width: 'auto', paddingTop: 8, paddingBottom: 8, fontSize: 13 }}
        >
          <option value="">All Types</option>
          {SCHOOL_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        {/* Rating filter */}
        <select
          value={filters.rating}
          onChange={(e) => set('rating', e.target.value)}
          className="input-field"
          style={{ width: 'auto', paddingTop: 8, paddingBottom: 8, fontSize: 13 }}
        >
          <option value="">Any Rating</option>
          <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
          <option value="4">⭐⭐⭐⭐+ 4+ Stars</option>
          <option value="3">⭐⭐⭐+ 3+ Stars</option>
        </select>

        {/* Clear + count */}
        <div className="schools-search-meta" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          {hasFilters && (
            <button
              onClick={clearAll}
              style={{ background: 'none', border: 'none', color: 'var(--blue-600)', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
            >
              Clear all
            </button>
          )}
          <span style={{ fontSize: 13, color: 'var(--slate-500)', fontWeight: 500, whiteSpace: 'nowrap' }}>
            {resultCount} {resultCount === 1 ? 'school' : 'schools'} found
          </span>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
