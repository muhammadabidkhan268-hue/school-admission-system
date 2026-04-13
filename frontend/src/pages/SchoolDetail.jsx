import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Mail, Phone, User, DollarSign, Users, BookOpen,
  Award, School, CheckCircle2, Building2, FlaskConical, Monitor,
  Bike, Bus, MapPin, Calendar,
} from 'lucide-react';
import { useSchools } from '../context/SchoolContext';
import { CITIES, TYPE_COLORS } from '../data/schoolsData';
import StarRating from '../components/StarRating';
import { formatCurrency } from '../utils/helpers';

// ─── School Detail Page ───────────────────────────────────────────────────────
const SchoolDetail = () => {
  const { schoolId } = useParams();
  const navigate = useNavigate();
  const { getSchoolById } = useSchools();

  const school = getSchoolById(schoolId);
  const city = school ? CITIES.find((c) => c.id === school.cityId) : null;

  if (!school) {
    return (
      <div className="page-enter" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--slate-700)' }}>School not found</h2>
        <button className="btn-primary" onClick={() => navigate('/schools')}>Browse Schools</button>
      </div>
    );
  }

  // Accent color by type
  const accents = {
    Boys:              { main: '#2563eb', light: '#eff6ff', text: '#1e40af' },
    Girls:             { main: '#e11d48', light: '#fff1f2', text: '#9f1239' },
    'Co-Education':    { main: '#16a34a', light: '#f0fdf4', text: '#166534' },
    'Special Education': { main: '#7c3aed', light: '#faf5ff', text: '#6b21a8' },
  };
  const accent = accents[school.type] || accents.Boys;

  // Facility icon map
  const facilityIcons = {
    Library: {
      icon: <BookOpen size={18} />,
      label: 'Library',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80',
    },
    'Science Lab': {
      icon: <FlaskConical size={18} />,
      label: 'Science Lab',
      image: 'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&w=600&q=80',
    },
    'Computer Lab': {
      icon: <Monitor size={18} />,
      label: 'Computer Lab',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    },
    Playground: {
      icon: <Bike size={18} />,
      label: 'Playground',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80',
    },
    Transport: {
      icon: <Bus size={18} />,
      label: 'Transport',
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80',
    },
  };

  return (
    <div className="page-enter">

      {/* ── Top accent bar ─────────────────────────────────────────────────── */}
      <div style={{ height: 6, background: `linear-gradient(90deg, ${accent.main}, ${accent.main}aa)` }} />

      {/* ── Breadcrumb + back ─────────────────────────────────────────────── */}
      <div style={{ background: '#fff', borderBottom: '1px solid var(--slate-100)', padding: '12px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--slate-500)' }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--slate-500)' }}>Home</Link>
          <span>/</span>
          {city && <Link to={`/city/${city.id}`} style={{ textDecoration: 'none', color: 'var(--slate-500)' }}>{city.name}</Link>}
          <span>/</span>
          <span style={{ color: 'var(--slate-800)', fontWeight: 500 }}>{school.name}</span>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '36px 24px 72px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 32, alignItems: 'start' }}>

          {/* ── LEFT COLUMN ─────────────────────────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* Header card */}
            <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--slate-100)', overflow: 'hidden' }}>
              {/* Color band */}
              <div style={{ height: 80, background: `linear-gradient(135deg, ${accent.main}22, ${accent.main}08)`, borderBottom: `1px solid ${accent.main}20`, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 16 }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: accent.main, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 16px ${accent.main}44` }}>
                  <School size={26} color="#fff" />
                </div>
                <span className={`badge ${TYPE_COLORS[school.type]}`} style={{ fontSize: 13 }}>{school.type} School</span>
              </div>
              <div style={{ padding: '24px 28px' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 30px)', color: 'var(--slate-900)', margin: '0 0 12px', lineHeight: 1.2 }}>
                  {school.name}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                  <StarRating rating={school.rating} size={20} showLabel />
                  {school.established && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--slate-500)', fontSize: 13 }}>
                      <Calendar size={13} />
                      Est. {school.established}
                    </div>
                  )}
                  {city && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--slate-500)', fontSize: 13 }}>
                      <MapPin size={13} />
                      {city.name}, Mianwali
                    </div>
                  )}
                </div>
                <p style={{ fontSize: 15, color: 'var(--slate-600)', lineHeight: 1.7, margin: 0 }}>{school.description}</p>
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
              {[
                { icon: <DollarSign size={20} />, label: 'Monthly Fee', value: formatCurrency(school.monthlyFee), color: '#16a34a', bg: '#f0fdf4' },
                { icon: <Users size={20} />,      label: 'Students',    value: school.students.toLocaleString(), color: '#2563eb', bg: '#eff6ff' },
                { icon: <User size={20} />,       label: 'Teachers',    value: school.teachers,                 color: '#7c3aed', bg: '#faf5ff' },
                { icon: <Award size={20} />,      label: 'Rating',      value: `${school.rating}/5`,            color: '#d97706', bg: '#fffbeb' },
              ].map(({ icon, label, value, color, bg }) => (
                <div key={label} style={{ background: bg, borderRadius: 'var(--radius-lg)', padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>
                    {icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--slate-900)' }}>{value}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--slate-500)', marginTop: 2 }}>{label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Facilities */}
            {school.facilities?.length > 0 && (
              <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--slate-100)', padding: '24px 28px' }}>
                <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--slate-900)', margin: '0 0 18px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Building2 size={18} color="var(--blue-600)" /> Facilities
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14 }}>
                  {school.facilities.map((f) => {
                    const fi = facilityIcons[f];
                    return fi ? (
                      <div key={f} style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--slate-100)', background: '#fff', boxShadow: 'var(--shadow-sm)' }}>
                        <div
                          style={{
                            height: 108,
                            backgroundImage: `linear-gradient(to top, rgba(15,23,42,0.18), rgba(15,23,42,0.02)), url(${fi.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          }}
                        />
                        <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 8, color: accent.text, background: accent.light }}>
                          <span style={{ display: 'inline-flex', width: 32, height: 32, alignItems: 'center', justifyContent: 'center', borderRadius: 10, background: '#fff', color: accent.main, boxShadow: 'var(--shadow-sm)' }}>
                            {fi.icon}
                          </span>
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--slate-900)' }}>{fi.label}</div>
                            <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>Available at this school</div>
                          </div>
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>
                {/* Missing facilities */}
                <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {Object.keys(facilityIcons).filter((f) => !school.facilities.includes(f)).map((f) => (
                    <div key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'var(--slate-50)', borderRadius: 99, fontSize: 13, color: 'var(--slate-400)', border: '1px solid var(--slate-200)', textDecoration: 'line-through' }}>
                      {facilityIcons[f].icon} {f}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT COLUMN ─────────────────────────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Contact card */}
            <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--slate-100)', padding: '24px' }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--slate-900)', margin: '0 0 20px' }}>
                Contact Information
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <ContactRow icon={<User size={16} />} label="Principal" value={school.principalName} color={accent.main} />
                <ContactRow icon={<Phone size={16} />} label="Contact" value={school.principalContact} color={accent.main} isLink={`tel:${school.principalContact}`} />
                <ContactRow icon={<Mail size={16} />} label="Email" value={school.email} color={accent.main} isLink={`mailto:${school.email}`} />
                {city && <ContactRow icon={<MapPin size={16} />} label="Location" value={`${city.name}, Mianwali`} color={accent.main} />}
              </div>
            </div>

            {/* Quick actions */}
            <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--slate-100)', padding: '20px 24px' }}>
              <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--slate-900)', margin: '0 0 14px' }}>Quick Actions</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a href={`mailto:${school.email}`} className="btn-primary" style={{ justifyContent: 'center', padding: '11px' }}>
                  <Mail size={15} /> Email School
                </a>
                <a href={`tel:${school.principalContact}`} className="btn-outline" style={{ justifyContent: 'center', padding: '10px' }}>
                  <Phone size={15} /> Call Principal
                </a>
                <button
                  onClick={() => navigate(city ? `/city/${city.id}` : '/schools')}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '10px', background: 'var(--slate-50)', border: '1.5px solid var(--slate-200)', borderRadius: 'var(--radius-md)', color: 'var(--slate-700)', fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.18s' }}
                >
                  <ArrowLeft size={15} /> Back to {city?.name || 'Schools'}
                </button>
              </div>
            </div>

            {/* School summary card */}
            <div style={{ background: accent.light, borderRadius: 'var(--radius-lg)', border: `1px solid ${accent.main}22`, padding: '20px 24px' }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: accent.text, margin: '0 0 12px' }}>At a Glance</h3>
              {[
                { label: 'School Type', value: school.type },
                { label: 'District',    value: 'Mianwali' },
                { label: 'City',        value: city?.name || '—' },
                { label: 'Facilities',  value: `${school.facilities?.length || 0} available` },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: `1px solid ${accent.main}15` }}>
                  <span style={{ fontSize: 13, color: 'var(--slate-500)' }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: accent.text }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Sub-components ───────────────────────────────────────────────────────────
const ContactRow = ({ icon, label, value, color, isLink }) => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
    <div style={{ width: 34, height: 34, borderRadius: 9, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, flexShrink: 0 }}>
      {icon}
    </div>
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>{label}</div>
      {isLink ? (
        <a href={isLink} style={{ fontSize: 14, fontWeight: 500, color: color, textDecoration: 'none' }}>{value}</a>
      ) : (
        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--slate-800)' }}>{value}</div>
      )}
    </div>
  </div>
);

export default SchoolDetail;
