import { Activity } from "react" // O de donde les haya dicho que lo importen (si es un paquete o un archivo propio)
import { Link } from "react-router-dom"
import { useEmail, useRol } from "../context/Session.context" // 👈 Tu ruta en singular

const NavBar = () => {
    const email = useEmail()
    const rol = useRol()

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Navbar</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav">
                        {/* El Home va siempre igual */}
                        <Link className="nav-link" to="/">Home</Link>
                        
                        {/* 🔓 Si NO hay email, se ve Login y Registro */}
                        <Activity mode={!email ? "visible" : "hidden"} >
                            <Link className="nav-link" to="/login">Login</Link>
                            <Link className="nav-link" to="/register">Registro</Link>
                        </Activity>
                        
                        {/* 🔒 Si SÍ hay email, se ve Usuarios (según rol) y Salir */}
                        <Activity mode={email ? "visible" : "hidden"} >
                            { rol >= 2 && <Link className="nav-link" to="/usuarios">usuarios</Link> }
                            <Link className="nav-link" to="/logout">Salir</Link>
                        </Activity>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default NavBar

