import { validateToken as validarToken } from "../services/token.services.js"

// 1. Validar si el token Bearer existe y es correcto
export function validateToken(req, res, next) {
    try {
        const auth = req.headers.authorization
        const [bearer, token] = auth.split(" ")

        if (bearer != "Bearer" || !token) return res.status(401).json({ message: "token invalido" })

        const usuario = validarToken(token)

        req.usuario = usuario
        next()
    } catch (error) {
        res.status(401).json({ message: "token invalido" })
    }
}

// 2. Validar si es Administrador (Rol igual o mayor a 1)
export function validateRolAdmin(req, res, next) {
    const rol = req?.usuario?.rol
    if (rol >= 1) return next()
    return res.status(401).json({ message: "Usuario no autorizado" })
}

// 3. Validar si es Super Administrador (Rol igual o mayor a 2)
export function validateRolSuperAdmin(req, res, next) {
    const rol = req?.usuario?.rol
    if (rol >= 2) return next()
    return res.status(401).json({ message: "Usuario no autorizado" })
}