import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLogin } from '../../context/Session.context'
import { useForm } from "react-hook-form"

const Login = () => {
  const navigate = useNavigate()
  const login = useLogin()
  const [errorServidor, setErrorServidor] = useState(null) // Para mostrar si las credenciales fallan

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({ mode: "onChange" })

  const email = watch("email", "")
  const pass = watch("pass", "")

  const onSubmit = (formData) => {
    setErrorServidor(null)

    // Hacemos el fetch directo al backend que ya está conectado exitosamente a Atlas
    fetch("http://localhost:3333/api/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        email: formData.email.trim(), 
        password: formData.pass 
      })
    })
    .then(async (res) => {
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.message || "Credenciales incorrectas")
      }
      return data
    })
    .then(data => {
      // Guardamos la sesión en el navegador con la estructura que necesita tu proyecto
      localStorage.setItem("token", data.token)
      
      // Guardamos el objeto completo para que el Navbar conozca el rol y el mail
      localStorage.setItem("session", JSON.stringify({
        email: data.user?.email || formData.email,
        rol: data.user?.rol !== undefined ? data.user.rol : 0
      }))
      
      alert("¡Ingreso exitoso!")
      navigate("/")
      window.location.reload() // Forzamos recarga para que el Navbar se entere del rol nuevo
    })
    .catch(err => {
      console.error("No se pudo loguear", err)
      setErrorServidor(err.message || "Error al conectar con el servidor")
    })
  }

  return (
    <div className='container d-flex justify-content-center align-items-center vh-100' >
      <div className='card p-4 shadow' style={{ width: '350px' }} >
        <h2 className='text-center mb-4' > Iniciar Session </h2>
        
        {/* Alerta visual en caso de error de credenciales */}
        {errorServidor && (
          <div className="alert alert-danger text-center py-2 small" role="alert">
            {errorServidor}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} >
          
          {/* Campo Email */}
          <div className='mb-3'>
            <label className='form-label' >Email: </label>
            <input 
              type="email" 
              placeholder='Ingrese su mail' 
              className={`form-control ${email.length > 0 ? errors.email ? "is-invalid" : "is-valid" : ""}`} 
              {...register("email", {
                required: "El campo email es obligatorio",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "No es un mail valido"
                }
              })}
            />
            {errors?.email && (
              <div className='invalid-feedback d-block'>
                {errors?.email?.message}
              </div>
            )}
          </div>
          
          {/* Campo Contraseña */}
          <div className='mb-3'>
            <label className='form-label' >Contraseña: </label>
            <input 
              type="password" 
              placeholder='Ingrese su password' 
              className={`form-control ${pass.length > 0 ? errors.pass ? "is-invalid" : "is-valid" : ""}`} 
              {...register("pass", {
                required: "El campo pass es obligatorio",
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&._-]).{8,}$/,
                  message: "No es un pass valido"
                }
              })} 
            />
            {errors?.pass && (
              <div className='invalid-feedback d-block'>
                {errors?.pass?.message}
              </div>
            )}
          </div>
          
          <button type='submit' className='btn btn-primary w-100 mt-2' >Ingresar</button>
        </form>
      </div>
    </div>
  )
}

export default Login