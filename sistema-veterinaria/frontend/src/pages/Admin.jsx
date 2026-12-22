import useAuth from "../hooks/useAuth";

const Admin = () => {

  const { usuario } = useAuth();

  return (

    <div>

      <h1 className="font-black text-2xl text-gray-500">
        Panel de administración
      </h1>

      <hr className="my-4 border-t-2 border-gray-300" />

      <div className="bg-white rounded-lg shadow p-6">

        <h2 className="text-xl font-bold text-gray-700">
          Bienvenido, {usuario?.nombre} {usuario?.apellido}
        </h2>

        <p className="text-gray-600 mt-3">
          Este módulo es exclusivo del administrador
          de SmartVET.
        </p>

        <p className="text-gray-600 mt-2">
          Rol actual: {usuario?.rol}
        </p>

      </div>

    </div>
  );
};

export default Admin;