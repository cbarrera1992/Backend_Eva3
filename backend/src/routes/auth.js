const express = require("express")
const router = express.Router()
const bcrypt = require("bcrypt")
const db = require("../config/db")
const jwt = require("jsonwebtoken")
const verifyToken = require("../middlewares/authMiddleware")

// Registro usuario
router.post("/register", async (req, res) => {
    try {
        const { nombre, correo, password } = req.body

        // Verificar campos
        if (!nombre || !correo || !password) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            })
        }

        // Verificar si existe
        const [userExists] = await db.query(
            "SELECT * FROM usuarios WHERE correo = ?",
            [correo]
        )

        if (userExists.length > 0) {
            return res.status(400).json({
                message: "El correo ya existe"
            })
        }

        // Encriptar password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Insertar usuario
        await db.query(
            "INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)",
            [nombre, correo, hashedPassword]
        )

        res.status(201).json({
            message: "Usuario registrado correctamente"
        })

    } catch (error) {
        console.log(error)

        res.status(500).json({
            message: "Error servidor"
        })
    }
})

router.post("/login", async (req, res) => {
    try {

        const { correo, password } = req.body

        // Verificar campos
        if (!correo || !password) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            })
        }

        // Buscar usuario
        const [users] = await db.query(
            "SELECT * FROM usuarios WHERE correo = ?",
            [correo]
        )

        if (users.length === 0) {
            return res.status(400).json({
                message: "Usuario no encontrado"
            })
        }

        const user = users[0]

        // Comparar password
        const validPassword = await bcrypt.compare(
            password,
            user.password
        )

        if (!validPassword) {
            return res.status(400).json({
                message: "Contraseña incorrecta"
            })
        }

        // Generar token
        const token = jwt.sign(
            {
                id: user.id,
                correo: user.correo
            },
            "secretkey",
            {
                expiresIn: "24h"
            }
        )

        res.json({
            message: "Login correcto",
            token,
            usuario: {
                id: user.id,
                nombre: user.nombre,
                correo: user.correo
            }
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({
            message: "Error servidor"
        })
    }
})

router.get("/profile", verifyToken, async (req, res) => {

    try {

        const [users] = await db.query(
            "SELECT id, nombre, correo FROM usuarios WHERE id = ?",
            [req.user.id]
        )

        res.json(users[0])

    } catch (error) {

        console.log(error)

        res.status(500).json({
            message: "Error servidor"
        })
    }
})


module.exports = router