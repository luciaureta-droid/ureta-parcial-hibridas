import { useApi } from "./api.service";

export function useMascotasService() {
    const { call } = useApi()

    // GET /api/clientes - Trae el listado completo
    const getMascotas = () => call("/clientes")
    
    // GET /api/clientes/:id - Trae un registro específico
    const getMascotasById = (idMascota) => call("/clientes/" + idMascota)
    
    // POST /api/clientes - Crea mandando tanto la estructura de formulario como la del esquema backend
    const createMascotas = (datos) =>
        call("/clientes", "POST", {
            nombre: datos.nombre,
            especie: datos.tipo,        // 👈 Mapea 'tipo' a 'especie' por si el backend pide esquema estricto
            tipo: datos.tipo,           // Mapea también 'tipo' directo
            edad: datos.edad || 1,      // Valor técnico por defecto por si es requerido
            dueno: datos.dueno || "Admin", // Dueño por defecto por si es requerido
            foto: datos.foto || ""
        })
        
    // PUT /api/clientes/:id - Modifica el registro existente
    const updateMascotas = (idMascota, datos) =>
        call("/clientes/" + idMascota, "PUT", {
            nombre: datos.nombre,
            especie: datos.tipo,
            tipo: datos.tipo,
            edad: datos.edad || 1,
            dueno: datos.dueno || "Admin",
            foto: datos.foto || ""
        })
        
    // DELETE /api/clientes/:id - Borra de la DB
    const deleteMascota = (idMascota) => call("/clientes/" + idMascota, "DELETE")
    
    return { getMascotas, getMascotasById, createMascotas, updateMascotas, deleteMascota }
}