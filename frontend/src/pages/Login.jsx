import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authServices from '../services/authServices'
import { useAuth } from '../context/AuthContext'

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true)
    const [formData, setFormData] = useState({ username: '', email: '', password: '' })
    const [error, setError] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        
        try {
            const endpoint = isLogin ? authServices.login : authServices.register
            const res = await endpoint(formData)

            if (isLogin) {
                login(res.data.token)
                navigate('/')
            } else {
                setIsLogin(true)
                setFormData({ username: '', email: '', password: '' })
            }
        } catch (err) {
            setError(err.response?.data || 'An error occurred')
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            
            {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
                {error}
            </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
                <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">Username</label>
                <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                    required
                />
                </div>
            )}
            
            <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">Email</label>
                <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                required
                />
            </div>
            
            <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">Password</label>
                <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                required
                />
            </div>
            
            <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg"
            >
                {isLogin ? 'Login' : 'Register'}
            </button>
            </form>
            
            <p className="text-center mt-6 text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
                onClick={() => {
                setIsLogin(!isLogin)
                setError('')
                setFormData({ username: '', email: '', password: '' })
                }}
                className="text-indigo-600 font-semibold hover:text-indigo-700"
            >
                {isLogin ? 'Register' : 'Login'}
            </button>
            </p>
        </div>
        </div>
    )
}

export default AuthPage