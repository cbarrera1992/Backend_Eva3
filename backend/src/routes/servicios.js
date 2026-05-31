// backend/src/routes/servicios.js
const express = require("express")
const router = express.Router()

router.get("/", (req, res) => {
  res.json({ mensaje: "Ruta de servicios funcionando" })
})

module.exports = router
