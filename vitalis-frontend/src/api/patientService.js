import apiClient from './axiosClient';

const RESOURCE = '/patients';

// Espelha PatientController: só existem create, findById e findAll no backend
// (não há update/delete expostos ainda).
export const patientService = {
  create: (patientDto) => apiClient.post(RESOURCE, patientDto).then((r) => r.data),
  findAll: () => apiClient.get(RESOURCE).then((r) => r.data),
  findById: (id) => apiClient.get(`${RESOURCE}/${id}`).then((r) => r.data),
};
