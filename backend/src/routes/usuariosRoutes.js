import express from "express"

import {
  getUsuarios,
  postUsuario,
  putUsuario,
  deleteUsuario,
  patchEstadoUsuario
} from "../controllers/usuariosController.js"

const router = express.Router()

router.get("/", getUsuarios)

router.post("/", postUsuario)

router.put("/:id", putUsuario)

router.delete("/:id", deleteUsuario)

router.patch("/:id/estado", patchEstadoUsuario)

export default router