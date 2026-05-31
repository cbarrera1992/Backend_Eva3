import { useEffect, useState } from "react"
import api from "../services/api"
import { useNavigate } from "react-router-dom"

function Dashboard() {
  const [usuario, setUsuario] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      navigate("/")
      return
    }
    obtenerPerfil()
  }, [])

  const obtenerPerfil = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await api.get("/auth/profile", {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUsuario(response.data)
    } catch (error) {
      console.log(error)
      alert("Sesión expirada")
      localStorage.removeItem("token")
      navigate("/")
    }
  }

  const cerrarSesion = () => {
    localStorage.removeItem("token")
    navigate("/")
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard</h1>

      {usuario && (
        <div>
          <h2>Bienvenido {usuario.nombre}</h2>
          <p>Correo: {usuario.correo}</p>
        </div>
      )}

      <button onClick={cerrarSesion}>Cerrar sesión</button>
    </div>
  )
}

export default Dashboard
