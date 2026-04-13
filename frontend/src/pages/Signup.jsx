import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import eduHubLogo from '../assets/eduhub-logo.svg';

const SIGNUP_HERO_IMAGE = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80';

const Signup = () => {
  const { signup, isAuthenticated } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  if (isAuthenticated) {
    navigate('/', { replace: true });
    return null;
  }

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.email) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
    else if (form.password.length < 6) e.password = 'At least 6 characters.';
    if (form.password && form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    const result = await signup({ name: form.name.trim(), email: form.email, password: form.password });
    setLoading(false);
    if (result.success) {
      toast.success('Account created! Welcome to Mianwali EduHub.');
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

  const pw = form.password;
  const strength = pw.length === 0 ? 0 : pw.length < 6 ? 1 : pw.length < 10 ? 2 : /[A-Z]/.test(pw) && /[0-9]/.test(pw) ? 4 : 3;
  const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['', '#ef4444', '#f59e0b', '#22c55e', '#16a34a'];

  return (
    <div className="page-enter auth-shell auth-layout" style={{ minHeight: '100vh', display: 'flex' }}>
      <div
        className="auth-visual hero-pattern"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 48,
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: `linear-gradient(120deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.58) 44%, rgba(30,64,175,0.30) 100%), url(${SIGNUP_HERO_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,23,42,0.16), rgba(15,23,42,0.04) 34%, rgba(15,23,42,0.18) 100%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -90, left: -60, width: 320, height: 320, borderRadius: '50%', background: 'rgba(96,165,250,0.15)', filter: 'blur(14px)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 430, position: 'relative', zIndex: 1 }}>
          <div style={{ width: 84, height: 84, borderRadius: 20, background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', padding: 8 }}>
            <img
              src={eduHubLogo}
              alt="Mianwali EduHub logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 14, background: '#fff' }}
            />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: '#fff', margin: '0 0 16px', lineHeight: 1.15, textShadow: '0 10px 24px rgba(15,23,42,0.34)' }}>
            Join Mianwali EduHub
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.90)', fontSize: 15, lineHeight: 1.7, margin: '0 0 36px', textShadow: '0 4px 18px rgba(15,23,42,0.22)' }}>
            Create your account and use the same login page to access Mianwali EduHub.
          </p>
          {['Browse 17+ schools in 4 cities', 'Compare fees, facilities & ratings', 'View full contact & admission info', 'School management stays with admin only'].map((perk) => (
            <div key={perk} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <CheckCircle size={16} color="#86efac" />
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.84)' }}>{perk}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="auth-form-wrap" style={{ width: '100%', maxWidth: 580, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '36px 28px', overflowY: 'auto' }}>
        <div className="auth-card" style={{ width: '100%', padding: 16 }}>
          <div className="auth-soft-panel auth-form-panel" style={{ padding: '34px 30px' }}>
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 14px', borderRadius: 999, background: 'var(--blue-50)', border: '1px solid var(--blue-100)', color: 'var(--blue-700)', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 14 }}>
                Quick Registration
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--slate-900)', margin: '0 0 8px' }}>Create account</h2>
              <p style={{ color: 'var(--slate-500)', fontSize: 15, margin: 0 }}>Fill in your details to get started.</p>
            </div>

            {errors.form && (
              <div style={{ background: '#fff1f2', border: '1px solid #fecdd3', borderRadius: 14, padding: '12px 14px', color: '#be123c', fontSize: 14, marginBottom: 20 }}>{errors.form}</div>
            )}

            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <FieldGroup label="Full Name" error={errors.name}>
                <div style={{ position: 'relative' }}>
                  <User size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
                  <input type="text" placeholder="e.g. Ahmed Khan" value={form.name} onChange={set('name')} className={`input-field ${errors.name ? 'error' : ''}`} style={{ paddingLeft: 38 }} autoComplete="name" />
                </div>
              </FieldGroup>

              <FieldGroup label="Email Address" error={errors.email}>
                <div style={{ position: 'relative' }}>
                  <Mail size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
                  <input type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} className={`input-field ${errors.email ? 'error' : ''}`} style={{ paddingLeft: 38 }} autoComplete="email" />
                </div>
              </FieldGroup>

              <FieldGroup label="Password" error={errors.password}>
                <div style={{ position: 'relative' }}>
                  <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
                  <input type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters" value={form.password} onChange={set('password')} className={`input-field ${errors.password ? 'error' : ''}`} style={{ paddingLeft: 38, paddingRight: 38 }} autoComplete="new-password" />
                  <button type="button" onClick={() => setShowPw((v) => !v)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--slate-400)' }}>
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {pw.length > 0 && (
                  <div style={{ marginTop: 8 }}>
                    <div style={{ display: 'flex', gap: 4, marginBottom: 5 }}>
                      {[1, 2, 3, 4].map((lvl) => (
                        <div key={lvl} style={{ flex: 1, height: 4, borderRadius: 99, background: lvl <= strength ? strengthColors[strength] : 'var(--slate-200)', transition: 'background 0.3s' }} />
                      ))}
                    </div>
                    <span style={{ fontSize: 11, color: strengthColors[strength], fontWeight: 700 }}>{strengthLabels[strength]}</span>
                  </div>
                )}
              </FieldGroup>

              <FieldGroup label="Confirm Password" error={errors.confirm}>
                <div style={{ position: 'relative' }}>
                  <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
                  <input type={showPw ? 'text' : 'password'} placeholder="Repeat your password" value={form.confirm} onChange={set('confirm')} className={`input-field ${errors.confirm ? 'error' : ''}`} style={{ paddingLeft: 38 }} autoComplete="new-password" />
                  {form.confirm && form.confirm === form.password && (
                    <CheckCircle size={15} color="#16a34a" style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)' }} />
                  )}
                </div>
              </FieldGroup>

              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: 15, marginTop: 4, opacity: loading ? 0.7 : 1 }}>
                {loading ? <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Creating account...</> : <>Create Account <ArrowRight size={17} /></>}
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--slate-500)' }}>
              Already have an account? <Link to="/login" className="text-link">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FieldGroup = ({ label, error, children }) => (
  <div>
    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--slate-700)', marginBottom: 6 }}>{label}</label>
    {children}
    {error && <p style={{ fontSize: 12, color: '#ef4444', margin: '5px 0 0' }}>{error}</p>}
  </div>
);

export default Signup;
