import api from '../api/axios.js'

const authServices = {
    login: (formData) => api.post(`login`, formData),
    register: (formData) => api.post(`register`, formData)
}

export default authServices