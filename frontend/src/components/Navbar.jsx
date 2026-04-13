import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Plus, BookOpen, LogOut, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from './Toast';
import eduHubLogo from '../assets/eduhub-logo.svg';

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.info('You have been signed out.');
    navigate('/');
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-150 ${
      isActive
        ? 'text-blue-200'
        : 'text-slate-200 hover:text-white'
    }`;

  return (
    <nav className="navbar">
      <div className="navbar-shell" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div className="navbar-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>

          {/* ── Logo ── */}
          <Link to="/" className="navbar-brand" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <img
              src={eduHubLogo}
              alt="Mianwali EduHub logo"
              style={{
                width: 44,
                height: 44,
                objectFit: 'contain',
                flexShrink: 0,
                borderRadius: 12,
                background: '#fff',
                padding: 4,
                boxShadow: '0 2px 8px rgba(15, 23, 42, 0.18)',
              }}
            />
            <div>
              <div style={{ fontFamily: 'var(--font-body)', fontWeight: 800, fontSize: 15, color: '#fff', lineHeight: 1.1 }}>
                Mianwali EduHub
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.72)', fontWeight: 500 }}>
                School Admission System
              </div>
            </div>
          </Link>

          {/* ── Desktop Nav Links ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }} className="hidden md:flex">
            <NavLink to="/" className={linkClass} end>Home</NavLink>
            {isAuthenticated && (
              <>
                <NavLink to="/schools" className={linkClass}>All Schools</NavLink>
                {isAdmin && <NavLink to="/add-school" className={linkClass}>Add School</NavLink>}
              </>
            )}
          </div>

          {/* ── Auth Area ── */}
          <div className="navbar-actions" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {isAuthenticated ? (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setDropdownOpen((o) => !o)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.16)',
                    borderRadius: 10, padding: '6px 12px 6px 6px',
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                  className="hover:border-blue-300"
                >
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }}
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#fff', maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user?.name}
                  </span>
                  <ChevronDown size={14} color="rgba(255,255,255,0.76)" style={{ transition: 'transform 0.2s', transform: dropdownOpen ? 'rotate(180deg)' : 'none' }} />
                </button>

                {/* Dropdown */}
                {dropdownOpen && (
                  <div style={{
                    position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                    background: '#fff', border: '1px solid var(--slate-100)',
                    borderRadius: 12, boxShadow: 'var(--shadow-lg)',
                    minWidth: 180, padding: '6px 0', zIndex: 200,
                    animation: 'pageIn 0.2s ease both',
                  }}>
                    <div style={{ padding: '8px 14px 10px', borderBottom: '1px solid var(--slate-100)' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--slate-800)' }}>{user?.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--slate-500)', marginTop: 2 }}>{user?.email}</div>
                      <div style={{ marginTop: 6 }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '4px 8px',
                            borderRadius: 999,
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: '0.03em',
                            textTransform: 'uppercase',
                            background: isAdmin ? '#eff6ff' : '#f8fafc',
                            color: isAdmin ? '#1d4ed8' : '#475569',
                            border: `1px solid ${isAdmin ? '#bfdbfe' : '#e2e8f0'}`
                          }}
                        >
                          {isAdmin ? 'Admin' : 'User'}
                        </span>
                      </div>
                    </div>
                    {isAdmin && (
                      <Link
                        to="/add-school"
                        onClick={() => setDropdownOpen(false)}
                        style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px 14px', textDecoration: 'none', color: 'var(--slate-700)', fontSize: 14, fontWeight: 500, transition: 'background 0.15s' }}
                        className="hover:bg-slate-50"
                      >
                        <Plus size={15} /> Add School
                      </Link>
                    )}
                    <Link
                      to="/schools"
                      onClick={() => setDropdownOpen(false)}
                      style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px 14px', textDecoration: 'none', color: 'var(--slate-700)', fontSize: 14, fontWeight: 500 }}
                      className="hover:bg-slate-50"
                    >
                      <BookOpen size={15} /> All Schools
                    </Link>
                    <div style={{ height: 1, background: 'var(--slate-100)', margin: '4px 0' }} />
                    <button
                      onClick={handleLogout}
                      style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px 14px', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: 14, fontWeight: 500, width: '100%', textAlign: 'left' }}
                      className="hover:bg-red-50"
                    >
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="navbar-auth-links" style={{ display: 'flex', gap: 8 }}>
                <Link to="/login" className="btn-outline" style={{ padding: '8px 18px', fontSize: 14 }}>
                  Sign In
                </Link>
                <Link to="/signup" className="btn-primary" style={{ padding: '8px 18px', fontSize: 14 }}>
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: '#fff' }}
              className="md:hidden block"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        {mobileOpen && (
          <div style={{
            borderTop: '1px solid var(--slate-100)',
            padding: '12px 0 16px',
            display: 'flex', flexDirection: 'column', gap: 4,
            animation: 'pageIn 0.2s ease both',
          }}>
            <MobileLink to="/" onClick={() => setMobileOpen(false)}>Home</MobileLink>
            {isAuthenticated ? (
              <>
                <MobileLink to="/schools" onClick={() => setMobileOpen(false)}>All Schools</MobileLink>
                {isAdmin && <MobileLink to="/add-school" onClick={() => setMobileOpen(false)}>Add School</MobileLink>}
                <button
                  onClick={handleLogout}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'none', border: 'none', color: '#ef4444', fontWeight: 600, fontSize: 14, cursor: 'pointer', borderRadius: 8 }}
                >
                  <LogOut size={16} /> Sign Out
                </button>
              </>
            ) : (
              <>
                <MobileLink to="/login" onClick={() => setMobileOpen(false)}>Sign In</MobileLink>
                <MobileLink to="/signup" onClick={() => setMobileOpen(false)}>Sign Up</MobileLink>
              </>
            )}
          </div>
        )}
      </div>

      {/* Overlay to close dropdown */}
      {dropdownOpen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 150 }}
          onClick={() => setDropdownOpen(false)}
        />
      )}
    </nav>
  );
};

const MobileLink = ({ to, children, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    style={({ isActive }) => ({
      display: 'block',
      padding: '10px 12px',
      borderRadius: 8,
      textDecoration: 'none',
      fontSize: 14,
      fontWeight: 600,
      color: isActive ? 'var(--blue-200)' : 'rgba(255,255,255,0.88)',
      background: isActive ? 'rgba(255,255,255,0.10)' : 'transparent',
    })}
  >
    {children}
  </NavLink>
);

export default Navbar;
