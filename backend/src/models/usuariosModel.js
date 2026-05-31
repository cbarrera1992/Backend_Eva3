import connection from "../config/db.js"

export const obtenerUsuarios = (callback) => {
  const sql = "SELECT * FROM usuarios"

  connection.query(sql, callback)
}

export const crearUsuario = (usuario, callback) => {
  const sql = `
    INSERT INTO usuarios (correo, password, tipo)
    VALUES (?, ?, ?)
  `

  connection.query(
    sql,
    [usuario.correo, usuario.password, usuario.tipo],
    callback
  )
}

export const actualizarUsuario = (id, usuario, callback) => {
  const sql = `
    UPDATE usuarios
    SET correo = ?, password = ?, tipo = ?
    WHERE id = ?
  `

  connection.query(
    sql,
    [usuario.correo, usuario.password, usuario.tipo, id],
    callback
  )
}

export const eliminarUsuario = (id, callback) => {
  const sql = "DELETE FROM usuarios WHERE id = ?"

  connection.query(sql, [id], callback)
}

export const cambiarEstadoUsuario = (id, activo, callback) => {
  const sql = `
    UPDATE usuarios
    SET activo = ?
    WHERE id = ?
  `

  connection.query(sql, [activo, id], callback)
}