import { useNavigate } from 'react-router-dom';
import { MapPin, School, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSchools } from '../context/SchoolContext';
import { useToast } from './Toast';

// ─── City Card ────────────────────────────────────────────────────────────────
const CityCard = ({ city }) => {
  const { isAuthenticated } = useAuth();
  const { schools } = useSchools();
  const navigate = useNavigate();
  const toast = useToast();
  const schoolCount = schools.filter((school) => school.cityId === city.id).length;

  const handleGetInfo = () => {
    if (!isAuthenticated) {
      toast.info('Please sign in to explore schools.');
      navigate('/login');
      return;
    }
    navigate(`/city/${city.id}`);
  };

  return (
    <article className="card city-card" style={{ display: 'flex', flexDirection: 'column', cursor: 'default' }}>
      {/* Image */}
      <div className="city-card-media" style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
        <img
          className="city-card-image"
          src={city.image}
          alt={city.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.45s ease' }}
        />
        {/* Overlay gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(15,23,42,0.65) 0%, transparent 60%)',
        }} />
        {/* City name over image */}
        <div style={{ position: 'absolute', bottom: 14, left: 16 }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 22,
            fontWeight: 400,
            color: '#fff',
            margin: 0,
            textShadow: '0 1px 4px rgba(0,0,0,0.4)',
          }}>
            {city.name}
          </h3>
        </div>
        {/* School count badge */}
        <div className="city-card-count" style={{
          position: 'absolute', top: 12, right: 12,
          background: 'rgba(37,99,235,0.88)',
          borderRadius: 99, padding: '4px 10px',
          display: 'flex', alignItems: 'center', gap: 5,
        }}>
          <School size={12} color="#fff" />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>
            {schoolCount} Schools
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="city-card-body" style={{ padding: '18px 20px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <MapPin size={14} color="var(--blue-500)" />
          <span style={{ fontSize: 13, color: 'var(--slate-500)', fontWeight: 500 }}>
            {city.location}
          </span>
        </div>

        <p style={{ fontSize: 14, color: 'var(--slate-600)', lineHeight: 1.6, margin: 0, flex: 1 }}>
          {city.description}
        </p>

        <button
          onClick={handleGetInfo}
          className="btn-primary city-card-button"
          style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
        >
          Explore Schools <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
};

export default CityCard;
