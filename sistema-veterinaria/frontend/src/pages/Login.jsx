
import { useState } from "react"
import { MdVisibility, MdVisibilityOff } from "react-icons/md"

// MODIFICADO 1: Agregar useNavigate y useLocation
import { Link, useNavigate, useLocation } from "react-router"

// NUEVO 2: Importar el Custom Hook
import useAuth from "../hooks/useAuth"

const Login = () => {

    const [showPassword, setShowPassword] = useState(false);

    // NUEVO 3: Hooks de navegación y autenticación
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    // NUEVO 4: Estados del formulario
    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    // NUEVO 5: Función para iniciar sesión
    const manejarLogin = async (e) => {

        e.preventDefault();

        setError("");
        setCargando(true);

        try {

            await login(correo, password);

            const destino = location.state?.from || "/dashboard";

            navigate(destino, { replace: true });

        } catch (error) {

            setError(
                error.response?.data?.mensaje ||
                "No se pudo iniciar sesión"
            );

        } finally {

            setCargando(false);

        }
    };

    return (
        <div className="flex flex-col sm:flex-row h-screen">

            {/* Imagen */}
            <div className="hidden sm:block sm:w-1/2 bg-[url('/public/images/doglogin.jpg')] bg-cover bg-center"></div>

            <div className="w-full sm:w-1/2 flex justify-center items-center bg-white">

                <div className="w-4/5">

                    <h1 className="text-3xl font-semibold text-center text-gray-500">Bienvenido(a)</h1>

                    <p className="text-gray-400 text-center my-4">Por favor ingresa tus datos</p>

                    {/* MODIFICADO 6: Agregar onSubmit */}
                    <form onSubmit={manejarLogin}>

                        {/* Campo Correo */}
                        <div className="mb-3">
                            <label className="block text-sm font-semibold mb-1">Correo electrónico</label>

                            {/* MODIFICADO 7: Controlar el correo */}
                            <input
                                type="email"
                                name="correo"
                                value={correo}
                                onChange={(e) => setCorreo(e.target.value)}
                                required
                                placeholder="Ingresa tu correo"
                                className="w-full rounded-md border border-gray-300 focus:ring-1 px-2 py-1 text-gray-500"
                            />
                        </div>

                        {/* Campo Contraseña */}
                        <div className="mb-3">

                            <label className="block text-sm font-semibold mb-1">Contraseña</label>

                            <div className="relative">

                                {/* MODIFICADO 8: Controlar la contraseña */}
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="************"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                >
                                    {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* NUEVO 9: Mostrar mensajes de error */}
                        {error && (
                            <p role="alert" className="text-red-600 text-sm my-3">
                                {error}
                            </p>
                        )}

                        {/* MODIFICADO 10: Reemplazar Link por button */}
                        <button
                            type="submit"
                            disabled={cargando}
                            className="block w-full py-2 text-center bg-gray-500 text-white rounded-xl hover:bg-gray-900 duration-300 disabled:opacity-50"
                        >
                            {cargando ? "Iniciando sesión..." : "Iniciar sesión"}
                        </button>

                    </form>

                    {/* Separador */}
                    <div className="mt-6 flex items-center text-gray-400">
                        <hr className="flex-1" />
                        <span className="px-2 text-sm">O</span>
                        <hr className="flex-1" />
                    </div>

                    {/* Botón Google */}
                    <button className="w-full mt-5 flex items-center justify-center border py-2 rounded-xl text-sm hover:bg-black hover:text-white">
                        <img className="w-5 mr-2" src="https://cdn-icons-png.flaticon.com/512/281/281764.png" />
                        Sign in with Google
                    </button>

                    {/* Enlace para olvidaste tu contraseña */}
                    <div className="mt-5 text-xs border-b-2 py-4 text-left">
                        <Link to="/forgot/id" className="underline text-gray-400 hover:text-gray-900">
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>

                    {/* Enlaces para volver o registrarse */}
                    <div className="mt-3 flex justify-between text-sm">
                        <Link to="/" className="underline text-gray-400 hover:text-gray-900">Regresar</Link>
                        <Link to="/register" className="py-2 px-5 bg-gray-600 text-white rounded-xl hover:bg-gray-900">Registrarse</Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Login;
