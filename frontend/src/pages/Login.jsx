import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../services/api"
import { Link } from "react-router-dom"
function Login() {

    const navigate = useNavigate()

    const [form, setForm] = useState({
        correo: "",
        password: ""
    })

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            const response = await api.post(
                "/auth/login",
                form
            )

            localStorage.setItem(
                "token",
                response.data.token
            )

            alert("Login correcto")

            navigate("/dashboard")

        } catch (error) {

            alert("Error login")
        }
    }

    return (
    <div className="container">

        <h1>Login</h1>

        <form onSubmit={handleSubmit}>

            <input
                type="email"
                name="correo"
                placeholder="Correo"
                onChange={handleChange}
            />

            <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
            />

            <button type="submit">
                Ingresar
            </button>

        </form>

        <br />

        <Link to="/register">
            Crear cuenta
        </Link>

    </div>
)
}

export default Login