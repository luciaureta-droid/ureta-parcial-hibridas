import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useToken, useRol } from '../context/Session.context' 

const Home = () => {
  // 🐾 Tu listado de datos original
  const [mascotas] = useState([
    {
      _id: "1",
      nombre: "Santiago Ureta",
      tipo: "Perro (Ovejero)",
      foto: "perro1.jpg" 
    },
    {
      _id: "2",
      nombre: "Luna",
      tipo: "Gato (Siamés)",
      foto: null 
    },
    {
      _id: "3",
      nombre: "Rocco",
      tipo: "Perro (Bulldog)",
      foto: "perro2.jpg"
    }
  ])
  // 🛡️ Sistema de seguridad oficial
  const token = useToken()
  const rol = useRol() // Lee automáticamente el nivel (0, 1, 2) según las credenciales con las que ingresaste

  return (
    <div className='container-fluid mt-3'>
      
      {/*  Botón Nuevo Registro - Condicionado por Token y Rol */}
      {token && rol >= 1 && (
        <Link to="/nueva-mascota" className='btn btn-primary my-2 fw-bold'>
          Nuevo registro
        </Link>
      )}
      
      <table className='table table-striped text-center align-middle mt-3'>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre Mascota</th>
            <th>Tipo (Especie)</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {
            mascotas.map(mascota => (
              <tr key={mascota._id}>
                <td>{
                  mascota?.foto
                    ? <img width="70px" src={`http://localhost:3333/uploads/${mascota.foto}`} alt="" style={{ borderRadius: '4px' }} />
                    : "Sin foto"
                }</td>
                
                <td className="fw-bold">{mascota.nombre}</td>
                <td>{mascota.tipo}</td>
                
                <td>
                  {/* Ver (Disponible siempre que haya un usuario común o admin) */}
                  {token && (
                    <Link className='btn btn-info m-1 text-white btn-sm fw-bold' to={`/detalle/${mascota._id}`}>
                      Ver
                    </Link>
                  )}
                  
                  {/*  (Solo Admin nivel 1 o superior) */}
                  {token && rol >= 1 && (
                    <Link className='btn btn-warning m-1 btn-sm fw-bold text-dark' to={`/modificar-mascota/${mascota._id}`}>
                      Editar
                    </Link>
                  )}
                  
                  {/*  Borrar (Solo Super Admin nivel 2) */}
                  {token && rol >= 2 && (
                    <Link className='btn btn-danger m-1 btn-sm fw-bold' to={`/borrar-mascota/${mascota._id}`}>
                      Borrar
                    </Link>
                  )}
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default Home