import React, { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { useMascotasService } from "../services/mascota.service" 

const Detalle = () => {
    const [mascota, setMascota] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const { idMascota } = useParams()
    const { getMascotasById } = useMascotasService()

    useEffect(() => {
        getMascotasById(idMascota)
            .then(res => {
                const datosMascota = res.data || res
                setMascota(datosMascota)
            })
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [idMascota, getMascotasById])

    if (loading) return <div className="h1 text-center mt-5 text-secondary">Cargando datos del cliente...</div>
    if (error || !mascota) return <div className="h1 text-center mt-5 alert alert-danger">No se encontró el registro</div>

    return (
        <div className="container mt-4">
            <div className="card shadow-sm p-4 mb-5 bg-body rounded mx-auto" style={{ maxWidth: "600px" }}>
                <div className="row g-0 align-items-center">
                    
                    {/* Columna del Avatar Limpio sin imágenes rotas */}
                    <div className="col-md-4 text-center p-2">
                        <div className="p-4 bg-light border text-muted rounded-circle mx-auto d-flex flex-column align-items-center justify-content-center" style={{ width: "130px", height: "130px" }}>
                            <span className="fs-1">👤</span>
                            <small className="text-muted fw-bold" style={{ fontSize: "11px" }}>CLIENTE</small>
                        </div>
                    </div>

                    {/* Columna de los Datos del Cliente */}
                    <div className="col-md-8">
                        <div className="card-body">
                            <h3 className="card-title text-primary fw-bold mb-2">
                                {mascota?.nombre || "Registro Sin Nombre"}
                            </h3>
                            <small className="text-muted d-block mb-3 font-monospace">ID: {mascota?._id || idMascota}</small>
                            <hr />
                            
                            {/* Unificamos todo el bloque confuso en una sola etiqueta limpia de Tipo de Cliente */}
                            <p className="card-text fs-5 my-3">
                                <strong>Tipo de Cliente:</strong> 
                                <span className="badge bg-info text-dark ms-2 px-3 py-1 text-capitalize">
                                    {mascota?.tipo || "Regular"}
                                </span>
                            </p>
                            
                            <div className="mt-4 text-end">
                                <Link className="btn btn-outline-primary fw-bold px-4" to="/">
                                    Volver al listado
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Detalle