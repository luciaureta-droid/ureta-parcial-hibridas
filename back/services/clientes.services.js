import { MongoClient, ObjectId } from "mongodb"
// Importamos la función de guardar productos/mascotas del otro servicio si la necesitas
import { productSave, getProductosById } from "./products.services.js" 

const client = new MongoClient("mongodb+srv://admin:admin@veterinaria.rryx9ti.mongodb.net/")
const db = client.db("AH20232CP1")

// 1. Obtener clientes con los  filtros avanzados 
export async function getClientes(filter = {}) {
    try {
        await client.connect()
        const filterMongo = { eliminado: { $ne: true } } 
            
        if (filter?.nombre) filterMongo.$text = { $search: filter.nombre }
        if (filter?.eliminado) filterMongo.eliminado = true

        return db.collection("Clientes").find(filterMongo).toArray()
    } catch (error) { 
        return [] 
    }
}

// 2. Obtener cliente por ID
export async function getClienteById(id) {
    try {
        await client.connect()
        return db.collection("Clientes").findOne({ _id: new ObjectId(id) })
    } catch (error) { 
        throw new Error(error) 
    }
}

// 3. Guardar cliente nuevo
export async function saveCliente(cliente) {
    try {
        await client.connect()
        return db.collection("Clientes").insertOne(cliente)
    } catch (error) { 
        throw new Error(error) 
    }
}

// 4. Borrado lógico (El profe no usa deleteOne, usa $set: { eliminado: true })
export async function deleteCliente(id) {
    try {
        await client.connect()
        return db.collection("Clientes").updateOne(
            { _id: new ObjectId(id) },
            { $set: { eliminado: true } }
        )
    } catch (error) { 
        throw new Error(error) 
    }
}

// 5. Editar Cliente
export async function editClienteById(cliente) {
    try {
        await client.connect()
        const { _id, ...data } = cliente
        await db.collection("Clientes").updateOne(
            { _id: new ObjectId(_id) },
            { $set: data }
        )
        return cliente._id
    } catch (error) { 
        throw new Error(error) 
    }
}

// ==========================================
// LAS (RELACIONES)
// ==========================================

// 6. Vincular un producto existente como "Favorito" del Cliente (Misma lógica que asignarFavorito)
export async function asignarProductoFavorito(idCliente, idProducto) {
    try {
        await client.connect()
        // Buscamos el producto/servicio veterinario en la otra colección
        const producto = await getProductosById(idProducto)
        
        // Lo metemos en el array 'productosFavoritos' del cliente sin repetidos ($addToSet)
        return await db.collection("Clientes").updateOne(
            { _id: new ObjectId(idCliente) },
            { $addToSet: { productosFavoritos: { ...producto } } }
        )
    } catch (error) {
        throw new Error(error)
    }
}

// 7. Registrar una mascota/compra y asignarla al Cliente (Misma lógica que crearCafe)
export async function registrarMascotaACliente(idCliente, datosMascota) {
    try {
        await client.connect()
        datosMascota.duenio_id = idCliente // Le asignamos el dueño antes de guardar
        
        // Guardamos la mascota/producto en la colección general de veterinaria
        const resultado = await productSave(datosMascota)
        
        // Metemos una copia de la mascota dentro del array 'mascotas' del dueño
        await db.collection("Clientes").updateOne(
            { _id: new ObjectId(idCliente) },
            { $addToSet: { mascotas: { ...datosMascota } } }
        )
        return datosMascota
    } catch (error) {
        throw new Error(error)
    }
}

// 8. Traer las mascotas vinculadas que tiene adentro el Cliente (Misma lógica que getCafeCreado)
export async function getMascotasDeCliente(idCliente) {
    try {
        await client.connect()
        const cliente = await db.collection("Clientes").findOne({ _id: new ObjectId(idCliente) })
        return cliente?.mascotas ? cliente.mascotas : []
    } catch (error) {
        throw new Error(error)
    }
}