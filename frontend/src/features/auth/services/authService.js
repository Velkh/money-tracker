import api from '../../../lib/axios'

export const login = (payload) => api.post('/auth/login', payload).then(({ data }) => data)
export const register = (payload) => api.post('/auth/register', payload).then(({ data }) => data)
export const getProfile = () => api.get('/protected/profile').then(({ data }) => data)
