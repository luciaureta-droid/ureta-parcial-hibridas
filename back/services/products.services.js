import { MongoClient, ObjectId } from "mongodb"

const client = new MongoClient("mongodb+srv://admin:admin@veterinaria.rryx9ti.mongodb.net/")
const db = client.db("AH20232CP1")

// pasa un objeto 'filter' completo en vez de parámetros sueltos
export async function getProductos(filter = {}) { 
    try {
        await client.connect()
        
        // 1. Iniciamos el filtro base (lo que no esté borrado)
        const filterMongo = { borrado: { $ne: true } }

        // Si tu veterinaria filtra por sección (ej: "alimento", "farmacia")
        if (filter?.seccion) {
            filterMongo.seccion = filter.seccion
        }

        // 2. Filtros de precio individuales (estilo del profe)
        if (filter?.precio_max) filterMongo.precio = { $lte: parseInt(filter?.precio_max) }
        if (filter?.precio_min) filterMongo.precio = { $gte: parseInt(filter?.precio_min) }

        // 3. El condicional compuesto con $and que usó el profe en su clase
        if (filter?.precio_min && filter?.precio_max) {
            filterMongo.$and = [
                {
                    precio: { $lte: parseInt(filter?.precio_max) }
                },
                {
                    precio: { $gte: parseInt(filter?.precio_min) }
                }
            ]
        }

        // Apuntamos a tu colección "veterinaria"
        return db.collection("veterinaria").find(filterMongo).toArray()
        
    } catch (error) {
        return []
    }
}

export async function getProductosById(id) {
    try {
        await client.connect()
        return db.collection("veterinaria").findOne({ _id: new ObjectId(id) })
    } catch (error) { 
        return {} 
    }
}

export async function productSave(producto) {
    try {
        await client.connect()
        
        // Mantenemos tu conversión a entero para proteger la DB
        if (producto.precio) {
            producto.precio = parseInt(producto.precio)
        }
        
        return db.collection("veterinaria").insertOne(producto)
    } catch (error) { 
        throw new Error(error) 
    }
}

export async function editProductosById(producto) {
    try {
        await client.connect()
        
        // Mantenemos tu conversión a entero
        if (producto.precio) {
            producto.precio = parseInt(producto.precio)
        }

        // ATENCIÓN ACÁ: El profe recibe el objeto entero, saca el _id 
        // y usa el resto (...productoSinId) para el $set.
        const { _id, ...productoSinId } = producto
        
        await db.collection("veterinaria").updateOne(
            { _id: new ObjectId(_id) }, 
            { $set: productoSinId }
        )
        return producto._id
    } catch (error) { 
        throw new Error(error) 
    }
}

export async function deleteProduct(id) {
    try {
        await client.connect()
        await db.collection("veterinaria").updateOne(
            { _id: new ObjectId(id) }, 
            { $set: { borrado: true } }
        )
        return id
    } catch (error) { 
        throw new Error(error) 
    }
}