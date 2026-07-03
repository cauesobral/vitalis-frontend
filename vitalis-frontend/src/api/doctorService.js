import apiClient from './axiosClient';

const RESOURCE = '/doctors';

export const doctorService = {
  create: (doctorDto) => apiClient.post(RESOURCE, doctorDto).then((r) => r.data),
  findAll: () => apiClient.get(RESOURCE).then((r) => r.data),
  findById: (id) => apiClient.get(`${RESOURCE}/${id}`).then((r) => r.data),
  findByCrm: (crm) => apiClient.get(`${RESOURCE}/crm/${crm}`).then((r) => r.data),
  update: (id, doctorDto) => apiClient.put(`${RESOURCE}/${id}`, doctorDto).then((r) => r.data),
  remove: (id) => apiClient.delete(`${RESOURCE}/${id}`).then((r) => r.data),
};
