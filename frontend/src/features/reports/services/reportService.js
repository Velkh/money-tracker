import api from '../../../lib/axios'

export const getExpenseReport = ({ startDate, endDate }) => api.get('/reports/expenses', { params: { start_date: startDate, end_date: endDate } }).then(({ data }) => data.data)
