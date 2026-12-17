import { create } from "zustand";

const useAuthStore = create((set) => ({
  usuario: null,
  token: null,
  // Crea una función especial, un hook.
  establecerSesion: (usuario, token) => {  // el set es el botón de guardar cambios que te regala zustand
    // Estos son dos campos vacíos que empiezan así cuando se abre por primera vez la página, el sistema asume que nadie ha iniciado sesión
    set({usuario, token});
  },

  // NUEVO: Actualizar los datos el usuario
  actualizarUsuario: (datos) => {
    set((state) => ({
      usuario:{
        ...state.usuario,
        ...datos
      }
    }));
  },

  cerrarSesion: () => { // Para limpiar los campos
    set({
      usuario: null,
      token: null
    });
  }
}));


export default useAuthStore;