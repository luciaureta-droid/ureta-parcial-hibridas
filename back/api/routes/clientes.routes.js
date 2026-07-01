import express from 'express'
import * as controller from "../../controllers/clientes.controllers.js"

const router = express.Router()

//  NOTA: Van con "/" porque la palabra "/api/clientes" ya se la pone el main.js automáticamente
router.get("/", controller.getClientes)
router.get("/:id", controller.getClienteById)
router.post("/", controller.guardarCliente)
router.delete("/:id", controller.borrarCliente)
router.put("/:id", controller.actualizarCliente)

export default router