import { useEffect, useState } from "react"
import api from "../services/api"

function Empresas() {
  const [empresas, setEmpresas] = useState([])
  const [formData, setFormData] = useState({
    empresa: "",
    rubro: "",
    correo: ""
  })

  useEffect(() => {
    fetchEmpresas()
  }, [])

  const fetchEmpresas = async () => {
    try {
      const token = localStorage.getItem("token")
      const res = await api.get("/empresas", {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEmpresas(res.data)
    } catch (error) {
      console.error("Error cargando empresas:", error)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem("token")
      await api.post("/empresas", formData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setFormData({ empresa: "", rubro: "", correo: "" })
      fetchEmpresas() // refresca la lista
    } catch (error) {
      console.error("Error creando empresa:", error)
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gestión de Empresas</h2>

      {/* Formulario de creación */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="empresa"
          placeholder="Nombre de la empresa"
          value={formData.empresa}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="rubro"
          placeholder="Rubro"
          value={formData.rubro}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="correo"
          placeholder="Correo"
          value={formData.correo}
          onChange={handleChange}
          required
        />
        <button type="submit">Crear empresa</button>
      </form>

      {/* Listado de empresas */}
      {empresas.length === 0 ? (
        <p>No hay empresas registradas.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Empresa</th>
              <th>Rubro</th>
              <th>Correo</th>
            </tr>
          </thead>
          <tbody>
            {empresas.map(e => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.empresa}</td>
                <td>{e.rubro}</td>
                <td>{e.correo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Empresas
