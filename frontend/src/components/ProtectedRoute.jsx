import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// ─── Protected Route ──────────────────────────────────────────────────────────
// Wraps any route that requires authentication.
// Saves the intended URL so we can redirect back after login.

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  // Wait for auth state to hydrate from localStorage
  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', background: 'var(--slate-50)'
      }}>
        <div className="spinner" />
      </div>
    );
  }

  if (!isAuthenticated) {
    // Save attempted URL to redirect after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
