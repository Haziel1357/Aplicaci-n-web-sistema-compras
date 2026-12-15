import { useState } from "react";
const FormularioPerfil = ({perfil}) => {
    const [formulario, setFormulario] = useState({
        nombre: perfil.nombre ?? "",
        apellido: perfil.apellido ?? "",
        direccion: perfil.direccion ?? "",
        celular: perfil.celular ?? "",
        correo: perfil.correo ?? "",
    });

    // Gestionar los cambios del formulario
    const manejarCambio = (e) => {
        setFormulario(anterior => ({
            ...anterior, // Estado anterior del formulario
            [e.target.name]: e.target.value // Recupera el nuevo valor
        }));
    };

    // Gestionar envío del formulario
    const manejarEnvio = (e) => {
        e.preventDefault();
        console.log("Datos modificados: ", formulario)
    }

    return (

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className='font-black text-2xl mb-4 text-[#193e4b9b]'>Actualizar perfil</h2>
            <form onSubmit={manejarEnvio}>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Nombre</label>
                    <input type="text" 
                    placeholder="Ingresa tu nombre" 
                    name="nombre"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Apellido</label>
                    <input type="text" 
                    placeholder="Ingresa tu apellido"
                    name="nombre"
                    value={formulario.apellido}
                    onChange={manejarCambio} 
                    className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Dirección</label>
                    <input type="text" 
                    placeholder="Ingresa tu dirección"
                    name="nombre"
                    value={formulario.direccion}
                    onChange={manejarCambio}
                    className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Teléfono</label>
                    <input type="number" 
                    placeholder="Ingresa tu teléfono" 
                    name="nombre"
                    value={formulario.celular}
                    onChange={manejarCambio}
                    className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                    <input type="email" 
                    placeholder="Ingresa tu correo" 
                    name="nombre"
                    value={formulario.correo}
                    onChange={manejarCambio}
                    className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>

                <input
                    type="submit"
                    className='bg-gray-800 p-2 mt-5 text-slate-300 font-bold rounded-lg 
                        hover:bg-gray-600 cursor-pointer transition-all'
                    value='Guardar cambios' />

            </form>
        </div>



    )
}

export default FormularioPerfil