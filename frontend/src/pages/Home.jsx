import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import productServices from '../services/productServices.js'
import ProductItem from '../components/ProductItem.jsx'

const HomePage = () => {
    const [products, setProducts] = useState([])

    useEffect(() => {
        productServices.products()
        .then(res => setProducts(res.data.slice(0, 3)))
        .catch(err => console.error(err))
    }, [])

    return (
        <div className="bg-[var(--color-creamson)] relative">
            <div className='min-h-screen w-1/2 bg-[var(--primary-color)] absolute top-0'></div>
            <div className="min-h-screen text-[var(--black-200)] flex items-center relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl font-bold mb-4">Selamat Datang di Bion Online Shop</h1>
                    <p className="text-xl text-[var(--accent-color)] mb-8">Temukan produk terbaik dengan harga terbaik</p>
                    <Link to="/products" className="inline-block text-white bg-[var(--black-200)] px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition shadow-lg">
                        Browse Products
                    </Link>
                </div>
            </div>
        
            <div className="bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-5xl font-bold text-[var(--primary-color)] mb-16 text-center">Produk Paling Top</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map(product => (
                    <ProductItem product={product} />
                ))}
                </div>
            </div>
        </div>
    )
}

export default HomePage