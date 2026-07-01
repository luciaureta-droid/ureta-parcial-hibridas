import * as service from "../../services/products.services.js"

// 1. Obtener todos los productos (Mantenemos tus filtros de query pero simplificados )
export function getProductos(req, res) {
    const filter = req.query // Mongoose puede recibir directamente el filter completo
    return service.getProductos(filter)
        .then(productos => res.status(200).json(productos))
        .catch(err => res.status(500).json({ message: "No se pueden obtener los productos" }))
}

// 2. Obtener un producto por ID (Corregido con { data: producto })
export function getProductoById(req, res) {
    const id = req.params.id;
    return service.getProductosById(id)
        .then(producto => {
            if (!producto) {
                return res.status(404).json({ message: 'Producto no encontrado' });
            }
            res.status(200).json({ data: producto }); // Agregado el envoltorio 'data' del profe
        })
        .catch(err => res.status(500).json({ message: "Error interno del servidor" }))
}

// 3. Guardar un nuevo producto (POST) - Modificado para mapear campos como el profe
export function guardarProducto(req, res) {
    const producto = {
        nombre: req.body.nombre,
        precio: req.body.precio
    }
    service.productSave(producto)
        .then(productoGuardado => res.status(201).json(productoGuardado))
        .catch(err => res.status(500).json({ message: "Error al intentar guardar el producto" }))
}

// 4. Borrar un producto (DELETE) - Corregido con Object.keys y status 202/404
export function borrarProducto(req, res) {
    const id = req.params.id
    service.deleteProduct(id)
        .then((producto) => {
            if (producto && Object.keys(producto).length != 0) {
                res.status(202).json(producto) // Cambiado a 202 como el profe
                return
            }
            res.status(404).json({ message: "No se pudo encontrar el producto" })
        })
        .catch(err => res.status(500).json({ message: "No se pudo borrar el producto" }))
}

// 5. Reemplazar producto completo (PUT) - Corregido paso de parámetro único y Object.keys
export function reemplazarProducto(req, res) {
    const id = req.params.id
    const producto = {
        _id: id,
        nombre: req.body?.nombre,
        precio: req.body?.precio
    }
    service.editProductosById(producto) // Se pasa el objeto completo
        .then(productoResult => {
            if (productoResult && Object.keys(productoResult).length != 0) {
                res.status(202).json(productoResult)
                return
            }
            res.status(404).json({ message: "No pude encontrar el producto" })
        })
        .catch(err => res.status(500).json({ message: "No se puede reemplazar el producto" }))
}

// 6. Actualizar parcialmente (PATCH) - Corregido con consulta previa y paso de parámetro único
export async function actualizarProducto(req, res) {
    const id = req.params.id

    // Buscamos el antiguo igual que hace el profe
    const productoAntiguo = await service.getProductosById(id)

    if (!productoAntiguo) {
        return res.status(404).json({ message: "No pude encontrar el producto antiguo" });
    }

    const producto = {
        _id: id,
        nombre: req.body?.nombre ? req.body?.nombre : productoAntiguo.nombre,
        precio: req.body?.precio ? req.body?.precio : productoAntiguo.precio,
    }

    service.editProductosById(producto) // Se pasa el objeto completo
        .then(productoResult => {
            if (productoResult && Object.keys(productoResult).length != 0) {
                res.status(202).json(productoResult)
                return
            }
            res.status(404).json({ message: "No pude encontrar el producto" })
        })
        .catch(err => res.status(500).json({ message: "No se puede reemplazar el producto" }))
}