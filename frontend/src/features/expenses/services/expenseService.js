import api from '../../../lib/axios'

export const getExpenses = () => api.get('/expenses/').then(({ data }) => data)
export const getExpense = (id) => api.get(`/expenses/${id}`).then(({ data }) => data)
export const createExpense = (payload) => api.post('/expenses/', payload).then(({ data }) => data)
export const updateExpense = (id, payload) => api.put(`/expenses/${id}`, payload).then(({ data }) => data)
export const deleteExpense = (id) => api.delete(`/expenses/${id}`).then(({ data }) => data)
