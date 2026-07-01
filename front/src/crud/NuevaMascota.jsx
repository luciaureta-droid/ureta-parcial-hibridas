import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMascotasService } from "../services/mascota.service";

export default function NuevaMascota() {
    const navigate = useNavigate();
    const { createMascotas } = useMascotasService();

    // Guardamos los campos del formulario según tu pantalla exacta
    const [formData, setFormData] = useState({
        nombre: "",
        tipo: "",
        foto: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validación básica en Frontend (Requisito de la consigna)
        if (!formData.nombre.trim() || !formData.tipo.trim()) {
            alert("Por favor, completa todos los campos obligatorios.");
            return;
        }

        setLoading(false);

        // Llamamos al servicio cumpliendo con la separación de lógica
        createMascotas(formData)
            .then(() => {
                alert("¡Registro guardado con éxito!");
                navigate("/"); // Te redirige automáticamente al Home para ver el CRUD
            })
            .catch((err) => {
                console.error("Error al guardar:", err);
                alert("No se pudo guardar el registro. Revisa la consola para más detalles.");
            })
            .finally(() => setLoading(false));
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <div className="card shadow-sm p-4">
                <form onSubmit={handleSubmit}>
                    
                    <div className="mb-4 text-center">
                        <label className="form-label fw-bold text-muted">Nombre Completo</label>
                        <input
                            type="text"
                            name="nombre"
                            className="form-control form-control-lg bg-light text-center"
                            placeholder="Ej. Santiago Ureta"
                            value={formData.nombre}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-4 text-center">
                        <label className="form-label fw-bold text-muted">Tipo de Cliente</label>
                        <input
                            type="text"
                            name="tipo"
                            className="form-control form-control-lg bg-white text-center"
                            placeholder="Ej. nuevo o recurrente"
                            value={formData.tipo}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Campo opcional para url de foto */}
                    <div className="mb-4 text-center">
                        <label className="form-label fw-bold text-muted">URL de la Foto (Opcional)</label>
                        <input
                            type="text"
                            name="foto"
                            className="form-control form-control-sm bg-light text-center"
                            placeholder="http://..."
                            value={formData.foto}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="d-flex justify-content-center gap-2 mt-4">
                        <button 
                            type="submit" 
                            className="btn btn-primary px-4 fw-bold"
                            disabled={loading}
                        >
                            {loading ? "Guardando..." : "Guardar"}
                        </button>
                        <button 
                            type="button" 
                            className="btn btn-secondary px-4 text-white"
                            onClick={() => navigate("/")}
                        >
                            Cancelar
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}