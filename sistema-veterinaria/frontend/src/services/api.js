import axios from "axios";

// Imporrtar el estado global
import useAuthStore from "../store/authStore";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

// Intercepto de solicitudes
api.interceptors.request.use(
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
    (error) => { // E para controlar los errores 
        return Promise.reject(error);
    }    
);

export default api;