import * as services from "../../services/usuarios.services.js"

// 1. Registro de Usuarios (POST)
export function createUser(req, res) {
    services.createUser(req.body)
        .then(usuario => res.status(201).json(usuario))
        .catch(err => res.status(500).json({ message: "Error al registrar el usuario", error: err }))
}

// 2. Login de Usuarios (POST) - Devolverá el JWT
export function login(req, res) {
    services.login(req.body)
        .then(usuario => res.status(200).json(usuario))
        .catch(err => res.status(400).json({ message: "Usuario o contraseña incorrectos" }))
}

// 3. Obtener todos los usuarios (GET) - Ideal para administración de la veterinaria
export function getUsuarios(req, res) {
    services.getUsuarios()
        .then(usuarios => res.status(200).json(usuarios))
        .catch(err => res.status(500).json({ message: "Error al obtener los usuarios" }))
}

// 4. Asignar Rol (PATCH/PUT) - Ej: Cambiar rol de un usuario a 'admin' o 'veterinario'
export function asignarRol(req, res) {
    const idUsuario = req.params.idUsuario
    const rol = req.body.rol

    if (!idUsuario) {
        return res.status(404).json({ message: "El id es obligatorio" })
    }

    services.asignarRol(idUsuario, rol)
        .then(data => res.status(202).json(data))
        .catch(err => res.status(500).json({ message: "No se pudo asignar el rol" }))
}