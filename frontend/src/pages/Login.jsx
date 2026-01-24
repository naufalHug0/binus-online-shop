import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import authServices from '../services/authServices.js'
import ReactGA from "react-ga4"

export default function Login() {
    const { login } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState({ email: '', password: '' })
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        ReactGA.event({
            category: "User",
            action: "Clicked Login Button"
        })

        try {
            const res = await authServices.login(form)
            login(res.data.token)
            toast.success('Login success')
            navigate('/')   
        } catch {
            toast.error('Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center bg-[var(--color-creamson)]">
        <div className="w-full max-w-md mx-auto bg-white p-10 rounded-xl shadow-lg">
            <h1 className="text-4xl font-bold text-[var(--primary-color)] mb-6 text-center">
            Login
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
            <input
                type="email"
                placeholder="Email"
                className="w-full p-3 border rounded-lg"
                onChange={e => setForm({ ...form, email: e.target.value })}
            />

            <input
                type="password"
                placeholder="Password"
                className="w-full p-3 border rounded-lg"
                onChange={e => setForm({ ...form, password: e.target.value })}
            />

            <button
                disabled={loading}
                className="w-full bg-[var(--black-200)] text-white py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
            >
                {loading ? 'Signing in...' : 'Login'}
            </button>
            </form>

            <p className="text-center mt-6 text-sm">
            No account?{' '}
            <Link to="/auth/register" className="text-[var(--primary-color)] font-semibold">
                Register
            </Link>
            </p>
        </div>
        </div>
    )
}