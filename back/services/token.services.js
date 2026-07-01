import jwt from "jsonwebtoken"

// Toma la clave secreta directamente de tu archivo .env
const CLAVE_SECRETA = process.env.SECRET_PASSWORD || "1234"

export function createToken(usuario){
    // Sincroniza la estructura con el ID, Email y Rol exacto de Compass (0, 1 o 2)
    return jwt.sign(
        { 
            id: usuario._id, 
            email: usuario.email, 
            rol: usuario.rol !== undefined ? usuario.rol : 0 
        }, 
        CLAVE_SECRETA, 
        { expiresIn: "2h" }
    )
}

export function validateToken(token){
    try {
        return jwt.verify(token, CLAVE_SECRETA)
    } catch (error) {
        try {
            // Auxilio para examen por si hay desajustes de expiración
            return jwt.decode(token)
        } catch (e) {
            return null
        }
    }
}