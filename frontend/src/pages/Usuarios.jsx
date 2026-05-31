import { useEffect, useState } from "react"
import api from "../services/api"

function Usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [formData, setFormData] = useState({ correo: "", tipo: "" })
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    fetchUsuarios()
  }, [])

  const fetchUsuarios = async () => {
    try {
      const token = localStorage.getItem("token")
      const res = await api.get("/usuarios", {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUsuarios(res.data)
    } catch (error) {
      console.error("Error cargando usuarios:", error)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem("token")
      if (editId) {
        // EDITAR
        await api.put(`/usuarios/${editId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setEditId(null)
      } else {
        // CREAR
        await api.post("/usuarios", formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      setFormData({ correo: "", tipo: "" })
      fetchUsuarios()
    } catch (error) {
      console.error("Error guardando usuario:", error)
    }
  }

  const handleEdit = (usuario) => {
    setFormData({ correo: usuario.correo, tipo: usuario.tipo })
    setEditId(usuario.id)
  }

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token")
      await api.delete(`/usuarios/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchUsuarios()
    } catch (error) {
      console.error("Error eliminando usuario:", error)
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gestión de Usuarios</h2>

      {/* Formulario de creación/edición */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="email"
          name="correo"
          placeholder="Correo"
          value={formData.correo}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="tipo"
          placeholder="Tipo de usuario"
          value={formData.tipo}
          onChange={handleChange}
          required
        />
        <button type="submit">{editId ? "Actualizar usuario" : "Crear usuario"}</button>
      </form>

      {/* Listado de usuarios */}
      {usuarios.length === 0 ? (
        <p>No hay usuarios registrados.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Correo</th>
              <th>Tipo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.correo}</td>
                <td>{u.tipo}</td>
                <td>
                  <button onClick={() => handleEdit(u)}>Editar</button>
                  <button onClick={() => handleDelete(u.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Usuarios
