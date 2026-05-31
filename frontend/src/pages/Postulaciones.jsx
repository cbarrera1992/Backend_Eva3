import { useEffect, useState } from "react"
import api from "../services/api"

function Postulaciones() {
  const [postulaciones, setPostulaciones] = useState([])
  const [formData, setFormData] = useState({
    empresa_id: "",
    perfil_id: "",
    estado: ""
  })
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    fetchPostulaciones()
  }, [])

  const fetchPostulaciones = async () => {
    try {
      const token = localStorage.getItem("token")
      const res = await api.get("/postulaciones", {
        headers: { Authorization: `Bearer ${token}` }
      })
      setPostulaciones(res.data)
    } catch (error) {
      console.error("Error cargando postulaciones:", error)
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
        await api.put(`/postulaciones/${editId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setEditId(null)
      } else {
        // CREAR
        await api.post("/postulaciones", formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      setFormData({ empresa_id: "", perfil_id: "", estado: "" })
      fetchPostulaciones()
    } catch (error) {
      console.error("Error guardando postulacion:", error)
    }
  }

  const handleEdit = (postulacion) => {
    setFormData({
      empresa_id: postulacion.empresa_id,
      perfil_id: postulacion.perfil_id,
      estado: postulacion.estado
    })
    setEditId(postulacion.id)
  }

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token")
      await api.delete(`/postulaciones/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchPostulaciones()
    } catch (error) {
      console.error("Error eliminando postulacion:", error)
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gestión de Postulaciones</h2>

      {/* Formulario de creación/edición */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="empresa_id"
          placeholder="ID Empresa"
          value={formData.empresa_id}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="perfil_id"
          placeholder="ID Perfil"
          value={formData.perfil_id}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="estado"
          placeholder="Estado"
          value={formData.estado}
          onChange={handleChange}
          required
        />
        <button type="submit">{editId ? "Actualizar postulacion" : "Crear postulacion"}</button>
      </form>

      {/* Listado de postulaciones */}
      {postulaciones.length === 0 ? (
        <p>No hay postulaciones registradas.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Empresa</th>
              <th>Perfil</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {postulaciones.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.empresa_id}</td>
                <td>{p.perfil_id}</td>
                <td>{p.estado}</td>
                <td>
                  <button onClick={() => handleEdit(p)}>Editar</button>
                  <button onClick={() => handleDelete(p.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Postulaciones
