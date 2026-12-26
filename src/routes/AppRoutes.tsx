import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import Dashboard from '../features/dashboard/Dashboard';
import { LoginPage } from '../features/auth/LoginPage';
import { RegisterPage } from '../features/auth/RegisterPage';

export const AppRoutes = ({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) => (
  <Routes>
    {/* Auth routes */}
    <Route
      path="/login"
      element={
        isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />
      }
    />
    <Route
      path="/register"
      element={
        isAuthenticated ? <Navigate to="/dashboard" replace /> : <RegisterPage />
      }
    />

    {/* Protected routes */}
    <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
      <Route path="/dashboard" element={<Dashboard />} />
    </Route>

    {/* Fallback */}
    <Route
      path="*"
      element={
        <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />
      }
    />
  </Routes>
);