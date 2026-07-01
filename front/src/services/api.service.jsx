import { useNavigate } from "react-router-dom";

export function useApi() {
    const navigate = useNavigate()

    const call = (uri, method = "GET", body = null) => {
        // Buscamos el token pruebe de fallos (revisa todas las variantes comunes)
        const tokenReal = localStorage.getItem("token") || localStorage.getItem("tokenReal");

        const options = {
            method: method,
            headers: {
                "Content-Type": "application/json",
                "auth-token": tokenReal || "", 
                "Authorization": tokenReal ? `Bearer ${tokenReal}` : ""
            }
        }

        if (body) {
            options.body = JSON.stringify(body)
        }

        const rutaLimpia = uri.startsWith("/") ? uri : `/${uri}`
        const urlCompleta = `http://localhost:3333/api${rutaLimpia}`

        return fetch(urlCompleta, options)
        .then(async res => {
            if (res.ok) return res.json()
            
            // Si da error, leemos el mensaje que escupe tu backend para saber el motivo real
            const textoError = await res.text().catch(() => "Sin detalle");
            console.error(`❌ Error en API -> Status: ${res.status} | URL: ${urlCompleta} | Detalle:`, textoError);

            if (res.status === 401 || res.status === 403) {
                navigate("/login")
                throw new Error("No autorizado - Redirigiendo al login")
            }
            throw new Error(`Error en la operación: ${res.status}`)
        })
    }

    return { call }
}