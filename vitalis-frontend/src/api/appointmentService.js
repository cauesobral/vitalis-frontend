import apiClient from './axiosClient';

const RESOURCE = '/appointments';

// IMPORTANTE: o AppointmentController atual não expõe GET /api/appointments
// nem GET /api/appointments/{id} — só existem POST (schedule) e os PATCH de
// transição de estado (arrive, triage, consult, discharge, cancel), cada um
// devolvendo o AppointmentResponseDTO atualizado.
//
// Por isso a tela de Agendamentos mantém uma lista client-side (ver
// AppointmentsContext) alimentada pelas respostas dessas chamadas, em vez de
// fazer um findAll real. Se o backend ganhar um endpoint de listagem, basta
// adicionar um findAll() aqui e trocar a fonte de dados na tela.
export const appointmentService = {
  schedule: (appointmentDto) => apiClient.post(RESOURCE, appointmentDto).then((r) => r.data),
  arrive: (id) => apiClient.patch(`${RESOURCE}/${id}/arrive`).then((r) => r.data),
  advanceToTriaged: (id) => apiClient.patch(`${RESOURCE}/${id}/triage`).then((r) => r.data),
  advanceToInConsultation: (id) => apiClient.patch(`${RESOURCE}/${id}/consult`).then((r) => r.data),
  discharge: (id) => apiClient.patch(`${RESOURCE}/${id}/discharge`).then((r) => r.data),
  cancel: (id) => apiClient.patch(`${RESOURCE}/${id}/cancel`).then((r) => r.data),
};
