import { Navigate, Outlet } from 'react-router-dom';

// En componentes simples que no reciben props, no hay mucho que tipar extra
const ProtectedRoute = () => {
  const token = localStorage.getItem('gym_token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;