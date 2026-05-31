const connection = require("../config/db")

function obtenerPostulaciones(callback) {
  const sql = "SELECT * FROM postulaciones"
  connection.query(sql, callback)
}

function crearPostulacion(postulacion, callback) {
  const sql = `
    INSERT INTO postulaciones (empresa_id, perfil_id, estado)
    VALUES (?, ?, ?)
  `
  connection.query(
    sql,
    [postulacion.empresa_id, postulacion.perfil_id, postulacion.estado],
    callback
  )
}

function actualizarPostulacion(id, postulacion, callback) {
  const sql = `
    UPDATE postulaciones
    SET empresa_id = ?, perfil_id = ?, estado = ?
    WHERE id = ?
  `
  connection.query(
    sql,
    [postulacion.empresa_id, postulacion.perfil_id, postulacion.estado, id],
    callback
  )
}

function eliminarPostulacion(id, callback) {
  const sql = "DELETE FROM postulaciones WHERE id = ?"
  connection.query(sql, [id], callback)
}

module.exports = {
  obtenerPostulaciones,
  crearPostulacion,
  actualizarPostulacion,
  eliminarPostulacion
}
