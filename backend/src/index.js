const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const swaggerUi = require("swagger-ui-express")
const yaml = require("yamljs")

// Inicializar dotenv
dotenv.config()

// Inicializar app
const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Swagger (después de inicializar app)
const swaggerDocument = yaml.load("./swagger.yaml")
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument))

// Importar rutas
const authRoutes = require("./routes/auth")
const serviciosRoutes = require("./routes/servicios")
const empresasRoutes = require("./routes/empresas")
const postulacionesRoutes = require("./routes/postulaciones")

// Usar rutas
app.use("/api/auth", authRoutes)
app.use("/api/servicios", serviciosRoutes)
app.use("/api/empresas", empresasRoutes)
app.use("/api/postulaciones", postulacionesRoutes)

// Ruta raíz
app.get("/", (req, res) => {
  res.json({
    proyecto: "ProviMatch API",
    estado: "Funcionando correctamente"
  })
})

// Puerto
const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`)
})
