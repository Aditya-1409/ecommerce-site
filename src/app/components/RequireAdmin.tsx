import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function RequireAdmin() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="p-8 text-center">Checking admin access...</div>;
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
