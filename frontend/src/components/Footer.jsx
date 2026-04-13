import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import eduHubLogo from '../assets/eduhub-logo.svg';

const Footer = () => {
  const { isAdmin } = useAuth();
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'var(--slate-900)',
        color: 'var(--slate-400)',
        paddingTop: 60,
        paddingBottom: 32,
        marginTop: 'auto',
      }}
    >
      <div className="footer-shell" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <img
                src={eduHubLogo}
                alt="Mianwali EduHub logo"
                style={{
                  width: 56,
                  height: 56,
                  objectFit: 'contain',
                  flexShrink: 0,
                  borderRadius: 12,
                  background: '#fff',
                  padding: 4,
                }}
              />
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, color: '#fff' }}>Mianwali EduHub</div>
                <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>School Admission System</div>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
              Connecting students with the best educational institutions across Mianwali district.
            </p>
            <div className="footer-socials" style={{ display: 'flex', gap: 10 }}>
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <button
                  key={i}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                    color: 'var(--slate-400)',
                  }}
                  className="hover:bg-white/10"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 14, marginBottom: 16, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Home', to: '/' },
                { label: 'All Schools', to: '/schools' },
                ...(isAdmin ? [{ label: 'Add School', to: '/add-school' }] : []),
                { label: 'Sign In', to: '/login' },
                { label: 'Register', to: '/signup' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    style={{ textDecoration: 'none', color: 'var(--slate-400)', fontSize: 14, transition: 'color 0.15s' }}
                    className="hover:text-blue-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 14, marginBottom: 16, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Cities
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Kamar Mushani', id: 'KmarMushani' },
                { label: 'Isa Khel', id: 'isa-khel' },
                { label: 'Kalabagh', id: 'kalabagh' },
                { label: 'Iskandarabad', id: 'iskandarabad' },
              ].map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/city/${c.id}`}
                    style={{ textDecoration: 'none', color: 'var(--slate-400)', fontSize: 14, transition: 'color 0.15s' }}
                    className="hover:text-blue-400"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 14, marginBottom: 16, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { Icon: MapPin, text: 'Mianwali District, Punjab, Pakistan' },
                { Icon: Mail, text: 'muhammadabidkhan268@gmail.com' },
                { Icon: Phone, text: '+92-3220996422' },
              ].map(({ Icon, text }, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <Icon size={15} style={{ marginTop: 2, flexShrink: 0, color: 'var(--blue-400)' }} />
                  <span style={{ fontSize: 14, lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', marginBottom: 24 }} />

        <div className="footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, margin: 0 }}>© {year} Mianwali EduHub. All rights reserved.</p>
          <p style={{ fontSize: 13, margin: 0 }}>Mianwali District · Punjab · Pakistan</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
