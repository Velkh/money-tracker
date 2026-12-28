import api from '../../../lib/axios'

export const getCategories = () => api.get('/categories/').then(({ data }) => data.data || [])
export const createCategory = (payload) => api.post('/categories/', payload).then(({ data }) => data)
export const updateCategory = (id, payload) => api.put(`/categories/${id}`, payload).then(({ data }) => data)
export const archiveCategory = (id) => api.delete(`/categories/${id}`).then(({ data }) => data)
