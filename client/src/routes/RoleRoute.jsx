import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ProtectedRoute from './ProtectedRoute.jsx';

// <RoleRoute roles={['ADMIN']}>...</RoleRoute>
export default function RoleRoute({ roles = [], children }) {
  const { user } = useAuth();
  return (
    <ProtectedRoute>
      {roles.length === 0 || roles.includes(user?.role) ? children : <Navigate to="/dashboard" replace />}
    </ProtectedRoute>
  );
}
