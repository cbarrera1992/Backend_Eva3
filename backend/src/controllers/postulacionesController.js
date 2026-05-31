const {
  obtenerPostulaciones,
  crearPostulacion,
  actualizarPostulacion,
  eliminarPostulacion
} = require("../models/postulacionesModel")

exports.getPostulaciones = (req, res) => {
  obtenerPostulaciones((error, resultados) => {
    if (error) return res.status(500).json({ error: "Error obteniendo postulaciones" })
    res.json(resultados)
  })
}

exports.postPostulacion = (req, res) => {
  const nuevaPostulacion = req.body
  crearPostulacion(nuevaPostulacion, (error, resultado) => {
    if (error) return res.status(500).json({ error: "Error creando postulación" })
    res.status(201).json({ mensaje: "Postulación creada correctamente", id: resultado.insertId })
  })
}

exports.putPostulacion = (req, res) => {
  const { id } = req.params
  const postulacion = req.body
  actualizarPostulacion(id, postulacion, (error) => {
    if (error) return res.status(500).json({ error: "Error actualizando postulación" })
    res.json({ mensaje: "Postulación actualizada correctamente" })
  })
}

exports.deletePostulacion = (req, res) => {
  const { id } = req.params
  eliminarPostulacion(id, (error) => {
    if (error) return res.status(500).json({ error: "Error eliminando postulación" })
    res.json({ mensaje: "Postulación eliminada correctamente" })
  })
}
