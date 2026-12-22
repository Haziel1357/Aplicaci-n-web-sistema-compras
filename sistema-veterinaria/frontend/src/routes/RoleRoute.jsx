import { Navigate, Outlet } from "react-router";
import useAuth from "../hooks/useAuth";

const RoleRoute = ({ rolesPermitidos }) => {

  const { usuario, autenticado } = useAuth();

  // Verificar que exista una sesión
  if (!autenticado || !usuario) {
    return <Navigate to="/login" replace />;
  }

  // Verificar si el rol está permitido
  if (!rolesPermitidos.includes(usuario.rol)) {
    return <Navigate to="/forbidden" replace />; // Si no está redirigie al usuairo a la página de acceso denegado (Al forbidden)
  }

  // Permiti el acceso a las rutas hijas.
  return <Outlet />;
};

export default RoleRoute;