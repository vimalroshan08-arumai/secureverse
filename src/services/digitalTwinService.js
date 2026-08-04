import api from './api'

export const getTwinStatus = () => api.get('/digital-twin/status')