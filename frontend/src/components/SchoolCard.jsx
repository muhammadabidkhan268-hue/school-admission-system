import { useNavigate } from 'react-router-dom';
import { Mail, Users, DollarSign, Pencil, Trash2, Eye } from 'lucide-react';
import StarRating from './StarRating';
import { TYPE_COLORS } from '../data/schoolsData';
import { formatCurrency, truncate } from '../utils/helpers';

// ─── School Card ──────────────────────────────────────────────────────────────
const SchoolCard = ({ school, onEdit, onDelete, showActions = false }) => {
  const navigate = useNavigate();

  const handleView = () => navigate(`/school/${school.id}`);

  // Type-based accent color for the left border
  const accentColors = {
    Boys:              '#2563eb',
    Girls:             '#e11d48',
    'Co-Education':    '#16a34a',
    'Special Education': '#7c3aed',
  };
  const accent = accentColors[school.type] || '#2563eb';

  return (
    <article
      className="card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderLeft: `4px solid ${accent}`,
        borderRadius: 'var(--radius-lg)',
      }}
    >
      {/* Header */}
      <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid var(--slate-100)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: 'var(--slate-900)',
                margin: '0 0 8px',
                lineHeight: 1.3,
                cursor: 'pointer',
              }}
              onClick={handleView}
              className="hover:text-blue-600"
            >
              {school.name}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className={`badge ${TYPE_COLORS[school.type]}`}>
                {school.type}
              </span>
              <StarRating rating={school.rating} size={14} showLabel />
            </div>
          </div>
          {showActions && (
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              <ActionBtn onClick={onEdit} icon={<Pencil size={14} />} color="var(--blue-600)" bg="var(--blue-50)" title="Edit" />
              <ActionBtn onClick={onDelete} icon={<Trash2 size={14} />} color="#dc2626" bg="#fff1f2" title="Delete" />
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '14px 20px 18px', flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p style={{ fontSize: 13, color: 'var(--slate-500)', lineHeight: 1.6, margin: 0 }}>
          {truncate(school.description, 110)}
        </p>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          <Stat icon={<DollarSign size={13} />} label="Fee/mo" value={formatCurrency(school.monthlyFee)} />
          <Stat icon={<Users size={13} />} label="Students" value={school.students.toLocaleString()} />
          <Stat icon={<Mail size={13} />} label="Teachers" value={school.teachers} />
        </div>

        {/* Facilities */}
        {school.facilities?.length > 0 && (
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {school.facilities.map((f) => (
              <span key={f} className="facility-chip" style={{ fontSize: 11, padding: '3px 8px' }}>
                {f}
              </span>
            ))}
          </div>
        )}

        {/* View button */}
        <button
          onClick={handleView}
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center', padding: '10px 16px', marginTop: 4 }}
        >
          <Eye size={15} /> View Details
        </button>
      </div>
    </article>
  );
};

// ─── Sub-components ───────────────────────────────────────────────────────────
const Stat = ({ icon, label, value }) => (
  <div style={{
    background: 'var(--slate-50)',
    borderRadius: 8,
    padding: '8px 10px',
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--slate-400)' }}>
      {icon}
      <span style={{ fontSize: 11, fontWeight: 500 }}>{label}</span>
    </div>
    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--slate-800)' }}>{value}</div>
  </div>
);

const ActionBtn = ({ onClick, icon, color, bg, title }) => (
  <button
    onClick={onClick}
    title={title}
    style={{
      width: 32, height: 32, borderRadius: 8,
      background: bg, border: 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', color, transition: 'opacity 0.15s',
    }}
    className="hover:opacity-75"
  >
    {icon}
  </button>
);

export default SchoolCard;
