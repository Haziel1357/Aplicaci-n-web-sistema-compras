import api from "./api.js"

export const registrarUsuario = async (datos) => {
    const respuesta = await api.post("/auth/register", datos);
    return respuesta.data;
};

export const iniciarSesion = async (credenciales) => {
    const respuesta = await api.post("/auth/login", credenciales);

    return respuesta.data;
};

            // LO QUE VOY A HACER ES SIMPLIFICAR A FUNCIÓN
// export const obtenerPerfil = async (token) => {
//     const respuesta = await api.get("/auth/perfil", {
//         headers: {
//             authorization: `Bearer ${token}`
//         }
//     });

//     return respuesta.data;
// };

// Ya no va a recibir el token como parámetro
export const obtenerPerfil = async () => {
    // El interceptor agrega el JWT
    const respuesta = await api.get("/auth/perfil");

    return respuesta.data;
}


// Mediante una función async le mandamos el token y el token viene por esta ruta, y guardar la costante en la variable respuesta y guarda el token en si
export const confirmarCuenta = async (token) => {
    const respuesta = await api.post(`/auth/confirm/${token}`);

    return respuesta.data;
};

// NUEVO: Actualizar el perful del usuario autenticado
export const actualizarPerfil = async (datos) => {
    const respuesta = await api.patch("auth/perfil", datos);
    return respuesta.data;
};
