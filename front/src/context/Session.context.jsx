import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const Session = createContext()

export function useSession() { return useContext(Session) }
export function useEmail() { const session = useSession(); return session?.email || null; }
export function useLogin(){ const session = useSession(); return session?.onLogin; }
export function useLogout(){ const session = useSession(); return session?.onLogout; }

export function useToken(){
    const session = useSession()
    return session?.token || localStorage.getItem("token")
}

export function useRol(){
    const token = useToken()
    if (!token) return 0 
    try {
        const payload = jwtDecode(token)
        // Lee el rol numérico real (0, 1 o 2) que viene desde tu MongoDB Compass
        return payload?.rol !== undefined ? Number(payload.rol) : 0
    } catch (error) {
        return 0
    }
}

export function SessionProvider({ children }) {
    const [email, setEmail] = useState(() => {
        const saved = localStorage.getItem("session");
        return saved ? JSON.parse(saved) : null;
    })
    const [token, setToken] = useState(() => localStorage.getItem("token"))

    const onLogin = async (emailInput, password) => {
        try {
            const response = await fetch("http://localhost:3333/api/usuarios/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: emailInput, password })
            });

            if (!response.ok) return false;
            const data = await response.json();

            if (data.token) {
                localStorage.setItem("session", JSON.stringify(data.user?.email || emailInput));
                localStorage.setItem("token", data.token);
                setEmail(data.user?.email || emailInput);
                setToken(data.token);
                return true;
            }
            return false;
        } catch (error) {
            console.error("Error en login:", error);
            return false;
        }
    }

    const onLogout = () => {
        localStorage.clear()
        setEmail(null)
        setToken(null)
    }

    return (
        <Session.Provider value={{ email, token, onLogin, onLogout }} >
            {children}
        </Session.Provider>
    )
}