import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { doctorService } from '../../api/doctorService';
import { SPECIALTY, SERVICE_TYPE, WEEK_DAYS, WEEK_DAY_LABELS } from '../../constants/enums';
import ErrorAlert from '../../components/ErrorAlert';
import Loader from '../../components/Loader';

const EMPTY_FORM = {
  fullName: '',
  birthDate: '',
  gender: '',
  cpf: '',
  country: '',
  state: '',
  city: '',
  address: '',
  email: '',
  cellphoneNumber: '',
  crm: '',
  specialty: SPECIALTY[0],
  specialtyRegistration: '',
  averageAppointmentDuration: 30,
  serviceType: 'IN_PERSON',
  workHours: '',
  workplace: '',
  availableDays: [],
};

export default function DoctorForm() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isEditing) return;
    doctorService
      .findById(id)
      .then((data) => setForm({ ...EMPTY_FORM, ...data, availableDays: data.availableDays ?? [] }))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEditing]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function toggleDay(day) {
    setForm((prev) => {
      const has = prev.availableDays.includes(day);
      return {
        ...prev,
        availableDays: has
          ? prev.availableDays.filter((d) => d !== day)
          : [...prev.availableDays, day],
      };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const payload = {
        ...form,
        averageAppointmentDuration: Number(form.averageAppointmentDuration) || null,
      };

      const result = isEditing
        ? await doctorService.update(id, payload)
        : await doctorService.create(payload);

      navigate('/doctors', { state: { savedDoctorId: result.id } });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader label="Carregando médico..." />;

  return (
    <section>
      <div className="page-header">
        <h1>{isEditing ? 'Editar médico' : 'Novo médico'}</h1>
      </div>

      <ErrorAlert message={error} onDismiss={() => setError(null)} />

      <form className="form" onSubmit={handleSubmit}>
        <fieldset>
          <legend>Dados pessoais</legend>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="fullName">Nome completo *</label>
              <input
                id="fullName"
                className="input"
                required
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="birthDate">Data de nascimento *</label>
              <input
                id="birthDate"
                type="date"
                className="input"
                required
                value={form.birthDate}
                onChange={(e) => updateField('birthDate', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="gender">Gênero *</label>
              <input
                id="gender"
                className="input"
                required
                value={form.gender}
                onChange={(e) => updateField('gender', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="cpf">CPF *</label>
              <input
                id="cpf"
                className="input"
                required
                value={form.cpf}
                onChange={(e) => updateField('cpf', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                className="input"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="cellphoneNumber">Telefone</label>
              <input
                id="cellphoneNumber"
                className="input"
                value={form.cellphoneNumber}
                onChange={(e) => updateField('cellphoneNumber', e.target.value)}
              />
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Dados profissionais</legend>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="crm">CRM *</label>
              <input
                id="crm"
                className="input"
                required
                value={form.crm}
                onChange={(e) => updateField('crm', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="specialty">Especialidade *</label>
              <select
                id="specialty"
                className="input"
                required
                value={form.specialty}
                onChange={(e) => updateField('specialty', e.target.value)}
              >
                {SPECIALTY.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="specialtyRegistration">Registro de especialidade (RQE)</label>
              <input
                id="specialtyRegistration"
                className="input"
                value={form.specialtyRegistration}
                onChange={(e) => updateField('specialtyRegistration', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="averageAppointmentDuration">Duração média da consulta (min)</label>
              <input
                id="averageAppointmentDuration"
                type="number"
                min="5"
                className="input"
                value={form.averageAppointmentDuration ?? ''}
                onChange={(e) => updateField('averageAppointmentDuration', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="serviceType">Tipo de atendimento *</label>
              <select
                id="serviceType"
                className="input"
                required
                value={form.serviceType}
                onChange={(e) => updateField('serviceType', e.target.value)}
              >
                {Object.entries(SERVICE_TYPE).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="workHours">Horário de trabalho</label>
              <input
                id="workHours"
                className="input"
                placeholder="08:00 - 18:00"
                value={form.workHours}
                onChange={(e) => updateField('workHours', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="workplace">Local de trabalho</label>
              <input
                id="workplace"
                className="input"
                value={form.workplace}
                onChange={(e) => updateField('workplace', e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label>Dias disponíveis</label>
            <div className="weekday-picker">
              {WEEK_DAYS.map((day) => (
                <label key={day} className={`weekday-chip${form.availableDays.includes(day) ? ' active' : ''}`}>
                  <input
                    type="checkbox"
                    checked={form.availableDays.includes(day)}
                    onChange={() => toggleDay(day)}
                  />
                  {WEEK_DAY_LABELS[day]}
                </label>
              ))}
            </div>
          </div>
        </fieldset>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Salvando...' : isEditing ? 'Salvar alterações' : 'Cadastrar médico'}
          </button>
        </div>
      </form>
    </section>
  );
}
