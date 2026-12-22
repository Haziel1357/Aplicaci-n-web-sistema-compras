import logoDog from "../assets/doglost.jpg";

// NUEVO: Importar Link
import { Link } from "react-router";

export const Forbidden = () => {

  return (

    <div className="min-h-screen flex flex-col
                    items-center justify-center bg-gray-100 p-6">

      <img
        className="object-cover h-64 w-64 rounded-full
                   border-4 border-solid border-slate-600"
        src={logoDog}
        alt="Acceso denegado"
      />

      {/* MODIFICADO: Mensaje de acceso denegado */}
      <h1 className="text-6xl font-black text-gray-800 mt-6">
        403
      </h1>

      <p className="text-3xl font-bold text-gray-800 mt-4">
        Acceso denegado
      </p>

      <p className="text-lg text-gray-600 mt-4 text-center">
        No tienes los permisos necesarios para acceder
        a esta sección de SmartVET.
      </p>

      {/* NUEVO: Regresar al Dashboard */}
      <Link
        to="/dashboard"
        className="mt-8 bg-slate-800 text-white
                   px-6 py-3 rounded-lg hover:bg-slate-700"
      >
        Regresar al dashbaord
      </Link>

    </div>
  );
};