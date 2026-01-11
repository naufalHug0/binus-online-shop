import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import productServices from '../services/productServices.js'
import { Edit, Loader2, Plus, Trash2 } from 'lucide-react'
import { toast } from 'react-hot-toast'
import notFoundImage from '../assets/not-found.png'
import { formatWithDots } from '../utils/number.js'
import DeleteConfirmDialog from '../components/DeleteConfirmDialog.jsx'
import ProductModal from '../components/ProductModal.jsx'

const ProductList = () => {
    const [products, setProducts] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [productToDelete, setProductToDelete] = useState(null)
    const [editingProduct, setEditingProduct] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        name: '', description: '', price: '', stock: ''
    })
    const [imageFile, setImageFile] = useState(null)
    const [imagePreview, setImagePreview] = useState(null)

    const fetchProducts = () => {
        setIsLoading(true)
        productServices.products()
            .then(res => {
                setProducts(res.data)
            })
            .catch(err => {
                console.error(err)
                toast.error('Failed to fetch products')
            })
            .finally(() => {
                setIsLoading(false)
            })
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    const handleSubmit = async () => {
        if (!formData.name || !formData.description || !formData.price || !formData.stock) {
            toast.error('Please fill in all fields')
            return
        }

        if (!editingProduct && !imageFile) {
            toast.error('Please select an image')
            return
        }

        setIsSubmitting(true)

        const submitPromise = async () => {
            const submitData = new FormData()
            submitData.append('name', formData.name)
            submitData.append('description', formData.description)
            submitData.append('price', formData.price)
            submitData.append('stock', formData.stock)
            
            if (imageFile) {
                submitData.append('image', imageFile)
            }

            if (editingProduct) {
                await productServices.updateProduct(editingProduct._id, submitData)
            } else {
                await productServices.createProduct(submitData)
            }
            
            fetchProducts()
            setShowModal(false)
            setEditingProduct(null)
            setFormData({ name: '', description: '', price: '', stock: '' })
            setImageFile(null)
            setImagePreview(null)
        }

        toast.promise(
            submitPromise(),
            {
                loading: editingProduct ? 'Updating product...' : 'Creating product...',
                success: editingProduct ? 'Product updated successfully!' : 'Product created successfully!',
                error: (err) => {
                    console.error(err)
                    return editingProduct ? 'Failed to update product' : 'Failed to create product'
                }
            }
        ).finally(() => {
            setIsSubmitting(false)
        })
    }

    const confirmDelete = (product) => {
        setProductToDelete(product)
        setShowDeleteDialog(true)
    }

    const handleDelete = async () => {
        if (!productToDelete) return

        setShowDeleteDialog(false)
        const config = {}
        
        const deletePromise = async () => {
            await productServices.deleteProduct(productToDelete._id, config)
            fetchProducts()
            setProductToDelete(null)
        }

        toast.promise(
            deletePromise(),
            {
                loading: 'Deleting product...',
                success: 'Product deleted successfully!',
                error: (err) => {
                    console.error(err)
                    return 'Failed to delete product'
                }
            }
        )
    }

    const openEditModal = (product) => {
        setEditingProduct(product)
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock
        })
        setImagePreview(`${import.meta.env.VITE_BASE_API_URL}/${product.image}`)
        setImageFile(null) 
        setShowModal(true)
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error('Image size should be less than 5MB')
                return
            }

            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
            if (!validTypes.includes(file.type)) {
                toast.error('Please select a valid image file (JPEG, PNG, GIF, or WebP)')
                return
            }

            setImageFile(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setImagePreview(reader.result)
            }
            reader.readAsDataURL(file)
            toast.success('Image selected successfully')
        }
    }

    return (
        <div className="min-h-screen bg-[var(--primary-color)] pt-18">
            <div className="max-w-7xl min-h-screen bg-[var(--color-creamson)] rounded-t-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex justify-between w-full mb-8">
                    <h1 className="text-4xl font-bold text-[var(--black-200)]">Semua Produk</h1>

                    <button
                        onClick={() => {
                            setEditingProduct(null)
                            setFormData({ name: '', description: '', price: '', stock: '' })
                            setImageFile(null)
                            setImagePreview(null)
                            setShowModal(true)
                        }}
                        className="flex items-center text-white bg-[var(--black-200)] p-3 rounded-full font-semibold hover:bg-indigo-50 transition shadow-lg"
                    >
                        <Plus size={25} />
                    </button>
                </div>

                {/* Loading State */}
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="w-12 h-12 animate-spin text-[var(--primary-color)]" />
                        <p className="mt-4 text-gray-600">Loading products...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.length === 0 && (
                            <div className="col-span-full text-center py-20">
                                <p className="text-[var(--accent-color)] text-lg">Belum ada produk</p>
                                <p className="text-gray-500 mt-2">Klik tombol + untuk menambah produk baru</p>
                            </div>
                        )}
                        {products.map(product => (
                            <div key={product._id} className="relative group">
                                <Link
                                    to={`/products/${product._id}`}
                                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden block"
                                >
                                    <img
                                        src={`${import.meta.env.VITE_BASE_API_URL}/${product.image}`}
                                        alt={product.name}
                                        className="w-full h-48 object-cover"
                                        onError={(e) => {
                                            e.target.src = notFoundImage
                                        }}
                                    />
                                    <div className="p-4">
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
                                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                                        <div className="flex justify-between items-center">
                                            <span className="text-xl font-bold text-[var(--primary-color)]">Rp{formatWithDots(product.price)}</span>
                                            <span className="text-xs text-gray-500">Stock: {product.stock}</span>
                                        </div>
                                    </div>
                                </Link>
                                
                                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault()
                                            openEditModal(product)
                                        }}
                                        className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition shadow-lg"
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault()
                                            confirmDelete(product)
                                        }}
                                        className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition shadow-lg"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {showModal && <ProductModal
                formData={formData}
                setFormData={setFormData}
                handleSubmit={handleSubmit}
                setShowModal={setShowModal}
                editingProduct={editingProduct}
                imagePreview={imagePreview}
                handleImageChange={handleImageChange}
                isSubmitting={isSubmitting}
            />}

            {showDeleteDialog && (
                <DeleteConfirmDialog
                    product={productToDelete}
                    onConfirm={handleDelete}
                    onCancel={() => {
                        setShowDeleteDialog(false)
                        setProductToDelete(null)
                    }}
                />
            )}
        </div>
    )
}

export default ProductList