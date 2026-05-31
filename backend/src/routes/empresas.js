const express = require("express")
const {
  getEmpresas,
  postEmpresa,
  putEmpresa,
  deleteEmpresa
} = require("../controllers/empresasController")

const router = express.Router()

router.get("/", getEmpresas)
router.post("/", postEmpresa)
router.put("/:id", putEmpresa)
router.delete("/:id", deleteEmpresa)

module.exports = router
