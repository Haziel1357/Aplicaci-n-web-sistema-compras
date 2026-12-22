import express from "express";
import cors from "cors";
import { readFileSync } from "node:fs";
import authRoutes from "./routes/authRoutes.js";
import usuarioRoutes from "./routes/usuarioRoute.js" 
import errorMiddleware from "./middleware/errorMiddleware.js";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

// Carga del archivo swagger.json (ES Modules)
const swaggerDocument = JSON.parse(
    readFileSync(new URL("./docs/swagger.json", import.meta.url), "utf8")
);

const app = express();

//Permite solicitudes desde el frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

//Permite recibir datos en formato JSON.
app.use(express.json());

//Ruta de prueba
app.get("/", (req, res) => {
    res.json({
        mensaje: "API SmartVET funcionando correctamente por Haziel Moncayo"
    });
});

// Documentación con JSDoc + YAML
app.use("/api-docs", swaggerUi.serveFiles(swaggerSpec), swaggerUi.setup(swaggerSpec));

// Documentación con swagger.json
app.use("/api-docs-json", swaggerUi.serveFiles(swaggerDocument), swaggerUi.setup(swaggerDocument));

app.use("/api/auth", authRoutes);

// NUEVO: Registrar las rutas administradtivas de los usuarios.
app.use("/api/usuarios", usuarioRoutes);

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.use(errorMiddleware);

export default app;