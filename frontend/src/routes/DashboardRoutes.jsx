import { Home } from 'lucide-react'
import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

const DashboardRoutes = () => {
    return (
        <>
        <Navbar />
        <Outlet/>
        </>
    )
}

export default DashboardRoutes
