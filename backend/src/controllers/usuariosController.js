import {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  cambiarEstadoUsuario
} from "../models/usuariosModel.js"

export const getUsuarios = (req, res) => {
  obtenerUsuarios((error, resultados) => {
    if (error) {
      return res.status(500).json({
        error: "Error obteniendo usuarios"
      })
    }

    res.json(resultados)
  })
}

export const postUsuario = (req, res) => {
  const nuevoUsuario = req.body

  crearUsuario(nuevoUsuario, (error, resultado) => {
    if (error) {
      return res.status(500).json({
        error: "Error creando usuario"
      })
    }

    res.status(201).json({
      mensaje: "Usuario creado correctamente",
      id: resultado.insertId
    })
  })
}

export const putUsuario = (req, res) => {
  const { id } = req.params
  const usuario = req.body

  actualizarUsuario(id, usuario, (error) => {
    if (error) {
      return res.status(500).json({
        error: "Error actualizando usuario"
      })
    }

    res.json({
      mensaje: "Usuario actualizado correctamente"
    })
  })
}

export const deleteUsuario = (req, res) => {
  const { id } = req.params

  eliminarUsuario(id, (error) => {
    if (error) {
      return res.status(500).json({
        error: "Error eliminando usuario"
      })
    }

    res.json({
      mensaje: "Usuario eliminado correctamente"
    })
  })
}

export const patchEstadoUsuario = (req, res) => {
  const { id } = req.params
  const { activo } = req.body

  cambiarEstadoUsuario(id, activo, (error) => {
    if (error) {
      return res.status(500).json({
        error: "Error cambiando estado"
      })
    }

    res.json({
      mensaje: "Estado actualizado correctamente"
    })
  })
}