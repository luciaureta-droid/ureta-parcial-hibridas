import React, { useEffect, useState } from 'react'
// ✅ CORREGIDO: Ruta exacta para subir dos niveles desde src/pages/auth/ hasta src/services/
import { useUsuariosService } from '../../services/usuarios.service'

const Usuarios = () => {
  const [users, setUsers] = useState([])
  const [rolesSeleccionados, setRolesSeleccionados] = useState({})
  const { usuarios, asignarRol } = useUsuariosService()

  const cargarUsuarios = () => {
    usuarios()
      .then((data) => {
        setUsers(data)
        const rolesIniciales = {}
        data.forEach(u => {
          rolesIniciales[u._id] = u.rol !== undefined ? String(u.rol) : "0"
        })
        setRolesSeleccionados(rolesIniciales)
      })
      .catch(err => console.error("Error al cargar usuarios:", err))
  }

  useEffect(() => {
    cargarUsuarios()
  }, [])

  const handleSelectChange = (idUsuario, valor) => {
    setRolesSeleccionados(prev => ({ ...prev, [idUsuario]: valor }))
  }

  const handleAsignar = (idUsuario) => {
    const valorSeleccionado = rolesSeleccionados[idUsuario] || "0"
    
    asignarRol(idUsuario, Number(valorSeleccionado))
      .then(() => {
        alert("¡Rol guardado con éxito!")
        cargarUsuarios()
      })
      .catch(err => alert("No se pudo guardar el rol."))
  }

  return (
    <div className="container mt-4">
      <table className='table table-striped table-hover align-middle' >
        <thead>
          <tr>
            <th>email</th>
            <th>Rol</th>
            <th>Accion</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} >
              <td>{user?.email}</td>
              <td>
                <span className={`badge ${user?.rol === 2 ? 'bg-danger' : user?.rol === 1 ? 'bg-warning text-dark' : 'bg-secondary'}`}>
                  {user?.rol === 2 ? 'SUPERADMIN' : user?.rol === 1 ? 'ADMIN' : 'USER'} ({user?.rol ?? 0})
                </span>
              </td>
              <td>
                <div className='d-flex gap-2' style={{ maxWidth: '300px' }} >
                  <select 
                    className='form-select' 
                    value={rolesSeleccionados[user._id] || "0"} 
                    onChange={(e) => handleSelectChange(user._id, e.target.value)} 
                  >
                    <option value="0">USER</option>
                    <option value="1">ADMIN</option>
                    <option value="2">SUPERADMIN</option>
                  </select>
                  <button onClick={() => handleAsignar(user._id)} className='btn btn-primary' style={{ backgroundColor: '#dc3545', borderColor: '#dc3545' }} >Asignar</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Usuarios