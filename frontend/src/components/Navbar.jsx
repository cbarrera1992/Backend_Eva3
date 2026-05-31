import { Link, useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem("token")
    navigate("/")
  }

  return (
    <nav
      style={{
        padding: "15px",
        background: "#222",
        color: "white",
        display: "flex",
        gap: "20px"
      }}
    >
      <Link to="/dashboard" style={{ color: "white" }}>
        Dashboard
      </Link>

      <Link to="/usuarios" style={{ color: "white" }}>
        Usuarios
      </Link>

      <Link to="/perfiles" style={{ color: "white" }}>
        Perfiles
      </Link>

      <Link to="/empresas" style={{ color: "white" }}>
        Empresas
      </Link>

      <Link to="/postulaciones" style={{ color: "white" }}>
        Postulaciones
      </Link>
<Link to="/Register" style={{ color: "white" }}>
        Registro
      </Link>
     
    </nav>
  )
}

export default Navbar
