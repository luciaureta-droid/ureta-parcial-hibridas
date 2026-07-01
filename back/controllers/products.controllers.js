import { createPage } from "../page/utils.js"
import * as productsService from "../services/products.services.js"
import * as productsView from "../views/products.views.js"

// 1. Obtener todos los productos para la vista tradicional HTML
export function getProductos(req, res) {
    productsService.getProductos()
        .then(cafes => res.send(productsView.createProductList(cafes)))
        .catch(err => res.send("No se pudo leer el archivo"))
}

// Extra: Tu página de contacto por si la tenés enlazada en el menú viejo
export function contactoPage(req, res) {
    const html = productsView.createContactoPage();
    res.send(html);
}

// 2. Obtener un producto individual por ID para la vista HTML
export function getProductosById(req, res) {
    const id = req.params.id
    productsService.getProductosById(id)
        .then(cafe => res.send(productsView.createProductPage(cafe)))
        .catch(err => res.send(productsView.create404Page()))
}

// 3. Renderizar el formulario de creación de productos
export function productForm(req, res) {
    res.send(productsView.createProductForm())
}

// 4. Acción de guardar el producto desde el formulario HTML tradicional
export function productSave(req, res) {
    const producto = req.body
    console.log(producto)
    productsService.productSave(producto)
        .then((productoGuardado) => res.send(productsView.createProductPage(productoGuardado)))
        .catch((err) => res.send("No se pudo guardar el archivo"))
}

// 5. Renderizar el formulario de edición de un producto existente
export function editProductForm(req, res) {
    const id = req.params.id
    productsService.getProductosById(id)
        .then(producto => res.send(productsView.editProductForm(producto)))
        .catch((err) => res.send("No se pudo editar el archivo"))
}

// 6. Acción de procesar la edición (Siguiendo la estructura exacta del profe)
export function productEdit(req, res) {
    const id = req.params.id
    const producto = {
        nombre: req.body.nombre,
        precio: req.body.precio
    }
    productsService.editProductosById(id, producto)
        .then( productoEditado => res.send(productsView.createProductPage(productoEditado)) )
        .catch( err => res.send("No se pudo editar") )
}

// 7. Renderizar la confirmación de eliminación de un producto
export function deleteProductform(req, res){
    const id = req.params.id
    productsService.getProductosById(id)
        .then(producto => res.send(productsView.deleteProduct(producto))) // Mapeado con el deLeleProduct del profe
        .catch((err) => res.send("No se pudo editar el archivo"))
}

// 8. Acción de eliminar físicamente el producto desde la vista tradicional
export function deleteProduct(req, res){
    const id = req.params.id
    productsService.deleteProduct( id )
        .then(producto => res.send(productsView.createProductPage(producto)))
        .catch( err => res.send("No se pudo borrar") )
}