import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Usuarios from "./pages/Usuarios"
import Perfiles from "./pages/Perfiles"
import Empresas from "./pages/Empresas"
import Postulaciones from "./pages/Postulaciones"

function App() {
  return (
    <Router>
      {/* Navbar siempre visible */}
      <Navbar />

      {/* Contenido de cada página */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/perfiles" element={<Perfiles />} />
        <Route path="/empresas" element={<Empresas />} />
        <Route path="/postulaciones" element={<Postulaciones />} />
      </Routes>
    </Router>
  )
}

export default App
