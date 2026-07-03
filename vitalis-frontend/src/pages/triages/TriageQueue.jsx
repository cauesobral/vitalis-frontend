import { useEffect, useState } from 'react';
import { triageService } from '../../api/triageService';
import { useAppointments } from '../../context/AppointmentsContext';
import StatusBadge from '../../components/StatusBadge';
import PriorityBadge from '../../components/PriorityBadge';
import ErrorAlert from '../../components/ErrorAlert';
import Loader from '../../components/Loader';
import VitalsForm from '../../components/VitalsForm';

const TRIAGE_STATUS_LABEL = {
  NOT_STARTED: 'Não iniciada',
  IN_PROGRESS: 'Em andamento',
  FINISHED: 'Finalizada',
};

const EMPTY_VITALS = {
  symptoms: '',
  heartRate: '',
  temperature: '',
  systolicPressure: '',
  diastolicPressure: '',
  oxygenSaturation: '',
  weight: '',
  height: '',
  priority: null,
  notes: '',
};

export default function TriageQueue() {
  const { appointments } = useAppointments();
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyId, setBusyId] = useState(null);

  // Criar triagem a partir de um agendamento já registrado (status ARRIVED)
  const [selectedAppointmentId, setSelectedAppointmentId] = useState('');
  const [createVitals, setCreateVitals] = useState(EMPTY_VITALS);
  const [creating, setCreating] = useState(false);

  // Finalizar uma triagem em andamento
  const [finishingId, setFinishingId] = useState(null);
  const [finishVitals, setFinishVitals] = useState(EMPTY_VITALS);
  const [finishing, setFinishing] = useState(false);

  const eligibleAppointments = appointments.filter((a) => a.status === 'ARRIVED');

  function loadQueue() {
    setLoading(true);
    triageService
      .getQueue()
      .then(setQueue)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(loadQueue, []);

  function buildPayload(vitals) {
    return {
      symptoms: vitals.symptoms || null,
      heartRate: vitals.heartRate === '' ? null : vitals.heartRate,
      temperature: vitals.temperature === '' ? null : vitals.temperature,
      systolicPressure: vitals.systolicPressure === '' ? null : vitals.systolicPressure,
      diastolicPressure: vitals.diastolicPressure === '' ? null : vitals.diastolicPressure,
      oxygenSaturation: vitals.oxygenSaturation === '' ? null : vitals.oxygenSaturation,
      weight: vitals.weight === '' ? null : vitals.weight,
      height: vitals.height === '' ? null : vitals.height,
      priority: vitals.priority || null,
      notes: vitals.notes || null,
    };
  }

  async function handleCreateFromAppointment() {
    if (!selectedAppointmentId) return;
    setError(null);
    setCreating(true);
    try {
      await triageService.createFromAppointment(
        Number(selectedAppointmentId),
        buildPayload(createVitals)
      );
      setSelectedAppointmentId('');
      setCreateVitals(EMPTY_VITALS);
      loadQueue();
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  }

  async function handleEmergency() {
    setError(null);
    try {
      await triageService.createEmergency();
      loadQueue();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStart(id) {
    setError(null);
    setBusyId(id);
    try {
      await triageService.start(id);
      loadQueue();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  function openFinishForm(id) {
    setFinishingId(id);
    setFinishVitals(EMPTY_VITALS);
  }

  async function handleFinish() {
    setError(null);
    setFinishing(true);
    try {
      await triageService.finish(finishingId, buildPayload(finishVitals));
      setFinishingId(null);
      loadQueue();
    } catch (err) {
      setError(err.message);
    } finally {
      setFinishing(false);
    }
  }

  async function handleRemove(id) {
    if (!window.confirm('Remover esta triagem?')) return;
    setError(null);
    setBusyId(id);
    try {
      await triageService.remove(id);
      setQueue((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Triagem</h1>
          <p className="muted">Fila ordenada por prioridade (protocolo Manchester adaptado).</p>
        </div>
        <button type="button" className="btn btn-danger" onClick={handleEmergency}>
          ⚡ Registrar emergência
        </button>
      </div>

      <ErrorAlert message={error} onDismiss={() => setError(null)} />

      <div className="card">
        <h2>Iniciar triagem a partir de um agendamento</h2>
        {eligibleAppointments.length === 0 ? (
          <p className="muted">
            Nenhum agendamento com status "Chegou" disponível nesta sessão. Registre a chegada de um
            paciente na tela de Agendamentos primeiro.
          </p>
        ) : (
          <>
            <div className="form-field">
              <label>Agendamento</label>
              <select
                className="input"
                value={selectedAppointmentId}
                onChange={(e) => setSelectedAppointmentId(e.target.value)}
              >
                <option value="">Selecione...</option>
                {eligibleAppointments.map((apt) => (
                  <option key={apt.id} value={apt.id}>
                    #{apt.id} — {apt.patientName} ({apt.doctorName})
                  </option>
                ))}
              </select>
            </div>

            {selectedAppointmentId && (
              <VitalsForm
                value={createVitals}
                onChange={setCreateVitals}
                onSubmit={handleCreateFromAppointment}
                submitLabel="Criar triagem"
                submitting={creating}
              />
            )}
          </>
        )}
      </div>

      {loading ? (
        <Loader label="Carregando fila..." />
      ) : queue.length === 0 ? (
        <p className="muted empty-state">Fila de triagem vazia.</p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Agendamento</th>
                <th>Prioridade</th>
                <th>Status</th>
                <th>Sintomas</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((triage) => (
                <tr key={triage.id}>
                  <td>{triage.id}</td>
                  <td>#{triage.appointmentId}</td>
                  <td>
                    <PriorityBadge priority={triage.priority} />
                  </td>
                  <td>{TRIAGE_STATUS_LABEL[triage.status] ?? triage.status}</td>
                  <td className="symptoms-cell">{triage.symptoms || '—'}</td>
                  <td className="table-actions">
                    {triage.status === 'NOT_STARTED' && (
                      <button
                        type="button"
                        className="link"
                        disabled={busyId === triage.id}
                        onClick={() => handleStart(triage.id)}
                      >
                        Iniciar
                      </button>
                    )}
                    {triage.status === 'IN_PROGRESS' && (
                      <button type="button" className="link" onClick={() => openFinishForm(triage.id)}>
                        Finalizar
                      </button>
                    )}
                    <button
                      type="button"
                      className="link-danger"
                      disabled={busyId === triage.id}
                      onClick={() => handleRemove(triage.id)}
                    >
                      Remover
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {finishingId && (
        <div className="modal-backdrop" onClick={() => setFinishingId(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Finalizar triagem #{finishingId}</h2>
            <VitalsForm
              value={finishVitals}
              onChange={setFinishVitals}
              onSubmit={handleFinish}
              onCancel={() => setFinishingId(null)}
              submitLabel="Finalizar triagem"
              submitting={finishing}
            />
          </div>
        </div>
      )}
    </section>
  );
}
