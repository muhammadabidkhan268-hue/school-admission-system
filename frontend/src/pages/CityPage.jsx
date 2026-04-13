import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, School, Filter } from 'lucide-react';
import { useState } from 'react';
import { useSchools } from '../context/SchoolContext';
import { CITIES, SCHOOL_TYPES, TYPE_COLORS } from '../data/schoolsData';
import SchoolCard from '../components/SchoolCard';

// ─── City Page ────────────────────────────────────────────────────────────────
const CityPage = () => {
  const { cityId } = useParams();
  const navigate = useNavigate();
  const { getSchoolsByCity } = useSchools();

  const city = CITIES.find((c) => c.id === cityId);
  const allSchools = getSchoolsByCity(cityId);

  const [activeType, setActiveType] = useState('');

  if (!city) {
    return (
      <div className="page-enter" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
        <h2 style={{ color: 'var(--slate-700)', fontFamily: 'var(--font-display)', fontSize: 28 }}>City not found</h2>
        <button className="btn-primary" onClick={() => navigate('/')}>Go Home</button>
      </div>
    );
  }

  const filtered = activeType ? allSchools.filter((s) => s.type === activeType) : allSchools;

  return (
    <div className="page-enter">
      {/* ── Hero banner ─────────────────────────────────────────────────────── */}
      <div className="city-hero" style={{ position: 'relative', height: 300, overflow: 'hidden' }}>
        <img
          src={city.image}
          alt={city.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(15,23,42,0.80) 0%, rgba(30,58,138,0.60) 50%, rgba(15,23,42,0.20) 100%)',
        }} />
        <div className="city-hero-content" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 48px', maxWidth: 1200, margin: '0 auto', left: 0, right: 0 }}>
          <button
            onClick={() => navigate('/')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.20)', borderRadius: 8, padding: '7px 14px', color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600, width: 'fit-content', marginBottom: 20 }}
          >
            <ArrowLeft size={14} /> Back to Home
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <MapPin size={15} color="#93c5fd" />
            <span style={{ fontSize: 13, color: '#93c5fd', fontWeight: 600 }}>Mianwali District</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 5vw, 52px)', color: '#fff', margin: '0 0 10px', fontWeight: 400 }}>
            {city.name}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, margin: 0, maxWidth: 480 }}>
            {city.description}
          </p>
          <div className="city-hero-stats" style={{ display: 'flex', gap: 20, marginTop: 22 }}>
            <StatPill icon={<School size={13} />} label={`${allSchools.length} Schools`} />
            <StatPill icon={<MapPin size={13} />} label={city.location} />
          </div>
        </div>
      </div>

      {/* ── Main content ─────────────────────────────────────────────────────── */}
      <div className="city-shell" style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 72px' }}>

        {/* Type filter tabs */}
        <div className="city-filter-bar" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--slate-500)', marginRight: 4 }}>
            <Filter size={14} />
            <span style={{ fontSize: 13, fontWeight: 600 }}>Filter:</span>
          </div>
          {['', ...SCHOOL_TYPES].map((type) => (
            <button
              key={type || 'all'}
              onClick={() => setActiveType(type)}
              style={{
                padding: '7px 16px',
                borderRadius: 99,
                border: '1.5px solid',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.18s',
                borderColor: activeType === type ? 'var(--blue-600)' : 'var(--slate-200)',
                background: activeType === type ? 'var(--blue-600)' : '#fff',
                color: activeType === type ? '#fff' : 'var(--slate-600)',
              }}
            >
              {type || 'All Types'}
            </button>
          ))}
          <span className="city-filter-count" style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--slate-500)', fontWeight: 500 }}>
            {filtered.length} of {allSchools.length} schools
          </span>
        </div>

        {/* School cards grid */}
        {filtered.length > 0 ? (
          <div
            className="card-stagger city-schools-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}
          >
            {filtered.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        ) : (
          <EmptyState message={`No ${activeType} schools found in ${city.name}.`} onClear={() => setActiveType('')} />
        )}
      </div>
    </div>
  );
};

// ─── Sub-components ───────────────────────────────────────────────────────────
const StatPill = ({ icon, label }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    background: 'rgba(255,255,255,0.12)',
    border: '1px solid rgba(255,255,255,0.18)',
    borderRadius: 99, padding: '5px 12px',
    color: '#fff', fontSize: 13, fontWeight: 500,
  }}>
    {icon} {label}
  </div>
);

const EmptyState = ({ message, onClear }) => (
  <div style={{ textAlign: 'center', padding: '72px 24px', color: 'var(--slate-400)' }}>
    <School size={48} style={{ marginBottom: 16, opacity: 0.4 }} />
    <p style={{ fontSize: 16, marginBottom: 16 }}>{message}</p>
    <button className="btn-outline" onClick={onClear}>Show all types</button>
  </div>
);

export default CityPage;
