import * as service from "../services/clientes.services.js" 
// Sube un nivel desde controllers/ a back/ y entra directo a services/

// 1. Obtener todos los clientes
export const getClientes = (req, res) => {
    service.getClientes()
        .then(clientes => res.status(200).json(clientes))
        .catch(error => res.status(500).json({ message: "Error al obtener clientes", error: error.message }))
}

// 2. Obtener un cliente por su ID
export const getClienteById = (req, res) => {
    const { id } = req.params
    service.getClienteById(id)
        .then(cliente => {
            if (!cliente) return res.status(404).json({ message: "Cliente no encontrado" })
            res.status(200).json(cliente)
        })
        .catch(error => res.status(500).json({ message: "Error al obtener el cliente", error: error.message }))
}

// 3. Crear un cliente nuevo (Alta)
export const guardarCliente = (req, res) => {
    const { nombre, tipo } = req.body
    service.guardarCliente({ nombre, tipo, descripcion: req.body.descripcion || "", foto: req.body.foto || "" })
        .then(clienteGuardado => res.status(201).json(clienteGuardado))
        .catch(error => res.status(400).json({ message: "Error al guardar el cliente", error: error.message }))
}

// 4. Modificar un cliente existente (PUT)
export const actualizarCliente = (req, res) => {
    const { id } = req.params
    const { nombre, tipo } = req.body 
    service.actualizarCliente(id, { nombre, tipo })
        .then(clienteActualizado => {
            if (!clienteActualizado) return res.status(404).json({ message: "No se encontró el cliente" })
            res.status(200).json({ message: "¡Cliente modificado!", data: clienteActualizado })
        })
        .catch(error => res.status(500).json({ message: "Error al actualizar", error: error.message }))
}

// 5. Borrar un cliente (Baja)
export const borrarCliente = (req, res) => {
    const { id } = req.params
    service.borrarCliente(id)
        .then(clienteEliminado => {
            if (!clienteEliminado) return res.status(404).json({ message: "Cliente no encontrado" })
            res.status(200).json({ message: "Cliente eliminado correctamente" })
        })
        .catch(error => res.status(500).json({ message: "Error al borrar", error: error.message }))
}