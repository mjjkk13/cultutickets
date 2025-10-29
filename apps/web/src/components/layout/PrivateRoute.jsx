import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

/**
 * 🔒 Protege las rutas que requieren sesión activa.
 * Si el usuario no está autenticado, redirige a /auth/login.
 */
export default function PrivateRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!user) return <Navigate to="/auth/login" replace />;

  return <Outlet />;
}
