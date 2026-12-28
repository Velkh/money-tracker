import api from '../../../lib/axios'

export const getFundLocations = () => api.get('/fund-locations/').then(({ data }) => data)
export const createFundLocation = (payload) => api.post('/fund-locations/', payload).then(({ data }) => data)
export const updateFundLocation = (id, payload) => api.put(`/fund-locations/${id}`, payload).then(({ data }) => data)
export const archiveFundLocation = (id) => api.delete(`/fund-locations/${id}`).then(({ data }) => data)
