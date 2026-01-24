import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import authServices from '../services/authServices.js'

export default function Register() {
    const navigate = useNavigate()
    const [form, setForm] = useState({ name: '', email: '', password: '' })

    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            await authServices.register(form)
            toast.success('Registration success')
            navigate('/login')
        } catch {
            toast.error('Registration failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center bg-[var(--color-creamson)]">
        <div className="w-full max-w-md mx-auto bg-white p-10 rounded-xl shadow-lg">
            <h1 className="text-4xl font-bold text-[var(--primary-color)] mb-6 text-center">
            Create Account
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
            <input
                placeholder="Name"
                className="w-full p-3 border rounded-lg"
                onChange={e => setForm({ ...form, name: e.target.value })}
            />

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
            className="w-full bg-[var(--black-200)] text-white py-3 rounded-lg font-semibold hover:bg-indigo-50 transition">
                {loading ? 'Registering...' : 'Register'}
            </button>
            </form>

            <p className="text-center mt-6 text-sm">
            Already have an account?{' '}
            <Link to="/auth/login" className="text-[var(--primary-color)] font-semibold">
                Login
            </Link>
            </p>
        </div>
        </div>
    )
}