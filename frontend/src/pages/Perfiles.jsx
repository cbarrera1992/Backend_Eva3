import { useEffect, useState } from "react"
import api from "../services/api"

function Perfiles() {
  const [perfiles, setPerfiles] = useState([])
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    experiencia: ""
  })
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    fetchPerfiles()
  }, [])

  const fetchPerfiles = async () => {
    try {
      const token = localStorage.getItem("token")
      const res = await api.get("/perfiles", {
        headers: { Authorization: `Bearer ${token}` }
      })
      setPerfiles(res.data)
    } catch (error) {
      console.error("Error cargando perfiles:", error)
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
        await api.put(`/perfiles/${editId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setEditId(null)
      } else {
        // CREAR
        await api.post("/perfiles", formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      setFormData({ titulo: "", descripcion: "", experiencia: "" })
      fetchPerfiles()
    } catch (error) {
      console.error("Error guardando perfil:", error)
    }
  }

  const handleEdit = (perfil) => {
    setFormData({
      titulo: perfil.titulo,
      descripcion: perfil.descripcion,
      experiencia: perfil.experiencia
    })
    setEditId(perfil.id)
  }

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token")
      await api.delete(`/perfiles/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchPerfiles()
    } catch (error) {
      console.error("Error eliminando perfil:", error)
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gestión de Perfiles</h2>

      {/* Formulario de creación/edición */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="titulo"
          placeholder="Título"
          value={formData.titulo}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="descripcion"
          placeholder="Descripción"
          value={formData.descripcion}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="experiencia"
          placeholder="Experiencia"
          value={formData.experiencia}
          onChange={handleChange}
          required
        />
        <button type="submit">{editId ? "Actualizar perfil" : "Crear perfil"}</button>
      </form>

      {/* Listado de perfiles */}
      {perfiles.length === 0 ? (
        <p>No hay perfiles registrados.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Título</th>
              <th>Descripción</th>
              <th>Experiencia</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {perfiles.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.titulo}</td>
                <td>{p.descripcion}</td>
                <td>{p.experiencia}</td>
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

export default Perfiles
