
import { useEffect, useState } from 'react'
import CardPassword from '../components/profile/CardPassword'
import { CardProfile } from '../components/profile/CardProfile'
import FormProfile from '../components/profile/FormProfile'
import { obtenerPerfil } from "../services/authService" // Importo esto
import useAuthStore from '../store/authStore'


const Profile = () => {

    const [perfil, setPerfil] = useState(null);

    // NUEVO: Recuperar la función de Zustand.
    const actualizarUsuario = useAuthStore(
        state => state.actualizarUsuario
    );

    const fecha = new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" })

    useEffect(() => {
        const cargarPerfil = async () => {
            try {
                // PRUEBA TEMPORAL: JWT Inválido
                // useAuthStore.setState({
                //     token: "token-invalido"
                // });
                const datos = await obtenerPerfil();
                setPerfil(datos.usuario);
                console.log("Perfil obtenido: ", datos)
            } catch (error) {
                console.error("Error al obtener el perfil: ",
                    error.response?.status,
                    error.response?.data?.mensaje || error.message
                );
            }
        };
        cargarPerfil();
    }, []);

    // NUEVO: Sincronizar los datos actualizados
    const sincronizarPerfil = (usuarioActualizado) => {
        setPerfil(usuarioActualizado);
        actualizarUsuario(usuarioActualizado);
    };

    return (
        <>

            <div className="relative rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #1F4E5F 0%, #183D4A 60%, #112C36 100%)' }}>
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white" style={{ transform: 'translate(30%, -30%)' }} />
                    <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white" style={{ transform: 'translate(-20%, 20%)' }} />
                </div>
                <div className="relative p-6 flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Información de la cuenta</h1>
                        <p className="mt-0.5 text-md text-[#9EC5D0]">Este módulo te permite gestionar el perfil del usuario</p>
                    </div>
                    <p className="mt-0.5 text-md text-[#9EC5D0]">{fecha}</p>
                </div>
            </div>




            <div className='flex justify-around gap-x-8 flex-wrap gap-y-8 md:flex-nowrap my-4'>


                {/* Formulario perfil */}
                <div className='w-full md:w-1/2'>
                    {perfil && (<FormProfile perfil={perfil}
                        onActualizarPerfil={sincronizarPerfil}
                    />
                    )}
                    { /* Para que reciba parámetros dinámicamente, este perfil es el nombre del props que va a recibir el nombre del componetne hijo. el "&&" evalúa que existan los datos del perfil.*/}
                </div>


                <div className='w-full md:w-1/2'>

                    {/* Card para mostrar el perfil y formulario para cambiar la contraseña */}
                    {perfil && <CardProfile perfil={perfil} />}
                    <CardPassword />

                </div>
            </div>
        </>

    )
}

export default Profile