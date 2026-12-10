import axios from "axios";

// Imporrtar el estado global Zustand que tiene las cosas, usuario token.
import useAuthStore from "../store/authStore";

// Esto sirve para crar una instancia de Axios personalizada, con una URL personalizada.
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

// Intercepto de solicitudes
api.interceptors.request.use( // Registrar el interceptor de solicitudes para insepccionar o modificar las solicitudes HTTP antes de enviarlas al backend.
    (config) => {
        // Recuperar el token desde zustand
        const token = useAuthStore.getState().token;

        // Identificar las rutas públicas
        const esRutaPublica = 
        config.url === "/auth/login" ||
        config.url === "/auth/register" || 
        config.url?.startsWith("/auth/confirm/");

        // Agregar el JWT únicamente a nuestra API privada
        const destino = new URL(api.getUri(config), window.location.origin); // Aquí se contruye una URL completa que representa el detino final de la petición.
        const origenAPI = new URL(api.defaults.baseURL, window.location.origin); // Estamos recuperando la url base.

        if (token && !esRutaPublica && destino.origin === origenAPI.origin) {  // Estas condiciones son para que se puedaa agregar el token. Se deben cumplir las 3 condiciones para que pueda seguir con la verificación.
                                        // Está comparando la ruta destino con la ruta guardad denrto del .env.
            config.headers.Authorization = `Bearer ${token}`; // Un esquema de autenticación que se utiliza para el token.
        };

        // Los interceptos sirven para verificar con las 3 condiciones para continuar con la solicitud.

        return config;
    },
    (error) => { // Error para controlar los errores 
        return Promise.reject(error);
    }    
);

// Interceptor derespuestas
api.interceptors.response.use(
    (respuesta) => {
        return respuesta;
    },
    (error) => {
        const tokenActual = useAuthStore.getState().token;
        const autorization = error.config?.headers.Authorization;

        if (
            error.response?.status === 401 && tokenActual && autorization == `Bearer ${tokenActual}`
        ) {
            useAuthStore.getState().cerrarSesion();
        }
        return Promise.reject(error);
    }
)

export default api;