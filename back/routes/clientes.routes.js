import express from "express"
import * as controller from "../controllers/clientes.controllers.js"

const route = express.Router()

// Le cambiamos el nombre a /ver-clientes para que no choque con /api/clientes
route.get("/ver-clientes", controller.getClientes)

export default route