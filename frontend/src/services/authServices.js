import api from '../api/axios.js'

const authServices = {
    login: (formData) => api.post(`auth/login`, formData),
    register: (formData) => api.post(`auth/register`, formData)
}

export default authServices