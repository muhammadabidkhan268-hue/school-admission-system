import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SchoolProvider } from './context/SchoolContext';
import { ToastProvider } from './components/Toast';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// ── Pages ──
import Home          from './pages/Home';
import Login         from './pages/Login';
import Signup        from './pages/Signup';
import CityPage      from './pages/CityPage';
import SchoolDetail  from './pages/SchoolDetail';
import AddSchool     from './pages/AddSchool';
import SchoolsListing from './pages/SchoolsListing';

// ─── App ──────────────────────────────────────────────────────────────────────
// Layout wrapper — renders Navbar + Footer around every page
// Login/Signup pages don't use the standard layout (they have their own full-screen design)

const StandardLayout = ({ children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Navbar />
    <main style={{ flex: 1 }}>
      {children}
    </main>
    <Footer />
  </div>
);

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <SchoolProvider>
        <ToastProvider>
          <Routes>
            {/* ── Public auth pages (own full-screen layout) ── */}
            <Route path="/login"  element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* ── Standard layout pages ── */}
            <Route
              path="/"
              element={
                <StandardLayout>
                  <Home />
                </StandardLayout>
              }
            />

            {/* ── Protected pages ── */}
            <Route
              path="/city/:cityId"
              element={
                <ProtectedRoute>
                  <StandardLayout>
                    <CityPage />
                  </StandardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/school/:schoolId"
              element={
                <ProtectedRoute>
                  <StandardLayout>
                    <SchoolDetail />
                  </StandardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-school"
              element={
                <ProtectedRoute adminOnly>
                  <StandardLayout>
                    <AddSchool />
                  </StandardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/schools"
              element={
                <ProtectedRoute>
                  <StandardLayout>
                    <SchoolsListing />
                  </StandardLayout>
                </ProtectedRoute>
              }
            />

            {/* ── Fallback ── */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </SchoolProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
