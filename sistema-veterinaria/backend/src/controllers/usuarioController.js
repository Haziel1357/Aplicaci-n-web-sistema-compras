import Usuario from "../models/Usuario.js";

const listarUsuarios = async (req, res, next) => {
  try {

    const usuarios = await Usuario.find()
      .select( // Consultando usuarios para recuperar todos los documentos. Este método no spermite idenftificar los campos que deseamos recuperar del documento.
        "nombre apellido direccion celular correo rol estado correoConfirmado createdAt"
      )
      .sort({ createdAt: -1 }); // Para ordenar. (-1) para ver los usuarios que se han registrado recientemente.

    return res.status(200).json({
      mensaje: "Usuarios obtenidos correctamente",
      total: usuarios.length,
      usuarios
    });

  } catch (error) {
    next(error); // Es para mandar el error al middleware.
  }
};

export {
  listarUsuarios
};