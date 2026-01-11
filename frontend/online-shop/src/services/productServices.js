import api from '../api/axios.js'

const productServices = {
    products: () => api.get(`products`),
    productById: (id) => api.get(`products/${id}`),
    createProduct: (data) => api.post(`products`, data),
    updateProduct: (id, data) => api.patch(`products/${id}`, data),
    deleteProduct: (id) => api.delete(`products/${id}`)
}

export default productServices