const {
  obtenerEmpresas,
  crearEmpresa,
  actualizarEmpresa,
  eliminarEmpresa
} = require("../models/empresasModel")

exports.getEmpresas = (req, res) => {
  obtenerEmpresas((error, resultados) => {
    if (error) return res.status(500).json({ error: "Error obteniendo empresas" })
    res.json(resultados)
  })
}

exports.postEmpresa = (req, res) => {
  const nuevaEmpresa = req.body
  crearEmpresa(nuevaEmpresa, (error, resultado) => {
    if (error) return res.status(500).json({ error: "Error creando empresa" })
    res.status(201).json({ mensaje: "Empresa creada correctamente", id: resultado.insertId })
  })
}

exports.putEmpresa = (req, res) => {
  const { id } = req.params
  const empresa = req.body
  actualizarEmpresa(id, empresa, (error) => {
    if (error) return res.status(500).json({ error: "Error actualizando empresa" })
    res.json({ mensaje: "Empresa actualizada correctamente" })
  })
}

exports.deleteEmpresa = (req, res) => {
  const { id } = req.params
  eliminarEmpresa(id, (error) => {
    if (error) return res.status(500).json({ error: "Error eliminando empresa" })
    res.json({ mensaje: "Empresa eliminada correctamente" })
  })
}
