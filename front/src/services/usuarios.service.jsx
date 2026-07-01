import { useApi } from "./api.service";

export function useUsuariosService() {
    const { call } = useApi()

    const usuarios = () => {
        return call("/usuarios")
    }

    const asignarRol = (id, nuevoRol) => {
        // Forzamos el envío limpio como un objeto JSON estructurado
        return call(`/usuarios/${id}/rol`, "PATCH", { rol: Number(nuevoRol) })
    }

    return { usuarios, asignarRol }
}