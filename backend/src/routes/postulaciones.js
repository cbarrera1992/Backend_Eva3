const express = require("express")
const {
  getPostulaciones,
  postPostulacion,
  putPostulacion,
  deletePostulacion
} = require("../controllers/postulacionesController")

const router = express.Router()

router.get("/", getPostulaciones)
router.post("/", postPostulacion)
router.put("/:id", putPostulacion)
router.delete("/:id", deletePostulacion)

module.exports = router
