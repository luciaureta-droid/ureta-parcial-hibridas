import React, { useEffect, useState } from 'react'
import { useForm } from "react-hook-form"
import { useNavigate, useParams, Link } from "react-router-dom"
import { useMascotasService } from "../services/mascota.service" 
import { useToken } from "../context/Session.context" 

const ModificarMascota = () => {
    const { idMascota } = useParams()
    const navigate = useNavigate()
    const { register, handleSubmit, setValue } = useForm()
    const { getMascotasById } = useMascotasService() 
    const token = useToken()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getMascotasById(idMascota)
            .then(res => {
                const mascota = res.data || res;
                setValue("nombre", mascota?.nombre || "")
                setValue("tipo", mascota?.tipo || "")
            })
            .catch(err => console.error("Error al cargar cliente:", err))
            .finally(() => setLoading(false))
    }, [idMascota, setValue, getMascotasById])

    const onSubmit = (formData) => {
        const objetoCliente = {
            nombre: formData.nombre,
            tipo: formData.tipo 
        }

        fetch(`http://localhost:3333/api/clientes/${idMascota}`, {
            method: "PUT",
            headers: { 
                "Content-Type": "application/json", 
                "authorization": `Bearer ${token}`
            },
            body: JSON.stringify(objetoCliente)
        })
        .then(res => {
            if (!res.ok) throw new Error("Error del servidor")
            return res.json()
        })
        .then(() => {
            navigate("/") 
        })
        .catch(err => console.error("❌ Error en la petición PUT:", err))
    }

    if (loading) return <div className="h1 text-center mt-5">Cargando datos...</div>

    return (
        <div className="container">
            <div className="card mt-4 p-4 shadow-sm mx-auto" style={{ maxWidth: "550px" }}>
                <p className="h1 mb-4 text-center text-primary fw-bold">Modificar Cliente</p>
                
                {/* REGLA: El handleSubmit va ACÁ únicamente */}
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Nombre Completo</label>
                        <input className="form-control" type="text" {...register("nombre")} />
                    </div>
                    
                    <div className="mb-4">
                        <label className="form-label fw-bold">Tipo de Cliente</label>
                        <input className="form-control" type="text" {...register("tipo")} placeholder="Ej: nuevo o frecuente" />
                    </div>
                    
                    <div className="d-flex gap-2 justify-content-end">
                        {/* El botón ahora es un submit limpio, sin eventos raros adentro */}
                        <button className="btn btn-warning text-white px-4 fw-bold" type="submit">
                            Modificar
                        </button>
                        <Link className="btn btn-secondary px-4" to="/">Cancelar</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ModificarMascota