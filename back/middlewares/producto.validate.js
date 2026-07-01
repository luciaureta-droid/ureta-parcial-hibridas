import { productosSchema } from "../schemas/productos.js"

// Middleware para validar el cuerpo de los productos de la veterinaria
export function validateProducto(req, res, next) {
    console.log("Validando!!!!")
    productosSchema.validate(req.body, { abortEarly: false, stripUnknown: true })
        .then(() => next())
        .catch((err) => res.status(400).json({ message: err.errors }))
}