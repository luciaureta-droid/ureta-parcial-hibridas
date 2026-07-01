import { ObjectId } from "mongodb"

export const getClientes = async (req, res) => {
    const database = req.db;
    if (!database) return res.status(200).json([]);

    try {
        let lista = await database.collection("clientes").find().toArray();
        
        if (lista.length === 0) {
            lista = await database.collection("mascotas").find().toArray();
        }
        
        const registrosNormalizados = lista.map(item => {
            const nombreFinal = item.nombre || item.nombreCompleto || "";
            const tipoFinal = item.tipo || item.especie || item.tipoCliente || "";
            return {
                ...item,
                _id: item._id.toString(),
                nombre: nombreFinal,
                nombreCompleto: nombreFinal,
                tipo: tipoFinal,
                especie: tipoFinal,
                tipoCliente: tipoFinal,
                descripcion: item.descripcion || "",
                foto: item.foto || ""
            }
        });
        
        // 返回数组 (Por las dudas, si tu hook usa res.data directo)
        return res.status(200).json(registrosNormalizados);
    } catch (error) {
        return res.status(500).json({ message: "Error al obtener registros", error: error.message });
    }
}

export const getClienteById = async (req, res) => {
    const { id } = req.params
    const database = req.db;
    if (!database) return res.status(500).json({ message: "Base de datos no conectada" });

    try {
        let item = await database.collection("clientes").findOne({ _id: new ObjectId(id) });
        if (!item) {
            item = await database.collection("mascotas").findOne({ _id: new ObjectId(id) });
        }
        if (!item) return res.status(404).json({ message: "Registro no encontrado" });
        
        const nombreFinal = item.nombre || item.nombreCompleto || "";
        const tipoFinal = item.tipo || item.especie || item.tipoCliente || "";

        const obj = {
            ...item,
            _id: item._id.toString(),
            nombre: nombreFinal,
            nombreCompleto: nombreFinal,
            tipo: tipoFinal,
            especie: tipoFinal,
            tipoCliente: tipoFinal
        };

        // Tu DeleteMascota y Detalle buscan adentro de data (.then(res => res.data))
        // Envolvemos el resultado en un objeto "data" para cumplir esa regla del front
        return res.status(200).json({ data: obj, ...obj });
    } catch (error) {
        return res.status(500).json({ message: "Error al obtener el registro", error: error.message });
    }
}

export const guardarCliente = async (req, res) => {
    const database = req.db;
    if (!database) return res.status(500).json({ message: "Base de datos no conectada" });

    const nombre = req.body.nombre || req.body.nombreCompleto || "";
    const tipo = req.body.tipo || req.body.especie || req.body.tipoCliente || "";

    const nuevoRegistro = { 
        nombre, 
        tipo,
        especie: tipo,
        nombreCompleto: nombre,
        tipoCliente: tipo,
        descripcion: req.body.descripcion || "", 
        foto: req.body.foto || "" 
    }

    try {
        const resultado = await database.collection("clientes").insertOne(nuevoRegistro);
        await database.collection("mascotas").insertOne({ ...nuevoRegistro, _id: resultado.insertedId });
        
        const guardado = { _id: resultado.insertedId.toString(), ...nuevoRegistro };
        return res.status(201).json({ data: guardado, ...guardado });
    } catch (error) {
        return res.status(400).json({ message: "Error al guardar", error: error.message });
    }
}

export const actualizarCliente = async (req, res) => {
    const { id } = req.params
    const database = req.db;
    if (!database) return res.status(500).json({ message: "Base de datos no conectada" });

    const nombre = req.body.nombre || req.body.nombreCompleto || "";
    const tipo = req.body.tipo || req.body.especie || req.body.tipoCliente || "";
    
    const datosActualizados = { 
        nombre, 
        tipo,
        especie: tipo,
        nombreCompleto: nombre,
        tipoCliente: tipo,
        descripcion: req.body.descripcion || "",
        foto: req.body.foto || ""
    }

    try {
        await database.collection("clientes").updateOne({ _id: new ObjectId(id) }, { $set: datosActualizados });
        await database.collection("mascotas").updateOne({ _id: new ObjectId(id) }, { $set: datosActualizados });
        
        const modificado = { _id: id, ...datosActualizados };
        return res.status(200).json({ message: "¡Modificado con éxito!", data: modificado, ...modificado });
    } catch (error) {
        return res.status(500).json({ message: "Error al actualizar", error: error.message });
    }
}

export const borrarCliente = async (req, res) => {
    const { id } = req.params
    const database = req.db;
    if (!database) return res.status(500).json({ message: "Base de datos no conectada" });

    try {
        await database.collection("clientes").deleteOne({ _id: new ObjectId(id) });
        await database.collection("mascotas").deleteOne({ _id: new ObjectId(id) });
        return res.status(200).json({ message: "Eliminado correctamente" });
    } catch (error) {
        return res.status(500).json({ message: "Error al borrar", error: error.message });
    }
}