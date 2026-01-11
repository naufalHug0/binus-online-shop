import React from 'react'
import PropTypes from 'prop-types'
import { useNavigate } from 'react-router-dom'
import { formatWithDots } from '../utils/number'
import notFoundImage from '../assets/not-found.png'

const ProductItem = ({ product }) => {
    const navigate = useNavigate()
    const { name, price, image } = product

    return (
        <div onClick={() => {
            navigate(`/products/${product._id}`)
        }} className="bg-white rounded-[30px] shadow-xl p-6 w-72 flex flex-col items-center transition-transform hover:-translate-y-1 duration-300">
            
        <img
            src={`${import.meta.env.VITE_BASE_API_URL}/${image}`}
            alt={product.name}
            className="h-36 w-auto object-cover mb-4"
            onError={(e) => {
                e.target.src = notFoundImage
            }}
        />

        <h3 className="font-serif text-xl line-clamp-2 font-bold text-gray-600 text-center mb-6">
            {name}
        </h3>
        <div className="w-full flex justify-between items-center px-2">
            
            <div className="flex items-center space-x-1">
                <span className="text-sm text-gray-500">Stock: </span>
                <span className="text-sm font-semibold text-gray-700">{product.stock}</span>
            </div>

            <div className="text-xl font-bold text-[var(--primary-color)]">
            Rp{formatWithDots(price)}
            </div>
        </div>
        </div>
    )
}

export default ProductItem