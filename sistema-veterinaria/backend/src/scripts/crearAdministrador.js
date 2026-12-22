import "dotenv/config";
import mongoose from "mongoose";
import conectarBD from "../config/database.js";
import Usuario from "../models/Usuario.js";

const crearAdministrador = async () => {
  try {
    await conectarBD();

    const datosAdministrador = {
      nombre: process.env.ADMIN_NOMBRE,
      apellido: process.env.ADMIN_APELLIDO,
      direccion: process.env.ADMIN_DIRECCION,
      celular: process.env.ADMIN_CELULAR,
      correo: process.env.ADMIN_CORREO?.trim().toLowerCase(),
      password: process.env.ADMIN_PASSWORD
    };

    const datosValidos = Object.values(datosAdministrador).every(
      valor =>
        typeof valor === "string" &&
        valor.trim() !== ""
    );

    if (!datosValidos) {
      throw new Error(
        "Faltan datos del administrador en el archivo .env"
      );
    }

    const existeUsuario = await Usuario.findOne({
      correo: datosAdministrador.correo
    });

    if (existeUsuario) {
      console.log(
        "El correo ya se encuentra registrado. No se realizaron cambios."
      );
      return;
    }

    const administrador = await Usuario.create({
      ...datosAdministrador,
      rol: "administrador",
      estado: true,
      correoConfirmado: true
    });

    console.log("Administrador creado correctamente");
    console.log("Correo:", administrador.correo);
    console.log("Rol:", administrador.rol);

  } catch (error) {
    console.error(
      "Error al crear administrador:",
      error.message
    );

    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
};

crearAdministrador();