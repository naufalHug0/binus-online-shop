import { createContext, useContext, useEffect, useState } from 'react'
import {jwtDecode} from 'jwt-decode'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('token'))

    useEffect(() => {
        if (!token) return

        try {
            const decoded = jwtDecode(token)

            if (decoded.exp * 1000 < Date.now()) {
                logout()
            } else {
                setUser(decoded)
            }
        } catch {
            logout()
        }
    }, [token])

    const login = (token) => {
        localStorage.setItem('token', token)
        setToken(token)
    }

    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
        setToken(null)
        navigate('/login')
    }

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
        {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)