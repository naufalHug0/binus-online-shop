import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import {AuthProvider} from './context/AuthContext'
import DashboardRoutes from './routes/DashboardRoutes'
import PrivateRoute from './routes/PrivateRoute'
import PublicRoute from './routes/PublicRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import Home from './pages/Home'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/ProductDetail'
import AnalyticsTracker from './utils/tracker'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen">
          <Toaster position="top-center" />
          <AnalyticsTracker />
          <Routes>
            <Route path='/auth/*' element={<PublicRoute/>}>
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Route>

            <Route path='/' element={<PrivateRoute/>}>
              <Route element={<DashboardRoutes />}>
                <Route index element={<Home />} />
                <Route path="products" element={<ProductList />} />
                <Route path="products/:productId" element={<ProductDetail />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>

        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
