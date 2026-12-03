import { Navigate, Outlet, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

const protectedRoute = () => {
  const { autenticado } = useAuth();
  const location = useLocation(); // Estamos utilizanod la librería importada arriba que estas ya vienen predeterminadas por el react-router

  if (!autenticado) {
    return (
      <Navigate
      to="/login"
      replace
      state={{ from: location.pathname}}
      />
    )
  }
  return <Outlet /> // Permite mostrar la ruta solicitada
}

export default protectedRoute;