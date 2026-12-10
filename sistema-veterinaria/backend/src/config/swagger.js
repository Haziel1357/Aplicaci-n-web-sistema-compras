import swaggerJSDoc from "swagger-jsdoc";

const opciones = {
    definition: {
        openapi: "3.0.3",

        info: {
            title: "SmartVet API",
            version: "1.0.0",
            descripcion: "API REST DE SMARTVERT"
        },
        servers: [
            {
                url: "http://localhost:3000",
                descripcion: "Servidor de desarrollo"
            }
        ],

        tags: [
            {
                name: "Autenticación",
                descripcion: "Gestión de usuarios y autenticación"
            }
        ]
    },
    apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJSDoc(opciones);

export default swaggerSpec;

