import { MongoClient, ObjectId } from "mongodb"
import { createToken } from "./token.services.js"
import bcrypt from "bcryptjs"

//  CONEXIÓN MODIFICADA CON LOSDATOS DE MONGODB COMPASS
const client = new MongoClient("mongodb+srv://admin:admin@veterinaria.rryx9ti.mongodb.net/")
const db = client.db("AH20232CP1") 

const USER = 0
const ADMIN = 1
const SUPERADMIN = 2

// 1. Registrar un nuevo usuario en la base de datos
export async function createUser(usuario) {
    await client.connect()

    const existe = await db.collection("usuarios").findOne({ email: usuario.email })
    if (existe) throw new Error("No se pudo registrar")

    //  Encriptamos la contraseña de forma segura con bcrypt
    usuario.password = await bcrypt.hash(usuario.password, 11)

    //  SOLUCIÓN FLEXIBLE: Eliminamos cualquier variante que mande el frontend para evitar que falle
    delete usuario.passwordConfirm
    delete usuario.confirmPassword
    delete usuario.confirmarPassword

    // Insertamos el objeto limpio en MongoDB asignándole por defecto el rol USER (0)
    await db.collection("usuarios").insertOne({ ...usuario, rol: USER })

    return { ...usuario, password: undefined }
}

// 2. Autenticar un usuario y generarle su Token JWT
export async function login(usuario) {
    await client.connect()
    const existe = await db.collection("usuarios").findOne({ email: usuario.email })

    if (!existe) throw new Error("No se pudo ingresar")

    const esValido = await bcrypt.compare(usuario.password, existe.password)

    if (!esValido) throw new Error("No se pudo ingresar")

    if (!existe?.rol) {
        existe.rol = USER
    }

    console.log("Usuario autenticado en DB:", existe)

    // Generamos el token usando el servicio nativo
    const token = createToken(existe)

    return { ...existe, password: undefined, _id: undefined, token: token }
}

// 3. Obtener el listado de usuarios limpiando las contraseñas
export async function getUsuarios() {
    await client.connect()

    const usuarios = await db.collection("usuarios").find().toArray()

    return usuarios.map(user => {
        return { ...user, password: undefined, passwordConfirm: undefined }
    })
}

// 4. Cambiar el rol de un usuario (para los permisos de administrador)
export async function asignarRol(idUsuario, rol) {
    await client.connect()
    return await db.collection("usuarios").updateOne(
        { _id: new ObjectId(idUsuario) },
        {
            $set: { rol: rol }
        }
    )
}