const connection = require("../config/db")

function obtenerEmpresas(callback) {
  const sql = "SELECT * FROM empresas"
  connection.query(sql, callback)
}

function crearEmpresa(empresa, callback) {
  const sql = `
    INSERT INTO empresas (empresa, rubro, correo)
    VALUES (?, ?, ?)
  `
  connection.query(
    sql,
    [empresa.empresa, empresa.rubro, empresa.correo],
    callback
  )
}

function actualizarEmpresa(id, empresa, callback) {
  const sql = `
    UPDATE empresas
    SET empresa = ?, rubro = ?, correo = ?
    WHERE id = ?
  `
  connection.query(
    sql,
    [empresa.empresa, empresa.rubro, empresa.correo, id],
    callback
  )
}

function eliminarEmpresa(id, callback) {
  const sql = "DELETE FROM empresas WHERE id = ?"
  connection.query(sql, [id], callback)
}

module.exports = {
  obtenerEmpresas,
  crearEmpresa,
  actualizarEmpresa,
  eliminarEmpresa
}
