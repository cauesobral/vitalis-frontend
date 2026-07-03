import { useEffect, useState } from 'react';
import { appointmentService } from '../../api/appointmentService';
import { patientService } from '../../api/patientService';
import { doctorService } from '../../api/doctorService';
import { useAppointments } from '../../context/AppointmentsContext';
import StatusBadge from '../../components/StatusBadge';
import PriorityBadge from '../../components/PriorityBadge';
import ErrorAlert from '../../components/ErrorAlert';
import Loader from '../../components/Loader';

// Ações de transição disponíveis por status atual, espelhando o que o
// AppointmentService permite (cada PATCH avança ou cancela o atendimento).
const ACTIONS_BY_STATUS = {
  SCHEDULED: [
    { key: 'arrive', label: 'Registrar chegada' },
    { key: 'cancel', label: 'Cancelar' },
  ],
  ARRIVED: [
    { key: 'advanceToTriaged', label: 'Marcar como triado' },
    { key: 'cancel', label: 'Cancelar' },
  ],
  TRIAGED: [
    { key: 'advanceToInConsultation', label: 'Iniciar consulta' },
    { key: 'cancel', label: 'Cancelar' },
  ],
  IN_CONSULTATION: [{ key: 'discharge', label: 'Dar alta' }],
  DISCHARGED: [],
  CANCELLED: [],
};

export default function AppointmentList() {
  const { appointments, upsert } = useAppointments();
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ patientId: '', doctorId: '', scheduledAt: '' });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [actingId, setActingId] = useState(null);
  const [loadingRefs, setLoadingRefs] = useState(true);

  useEffect(() => {
    Promise.all([patientService.findAll(), doctorService.findAll()])
      .then(([patientsData, doctorsData]) => {
        setPatients(patientsData);
        setDoctors(doctorsData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoadingRefs(false));
  }, []);

  async function handleSchedule(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const created = await appointmentService.schedule({
        patientId: Number(form.patientId),
        doctorId: Number(form.doctorId),
        scheduledAt: form.scheduledAt,
      });
      upsert(created);
      setForm({ patientId: '', doctorId: '', scheduledAt: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function runAction(appointmentId, actionKey) {
    setError(null);
    setActingId(appointmentId);
    try {
      const updated = await appointmentService[actionKey](appointmentId);
      upsert(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setActingId(null);
    }
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Agendamentos</h1>
          <p className="muted">
            O backend não expõe listagem persistida de agendamentos — esta tabela mostra os
            agendamentos criados ou atualizados nesta sessão.
          </p>
        </div>
      </div>

      <ErrorAlert message={error} onDismiss={() => setError(null)} />

      <form className="form inline-form" onSubmit={handleSchedule}>
        <div className="form-grid form-grid-compact">
          <div className="form-field">
            <label htmlFor="patientId">Paciente *</label>
            <select
              id="patientId"
              className="input"
              required
              disabled={loadingRefs}
              value={form.patientId}
              onChange={(e) => setForm((f) => ({ ...f, patientId: e.target.value }))}
            >
              <option value="">Selecione...</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.fullName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="doctorId">Médico *</label>
            <select
              id="doctorId"
              className="input"
              required
              disabled={loadingRefs}
              value={form.doctorId}
              onChange={(e) => setForm((f) => ({ ...f, doctorId: e.target.value }))}
            >
              <option value="">Selecione...</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.fullName} ({d.specialty})
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="scheduledAt">Data e horário *</label>
            <input
              id="scheduledAt"
              type="datetime-local"
              className="input"
              required
              value={form.scheduledAt}
              onChange={(e) => setForm((f) => ({ ...f, scheduledAt: e.target.value }))}
            />
          </div>

          <div className="form-field form-field-action">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Agendando...' : 'Agendar consulta'}
            </button>
          </div>
        </div>
      </form>

      {appointments.length === 0 ? (
        <p className="muted empty-state">Nenhum agendamento nesta sessão ainda.</p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Paciente</th>
                <th>Médico</th>
                <th>Status</th>
                <th>Prioridade</th>
                <th>Agendado para</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((apt) => (
                <tr key={apt.id}>
                  <td>{apt.id}</td>
                  <td>{apt.patientName}</td>
                  <td>{apt.doctorName}</td>
                  <td>
                    <StatusBadge status={apt.status} />
                  </td>
                  <td>
                    <PriorityBadge priority={apt.priority} />
                  </td>
                  <td>{apt.scheduledAt ? new Date(apt.scheduledAt).toLocaleString('pt-BR') : '—'}</td>
                  <td className="table-actions">
                    {(ACTIONS_BY_STATUS[apt.status] ?? []).map((action) => (
                      <button
                        key={action.key}
                        type="button"
                        className={action.key === 'cancel' ? 'link-danger' : 'link'}
                        disabled={actingId === apt.id}
                        onClick={() => runAction(apt.id, action.key)}
                      >
                        {actingId === apt.id ? '...' : action.label}
                      </button>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {loadingRefs && <Loader label="Carregando pacientes e médicos..." />}
    </section>
  );
}
