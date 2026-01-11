import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { User, LogOut, Package } from 'lucide-react'

const Navbar = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <nav className="bg-transparent absolute top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                <div className="flex items-center space-x-8">
                    <Link to="/" className="text-white text-2xl font-bold tracking-tight hover:text-indigo-100 transition uppercase">
                    Bion Online Shop
                    </Link>
                    <div className="hidden md:flex space-x-6">
                    <Link to="/" className="text-[var(--accent-color)] hover:text-indigo-100 transition font-medium">
                        Home
                    </Link>
                    <Link to="/products" className="text-[var(--accent-color)] hover:text-indigo-100 transition font-medium">
                        Products
                    </Link>
                    </div>
                </div>
                
                </div>
            </div>
        </nav>
    )
}

export default Navbar