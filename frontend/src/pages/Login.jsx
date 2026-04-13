import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import eduHubLogo from '../assets/eduhub-logo.svg';

const LOGIN_HERO_IMAGE = 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1400&q=80';

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  if (isAuthenticated) {
    navigate('/', { replace: true });
    return null;
  }

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
    else if (form.password.length < 6) e.password = 'At least 6 characters.';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    const result = await login(form);
    setLoading(false);

    if (result.success) {
      toast.success('Welcome back! Signed in successfully.');
      navigate('/', { replace: true });
    } else {
      toast.error(result.error);
      setErrors({ form: result.error });
    }
  };

  const set = (k) => (e) => {
    setForm((p) => ({ ...p, [k]: e.target.value }));
    setErrors((p) => ({ ...p, [k]: '', form: '' }));
  };

  return (
    <div className="page-enter auth-shell auth-layout" style={{ minHeight: '100vh', display: 'flex' }}>
      <div
        className="auth-visual hero-pattern"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 48,
          minHeight: '100vh',
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: `linear-gradient(120deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.60) 45%, rgba(30,64,175,0.30) 100%), url(${LOGIN_HERO_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(15,23,42,0.16), rgba(15,23,42,0.02) 30%, rgba(15,23,42,0.18) 100%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -70,
            right: -70,
            width: 320,
            height: 320,
            borderRadius: '50%',
            background: 'rgba(96,165,250,0.16)',
            filter: 'blur(12px)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: 400, textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 20,
              background: 'rgba(255,255,255,0.14)',
              border: '1px solid rgba(255,255,255,0.24)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 28px',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              padding: 8,
            }}
          >
            <img
              src={eduHubLogo}
              alt="Mianwali EduHub logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 14, background: '#fff' }}
            />
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 36,
              fontWeight: 400,
              color: '#fff',
              margin: '0 0 16px',
              lineHeight: 1.15,
              textShadow: '0 10px 24px rgba(15,23,42,0.36)',
            }}
          >
            Mianwali EduHub
          </h1>
          <p
            style={{
              color: 'rgba(255,255,255,0.90)',
              fontSize: 16,
              lineHeight: 1.7,
              margin: 0,
              textShadow: '0 4px 18px rgba(15,23,42,0.24)',
            }}
          >
            Connecting families with the best schools across Mianwali district, all in one clear platform.
          </p>
          <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginTop: 40 }}>
            {[['17', 'Schools'], ['4', 'Cities'], ['4K+', 'Students']].map(([val, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 26, fontWeight: 800, color: '#fff' }}>{val}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)', fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="auth-form-wrap"
        style={{
          width: '100%',
          maxWidth: 560,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '36px 28px',
        }}
      >
        <div className="auth-card" style={{ width: '100%', padding: 16 }}>
          <div className="auth-soft-panel auth-form-panel" style={{ padding: '34px 30px' }}>
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 14px', borderRadius: 999, background: 'var(--blue-50)', border: '1px solid var(--blue-100)', color: 'var(--blue-700)', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 14 }}>
                Secure Access
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 400, color: 'var(--slate-900)', margin: '0 0 8px' }}>
                Welcome back
              </h2>
              <p style={{ color: 'var(--slate-500)', fontSize: 15, margin: 0 }}>
                Sign in as a user or admin from this same page to continue.
              </p>
            </div>

            {errors.form && (
              <div
                style={{
                  background: '#fff1f2',
                  border: '1px solid #fecdd3',
                  borderRadius: 14,
                  padding: '12px 14px',
                  color: '#be123c',
                  fontSize: 14,
                  marginBottom: 20,
                }}
              >
                {errors.form}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
          <FieldGroup label="Email address" error={errors.email}>
            <div style={{ position: 'relative' }}>
              <Mail size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={set('email')}
                className={`input-field ${errors.email ? 'error' : ''}`}
                style={{ paddingLeft: 38 }}
                autoComplete="email"
              />
            </div>
          </FieldGroup>

          <FieldGroup label="Password" error={errors.password} style={{ marginTop: 18 }}>
            <div style={{ position: 'relative' }}>
              <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
              <input
                type={showPw ? 'text' : 'password'}
                placeholder="At least 6 characters"
                value={form.password}
                onChange={set('password')}
                className={`input-field ${errors.password ? 'error' : ''}`}
                style={{ paddingLeft: 38, paddingRight: 38 }}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--slate-400)' }}
              >
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </FieldGroup>

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ width: '100%', justifyContent: 'center', marginTop: 28, fontSize: 15, padding: '13px', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Signing in...
              </>
            ) : (
              <>
                Sign In <ArrowRight size={17} />
              </>
            )}
          </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: 22, fontSize: 14, color: 'var(--slate-500)' }}>
              Don't have an account?{' '}
              <Link to="/signup" className="text-link">
                Create one free
              </Link>
            </p>

            <div
              style={{
                marginTop: 24,
                padding: '14px 16px',
                background: 'var(--blue-50)',
                border: '1px solid var(--blue-100)',
                borderRadius: 16,
                fontSize: 13,
                color: 'var(--blue-700)',
              }}
            >
              <strong>Tip:</strong> Sign in with an account you created from the signup page.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FieldGroup = ({ label, error, children, style }) => (
  <div style={style}>
    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--slate-700)', marginBottom: 6 }}>
      {label}
    </label>
    {children}
    {error && <p style={{ fontSize: 12, color: '#ef4444', margin: '5px 0 0' }}>{error}</p>}
  </div>
);

export default Login;
