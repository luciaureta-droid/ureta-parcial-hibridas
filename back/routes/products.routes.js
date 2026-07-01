import express from "express"
import * as productsController from "../controllers/products.controllers.js"

const route = express.Router()

// 1. Obtener todos los productos (Para el catálogo de React)
route.get("/productos", productsController.getProductos)

// 2. Obtener un producto por ID (Para ver el detalle en React)
route.get("/productos/:id", productsController.getProductosById)

// 3. Crear un nuevo producto (El formulario visual va a estar en React, este recibe el JSON)
route.post("/productos", productsController.productSave)

// 4. Actualizar un producto (Reemplazo total o parcial según uses PUT o PATCH)
route.put("/productos/:id", productsController.productEdit)

// 5. Eliminar un producto
route.delete("/productos/:id", productsController.deleteProduct)


// --- Ruta de Contacto/Comentarios adaptada a API REST ---
// En lugar de enviar HTML directo, recibe el JSON de React, procesa y responde un JSON de éxito
route.post("/comentario", (req, res) => {
    const { email, comentario } = req.body;

    console.log("--- NUEVO MENSAJE DE CONTACTO ---");
    console.log("Email:", email);
    console.log("Mensaje:", comentario);
    console.log("---------------------------------");

    // Así se responde en una API REST para que React sepa que todo salió bien:
    return res.status(201).json({ 
        status: "success",
        message: "Tu comentario fue recibido con éxito en la API de la Veterinaria." 
    });
});

export default route