import { useState } from "react";

// NUEVO: Importar servicio
import { actualizarPerfil } from "../../services/authService";

const FormularioPerfil = ({ perfil, onActualizarPerfil }) => {
    const [formulario, setFormulario] = useState({
        nombre: perfil.nombre ?? "",
        apellido: perfil.apellido ?? "",
        direccion: perfil.direccion ?? "",
        celular: perfil.celular ?? "",
        correo: perfil.correo ?? "",
    });

    // NUEVO: Estados para gestionar la petición
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    // Gestionar los cambios del formulario
    const manejarCambio = (e) => {
        setFormulario(anterior => ({
            ...anterior, // Estado anterior del formulario
            [e.target.name]: e.target.value // Recupera el nuevo valor
        }));
    };

    // Gestionar envío del formulario
    const manejarEnvio = async (e) => {
        e.preventDefault();
        setMensaje("");
        setError("");
        setCargando(true);

        try {
            // Excluimos el correo para no enviarlo en el Payload (Prueba 5)
            const { nombre, apellido, direccion, celular } = formulario;
            const datos = { nombre, apellido, direccion, celular };

            const respuesta = await actualizarPerfil(datos);

            setMensaje(respuesta.mensaje || "Perfil actualizado correctamente");

            // Sincronizamos el estado local y Zustand en el componente padre (Profile.jsx)
            if (onActualizarPerfil && respuesta.usuario) {
                onActualizarPerfil(respuesta.usuario);
            }
        } catch (err) {
            setError(
                err.response?.data?.mensaje || "Error al actualizar el perfil"
            );
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="font-black text-2xl mb-4 text-[#193e4b9b]">
                Actualizar perfil
            </h2>

            {/* NUEVO: Mensaje de confirmación */}
            {mensaje && (
                <p role="status" className="bg-green-100 text-green-700 p-3 rounded-md mb-4">
                    {mensaje}
                </p>
            )}

            {/* NUEVO: Mensaje de Error */}
            {error && (
                <p role="alert" className="bg-red-100 text-red-700 p-3 rounded-md mb-4">
                    {error}
                </p>
            )}

            <form onSubmit={manejarEnvio}>
                {/* NUEVO: Deshabilitar campos durante la petición */}
                <fieldset disabled={cargando}>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Nombre</label>
                        <input
                            type="text"
                            placeholder="Ingresa tu nombre"
                            name="nombre"
                            value={formulario.nombre}
                            onChange={manejarCambio}
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Apellido</label>
                        <input
                            type="text"
                            placeholder="Ingresa tu apellido"
                            name="apellido"
                            value={formulario.apellido}
                            onChange={manejarCambio}
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Dirección</label>
                        <input
                            type="text"
                            placeholder="Ingresa tu dirección"
                            name="direccion"
                            value={formulario.direccion}
                            onChange={manejarCambio}
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5"
                        />
                    </div>
                    <div>
                        <label bel className="mb-2 block text-sm font-semibold">Teléfono</label>
                        <input
                            type="text"
                            placeholder="Ingresa tu teléfono"
                            name="celular"
                            value={formulario.celular}
                            onChange={manejarCambio}
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                        <input
                            type="email"
                            placeholder="Ingresa tu correo"
                            name="correo"
                            value={formulario.correo}
                            readOnly
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5 bg-gray-100 cursor-not-allowed"
                        />
                    </div>

                    <input
                        type="submit"
                        value={cargando ? "Guardando..." : "Guardar cambios"}
                        disabled={cargando}
                        className="bg-gray-800 p-2 mt-5 text-slate-300 font-bold rounded-lg hover:bg-gray-600 cursor-pointer transition-all disabled:opacity-50"
                    />
                </fieldset>
            </form>
        </div>
    );
};

export default FormularioPerfil;