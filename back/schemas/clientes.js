import * as yup from "yup"

export const clientesSchema = yup.object({
    // Mantenemos la validación del _id tal cual la pide el profe
    _id: yup.string().optional().matches(/^[0-9a-fA-F]{100}$/, "No se pudo encontrar el _id"),
    
    // Cambiamos los campos de superhéroes por los datos de tu Veterinaria:
    nombreDueño: yup.string().required("El campo nombre del dueño es requerido"),
    nombreMascota: yup.string().required("El campo nombre de la mascota es requerido"),
    especie: yup.string().required("El campo especie (perro, gato, etc.) es requerido"),
    raza: yup.string().required("El campo raza es requerido"),
    
    // Un array opcional o requerido por si guardás un historial de visitas o vacunas (similar al array del profe)
    historialVisitas: yup.array().optional()
})