import {
  obtenerPerfiles,
  crearPerfil,
  actualizarPerfil,
  eliminarPerfil
} from "../models/perfilesModel.js"

export const getPerfiles = (req, res) => {
  obtenerPerfiles((error, resultados) => {
    if (error) return res.status(500).json({ error: "Error obteniendo perfiles" })
    res.json(resultados)
  })
}

export const postPerfil = (req, res) => {
  const nuevoPerfil = req.body
  crearPerfil(nuevoPerfil, (error, resultado) => {
    if (error) return res.status(500).json({ error: "Error creando perfil" })
    res.status(201).json({ mensaje: "Perfil creado correctamente", id: resultado.insertId })
  })
}

export const putPerfil = (req, res) => {
  const { id } = req.params
  const perfil = req.body
  actualizarPerfil(id, perfil, (error) => {
    if (error) return res.status(500).json({ error: "Error actualizando perfil" })
    res.json({ mensaje: "Perfil actualizado correctamente" })
  })
}

export const deletePerfil = (req, res) => {
  const { id } = req.params
  eliminarPerfil(id, (error) => {
    if (error) return res.status(500).json({ error: "Error eliminando perfil" })
    res.json({ mensaje: "Perfil eliminado correctamente" })
  })
}
