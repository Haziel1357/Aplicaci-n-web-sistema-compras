import express from "express";

import {
  listarUsuarios
} from "../controllers/usuarioController.js";

import verificarToken from "../middleware/authMiddleware.js";
import autorizarRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// Todas las rutas requieren autenticación
router.use(verificarToken);

// Todas las rutas son exclusivas del administrador
router.use(autorizarRoles("administrador"));

// Listar usuarios registrados
router.get("/", listarUsuarios);

export default router;