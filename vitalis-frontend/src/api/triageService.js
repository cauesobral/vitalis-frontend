import apiClient from './axiosClient';

const RESOURCE = '/triages';

export const triageService = {
  createFromAppointment: (appointmentId, triageDto) =>
    apiClient.post(`${RESOURCE}/appointment/${appointmentId}`, triageDto).then((r) => r.data),
  createEmergency: () => apiClient.post(`${RESOURCE}/emergency`).then((r) => r.data),
  findAll: () => apiClient.get(RESOURCE).then((r) => r.data),
  findById: (id) => apiClient.get(`${RESOURCE}/${id}`).then((r) => r.data),
  getQueue: () => apiClient.get(`${RESOURCE}/queue`).then((r) => r.data),
  start: (id) => apiClient.patch(`${RESOURCE}/${id}/start`).then((r) => r.data),
  finish: (id, triageDto) => apiClient.patch(`${RESOURCE}/${id}/finish`, triageDto).then((r) => r.data),
  remove: (id) => apiClient.delete(`${RESOURCE}/${id}`).then((r) => r.data),
};
