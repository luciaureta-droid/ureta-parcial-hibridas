import express from 'express'
// Importamos el controlador de usuarios original
import * as controller from "../controllers/usuarios.controllers.js" 

const router = express.Router()

// Verificá si tu controlador exporta 'login' o 'loginUsuario'. 
// Si da error, temporalmente podés comentar estas líneas poniéndoles // adelante
if (controller.login) {
    router.post("/login", controller.login)
}
if (controller.crearUsuario) {
    router.post("/", controller.crearUsuario)
}

export default router