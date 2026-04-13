import { useNavigate } from 'react-router-dom';
import { ArrowRight, GraduationCap, Users, School, Star, BookOpen, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSchools } from '../context/SchoolContext';
import CityCard from '../components/CityCard';
import { CITIES } from '../data/schoolsData';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const { schools } = useSchools();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/schools');
    } else {
      navigate('/login');
    }
  };

  const totalStudents = schools.reduce((acc, s) => acc + s.students, 0);
  const totalTeachers = schools.reduce((acc, s) => acc + s.teachers, 0);

  return (
    <div className="page-enter">
      <section
        className="hero-pattern home-hero"
        style={{
          position: 'relative',
          overflow: 'hidden',
          paddingBottom: 80,
          backgroundImage: `linear-gradient(90deg, rgba(15,23,42,0.76) 0%, rgba(15,23,42,0.58) 42%, rgba(30,64,175,0.34) 100%), url(${HERO_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(15,23,42,0.18), rgba(15,23,42,0.04) 26%, rgba(15,23,42,0.18) 100%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 360,
            height: 360,
            borderRadius: '50%',
            background: 'rgba(96,165,250,0.14)',
            filter: 'blur(10px)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -120,
            left: -60,
            width: 280,
            height: 280,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
            filter: 'blur(14px)',
            pointerEvents: 'none',
          }}
        />

        <div className="home-hero-shell" style={{ maxWidth: 1200, margin: '0 auto', padding: '92px 24px 60px', position: 'relative', zIndex: 1 }}>
          <div
            className="home-hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 28,
              alignItems: 'center',
            }}
          >
            <div className="home-hero-copy" style={{ maxWidth: 700 }}>
              <div
                className="home-hero-badge"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'rgba(255,255,255,0.14)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  borderRadius: 99,
                  padding: '7px 16px',
                  marginBottom: 24,
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                <GraduationCap size={14} color="#dbeafe" />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#dbeafe', letterSpacing: '0.03em' }}>
                  Mianwali District, Punjab
                </span>
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(36px, 5.5vw, 64px)',
                  fontWeight: 400,
                  color: '#fff',
                  lineHeight: 1.08,
                  marginBottom: 18,
                  textShadow: '0 12px 28px rgba(15,23,42,0.38)',
                }}
              >
                Discover the Right Schools
                <br />
                <span
                  style={{
                    color: '#dbeafe',
                  }}
                >
                  for Every Student
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(16px, 2vw, 20px)',
                  color: 'rgba(255,255,255,0.92)',
                  lineHeight: 1.7,
                  marginBottom: 34,
                  maxWidth: 620,
                  textShadow: '0 4px 18px rgba(15,23,42,0.28)',
                }}
              >
                Explore trusted schools across <span style={{ color: '#bfdbfe', fontWeight: 700 }}>4 cities of Mianwali</span>.
                Compare fees, facilities, ratings, and school details from one place.
              </p>

              <div className="home-hero-actions" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <button
                  className="home-cta-primary"
                  onClick={handleGetStarted}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    background: '#fff',
                    color: 'var(--blue-700)',
                    border: 'none',
                    borderRadius: 12,
                    padding: '14px 28px',
                    fontSize: 16,
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: '0 18px 40px rgba(15,23,42,0.24)',
                  }}
                >
                  Get Started <ArrowRight size={18} />
                </button>
                <button
                  className="home-cta-secondary"
                  onClick={() => navigate('/schools')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    background: 'rgba(255,255,255,0.12)',
                    color: '#fff',
                    border: '1.5px solid rgba(255,255,255,0.28)',
                    borderRadius: 12,
                    padding: '13px 26px',
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                  }}
                >
                  <BookOpen size={18} /> Browse Schools
                </button>
              </div>

              <div className="home-hero-stats" style={{ display: 'flex', gap: 28, marginTop: 44, flexWrap: 'wrap' }}>
                {[
                  { label: 'Schools', value: schools.length, icon: <School size={18} /> },
                  { label: 'Students', value: totalStudents.toLocaleString(), icon: <Users size={18} /> },
                  { label: 'Cities', value: CITIES.length, icon: <Star size={18} /> },
                  { label: 'Teachers', value: totalTeachers, icon: <Award size={18} /> },
                ].map(({ label, value, icon }) => (
                  <div key={label} className="home-stat-item">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <span style={{ color: '#bfdbfe' }}>{icon}</span>
                      <span style={{ fontSize: 28, fontWeight: 800, color: '#fff' }}>{value}</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.72)', fontWeight: 600 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="home-hero-card-wrap" style={{ justifySelf: 'end', width: '100%', maxWidth: 410 }}>
              <div
                className="home-showcase-card"
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  border: '1px solid rgba(255,255,255,0.20)',
                  borderRadius: 26,
                  padding: 18,
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  boxShadow: '0 25px 60px rgba(15,23,42,0.28)',
                }}
              >
                <div
                  style={{
                    borderRadius: 22,
                    overflow: 'hidden',
                    minHeight: 270,
                    backgroundImage: `linear-gradient(to top, rgba(15,23,42,0.08), rgba(15,23,42,0.02)), url(${HERO_IMAGE})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    padding: 20,
                    display: 'flex',
                    alignItems: 'flex-end',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.94)',
                      borderRadius: 18,
                      padding: '16px 18px',
                      boxShadow: '0 14px 30px rgba(15,23,42,0.16)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: 'var(--blue-700)',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        marginBottom: 8,
                      }}
                    >
                      Admission Support
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--slate-900)', lineHeight: 1.2, marginBottom: 8 }}>
                      Clear school listings with better city-wise browsing
                    </div>
                    <div style={{ fontSize: 14, color: 'var(--slate-600)', lineHeight: 1.6 }}>
                      Find schools faster with clean profiles, ratings, fee details, and contact info.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block', marginBottom: -2, position: 'relative', zIndex: 1 }}
          preserveAspectRatio="none"
        >
          <path d="M0,40 C360,0 1080,80 1440,20 L1440,60 L0,60 Z" fill="var(--slate-50)" />
        </svg>
      </section>

      <section className="home-city-section" style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px 80px' }}>
        <div
          className="home-city-frame"
          style={{
            background: 'linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)',
            border: '1px solid var(--slate-100)',
            borderRadius: 32,
            padding: '24px 30px 30px',
            boxShadow: '0 18px 40px rgba(15,23,42,0.06)',
          }}
        >
          <div
            className="home-city-header"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.15fr) minmax(280px, 0.85fr)',
              gap: 24,
              alignItems: 'end',
              marginBottom: 34,
            }}
          >
            <div>
              <div
                className="home-city-badge"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: 'var(--blue-50)',
                  border: '1px solid var(--blue-100)',
                  borderRadius: 99,
                  padding: '6px 14px',
                  marginBottom: 12,
                }}
              >
                <School size={13} color="var(--blue-600)" />
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--blue-700)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  Explore Cities
                </span>
              </div>
              <h2 className="section-title" style={{ marginBottom: 8 }}>
                Find Schools City by City
              </h2>
              <p style={{ fontSize: 16, color: 'var(--slate-600)', maxWidth: 620, margin: 0, lineHeight: 1.7 }}>
                Explore top schools across Mianwali with cleaner city-wise browsing, clear school counts, and quick access to the institutes that match your needs.
              </p>
            </div>

            <div
              className="home-city-summary"
              style={{
                background: 'linear-gradient(135deg, var(--blue-900) 0%, var(--blue-700) 100%)',
                borderRadius: 24,
                padding: '20px 22px',
                color: '#fff',
                boxShadow: '0 18px 36px rgba(29,78,216,0.18)',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#bfdbfe', marginBottom: 8 }}>
                District Overview
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.1, marginBottom: 8 }}>
                {CITIES.length} Cities
              </div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.78)', lineHeight: 1.6, marginBottom: 16 }}>
                Browse location-wise school options with a smoother and more visual experience.
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 16, padding: '10px 12px', minWidth: 110 }}>
                  <div style={{ fontSize: 11, color: '#bfdbfe', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>
                    Schools
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{schools.length}</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 16, padding: '10px 12px', minWidth: 110 }}>
                  <div style={{ fontSize: 11, color: '#bfdbfe', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>
                    Students
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{totalStudents.toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="card-stagger home-city-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 24,
            }}
          >
            {CITIES.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="home-feature-section"
        style={{
          background: 'linear-gradient(135deg, var(--blue-900) 0%, var(--blue-800) 100%)',
          padding: '64px 24px',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(24px, 4vw, 36px)',
                color: '#fff',
                margin: '0 0 12px',
              }}
            >
              Why Mianwali EduHub?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16 }}>
              Everything you need to find and compare schools in one place.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
            {FEATURES.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="home-feature-card"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '28px 24px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'rgba(147,197,253,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                    color: '#93c5fd',
                  }}
                >
                  {icon}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff', margin: '0 0 8px' }}>{title}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta-section" style={{ maxWidth: 760, margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
        <h2 className="section-title" style={{ marginBottom: 16 }}>
          Ready to Find Your School?
        </h2>
        <p style={{ fontSize: 16, color: 'var(--slate-500)', marginBottom: 32 }}>
          Join thousands of families who found their ideal school through Mianwali EduHub.
        </p>
        {!isAuthenticated && (
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/signup')} className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}>
              Create Free Account <ArrowRight size={18} />
            </button>
            <button onClick={() => navigate('/login')} className="btn-outline" style={{ fontSize: 16, padding: '13px 30px' }}>
              Sign In
            </button>
          </div>
        )}
        {isAuthenticated && (
          <button onClick={() => navigate('/schools')} className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}>
            Browse All Schools <ArrowRight size={18} />
          </button>
        )}
      </section>
    </div>
  );
};

const FEATURES = [
  { icon: <School size={22} />, title: 'All School Types', desc: 'Boys, Girls, Co-Education & Special Education institutions.' },
  { icon: <Star size={22} />, title: 'Ratings & Reviews', desc: 'Compare schools by rating to find the best fit.' },
  { icon: <Users size={22} />, title: 'Full Profiles', desc: 'See fees, facilities, contact info, and more.' },
  { icon: <BookOpen size={22} />, title: 'Easy Admission', desc: 'Get all the info you need to begin the admission process.' },
];

export default Home;
