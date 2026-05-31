const jwt = require("jsonwebtoken")

const verifyToken = (req, res, next) => {

    const token = req.headers.authorization

    if (!token) {
        return res.status(401).json({
            message: "Token requerido"
        })
    }

    try {

        const cleanToken = token.replace("Bearer ", "")

        const decoded = jwt.verify(cleanToken, "secretkey")

        req.user = decoded

        next()

    } catch (error) {

        return res.status(401).json({
            message: "Token inválido"
        })
    }
}

module.exports = verifyToken