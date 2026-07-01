import { clientesSchema } from "../schemas/clientes.js"

// Middleware para validar el cuerpo de los clientes/mascotas
export function clienteValidate(req, res, next) {
    console.log("Validando Clientes!!!!")
    clientesSchema.validate(req.body, { abortEarly: false, stripUnknown: true })
        .then(() => next())
        .catch((err) => res.status(400).json({ message: err.errors }))
}