import express from "express"
import cors from "cors"
import { MongoClient, ObjectId } from "mongodb"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

// Importamos tus rutas originales del CRUD de mascotas
import rutasClientes from "./api/routes/clientes.routes.js" 

const app = express()

app.use(cors())
app.use(express.json())

const CLAVE_SECRETA = process.env.SECRET_PASSWORD || "1234"

// 🗄️ Conexión a MongoDB Atlas
const URI = "mongodb+srv://lucia:lucia1234@veterinaria.rryx9ti.mongodb.net"
const client = new MongoClient(URI)
export let db;

async function conectarDB() {
    try {
        await client.connect()
        db = client.db("AH20232CP1")
        console.log("🔌 MongoDB conectado exitosamente en la nube: AH20232CP1")
    } catch (error) {
        console.error("❌ Error al conectar a MongoDB:", error)
    }
}
conectarDB()

// Inyectamos la BD en el request de forma segura
app.use((req, res, next) => {
    req.db = db;
    next();
})

// ==========================================
//  RUTAS DE AUTENTICACIÓN Y USUARIOS
// ==========================================

app.post("/api/usuarios/login", async (req, res) => {
    const { email, password } = req.body
    try {
        const usuario = await db.collection("usuarios").findOne({ email: email.toLowerCase().trim() })
        if (!usuario) return res.status(400).json({ message: "El usuario no existe" })

        const match = await bcrypt.compare(password, usuario.password)
        if (!match) return res.status(400).json({ message: "Contraseña incorrecta" })

        const token = jwt.sign(
            { id: usuario._id.toString(), email: usuario.email, rol: usuario.rol !== undefined ? Number(usuario.rol) : 0 }, 
            CLAVE_SECRETA, 
            { expiresIn: "2h" }
        )
        return res.status(200).json({ token, user: { email: usuario.email, rol: usuario.rol } })
    } catch (error) {
        return res.status(500).json({ message: "Error interno" })
    }
})

app.post("/api/usuarios", async (req, res) => {
    const { email, password, rol } = req.body
    try {
        const existe = await db.collection("usuarios").findOne({ email: email.toLowerCase().trim() })
        if (existe) return res.status(400).json({ message: "El email ya está registrado" })

        const salt = await bcrypt.genSalt(11)
        const passwordEncriptada = await bcrypt.hash(password, salt)

        await db.collection("usuarios").insertOne({
            email: email.toLowerCase().trim(),
            password: passwordEncriptada,
            rol: rol !== undefined ? Number(rol) : 0
        })
        return res.status(201).json({ message: "Usuario creado con éxito" })
    } catch (error) {
        return res.status(500).json({ message: "Error al registrar" })
    }
})

app.get("/api/usuarios", async (req, res) => {
    try {
        const listaUsuarios = await db.collection("usuarios").find().toArray()
        const limpios = listaUsuarios.map(u => ({ ...u, password: undefined }))
        return res.status(200).json(limpios)
    } catch (error) {
        return res.status(500).json({ message: "Error al listar usuarios" })
    }
})

app.patch("/api/usuarios/:id/rol", async (req, res) => {
    const { id } = req.params
    let numeroRol = 0

    if (typeof req.body === 'number') {
        numeroRol = req.body
    } else if (req.body && req.body.rol !== undefined) {
        numeroRol = Number(req.body.rol)
    }

    try {
        await db.collection("usuarios").updateOne(
            { _id: new ObjectId(id) },
            { $set: { rol: numeroRol } }
        )
        return res.status(200).json({ message: "Rol asignado con éxito", nuevoRol: numeroRol })
    } catch (error) {
        return res.status(500).json({ message: "Error al asignar el rol" })
    }
})

// ==========================================
// CRUD DE MASCOTAS
// ==========================================
app.use("/api/clientes", rutasClientes)

app.listen(3333, () => {
    console.log(" Servidor corriendo en http://localhost:3333")
})