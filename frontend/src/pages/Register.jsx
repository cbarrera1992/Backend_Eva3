import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import api from "../services/api"

function Register() {

    const navigate = useNavigate()

    const [form, setForm] = useState({
        nombre: "",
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

            await api.post(
                "/auth/register",
                form
            )

            alert("Usuario registrado")

            navigate("/")

        } catch (error) {

            console.log(error)

            alert("Error registro")
        }
    }

    return (

        <div
            className="container"
            style={{
                padding: "40px"
            }}
        >

            <h1>Registro</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre"
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="email"
                    name="correo"
                    placeholder="Correo"
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Contraseña"
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    Registrarse
                </button>

            </form>

            <br />

            <Link to="/">
                ¿Ya tienes cuenta? Inicia sesión
            </Link>

        </div>
    )
}

export default Register