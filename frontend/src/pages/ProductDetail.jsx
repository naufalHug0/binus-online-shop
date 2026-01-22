import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Edit, Loader2, ShoppingCart, Trash2 } from 'lucide-react'
import productServices from '../services/productServices'
import { formatWithDots } from '../utils/number.js'
import toast from 'react-hot-toast'
import ProductModal from '../components/ProductModal.jsx'
import DeleteConfirmDialog from '../components/DeleteConfirmDialog.jsx'
import { useNavigate } from "react-router-dom"

const ProductDetail = () => {
    const { productId } = useParams()
    const [product, setProduct] = useState(null)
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
    const navigate = useNavigate()

    const fetchProduct = async (productId) => {
        setIsLoading(true)
        productServices.productById(productId)
        .then(res => setProduct(res.data))
        .catch(err => {
            if (err.response && err.response.status === 404) {
                navigate('/not-found', { replace: true })
            } else {
                toast.error('Failed to fetch product details')
            }
        })
        .finally(() => {
            setIsLoading(false)
        })
    }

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
            
            fetchProduct(productId)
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
            fetchProduct(fetchProduct)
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

        navigate('/products')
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

    useEffect(() => {
        fetchProduct(productId)
    }, [productId])

    return (
        <div className="min-h-screen bg-[var(--primary-color)] pt-18">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-transparent">
                        <Loader2 className="w-12 h-12 animate-spin text-white" />
                        <p className="mt-4 text-gray-200">Loading product...</p>
                    </div>
                ) : (
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-gray-200">
                    <img
                        src={`${import.meta.env.VITE_BASE_API_URL}/${product.image}`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                    </div>
                    <div className="p-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>
                    <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                    <div className="mb-6">
                        <span className="text-4xl font-bold text-[var(--primary-color)]">Rp{formatWithDots(product.price)}</span>
                    </div>
                    <div className="mb-8">
                        <span className="text-sm text-gray-500">Available Stock: </span>
                        <span className="text-sm font-semibold text-gray-700">{product.stock}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <button 
                        onClick={(e) => {
                            e.preventDefault()
                            openEditModal(product)
                        }}
                        className="w-full bg-blue-500 text-white py-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg flex items-center justify-center space-x-2">
                            <Edit size={20} />
                            <span>Edit</span>
                        </button>
                        <button 
                        onClick={(e) => {
                            e.preventDefault()
                            confirmDelete(product)
                        }}
                        className="w-full bg-red-500 text-white py-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg flex items-center justify-center space-x-2">
                            <Trash2 size={20} />
                            <span>Delete</span>
                        </button>
                    </div>
                    </div>
                </div>
                </div>
                ) }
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

export default ProductDetail