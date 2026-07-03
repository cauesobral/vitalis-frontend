import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { patientService } from '../../api/patientService';
import { SEVERITY } from '../../constants/enums';
import ErrorAlert from '../../components/ErrorAlert';
import TagInput from '../../components/TagInput';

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
  bloodType: '',
  height: '',
  weight: '',
  immunizationStatus: '',
  isPregnant: false,
  chronicDiseases: [],
  continuousMedication: [],
  medicalConditions: [],
  riskFactors: [],
  disabilities: [],
};

const EMPTY_ALLERGY = { name: '', severity: 'LOW', reaction: '' };

export default function PatientForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY_FORM);
  const [allergies, setAllergies] = useState([]);
  const [allergyDraft, setAllergyDraft] = useState(EMPTY_ALLERGY);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function addAllergy() {
    if (!allergyDraft.name.trim()) return;
    setAllergies((prev) => [...prev, allergyDraft]);
    setAllergyDraft(EMPTY_ALLERGY);
  }

  function removeAllergy(index) {
    setAllergies((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const payload = {
        ...form,
        height: form.height === '' ? 0 : Number(form.height),
        weight: form.weight === '' ? 0 : Number(form.weight),
        allergies,
      };
      const created = await patientService.create(payload);
      navigate(`/patients/${created.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <div className="page-header">
        <h1>Novo paciente</h1>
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
                placeholder="000.000.000-00"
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

            <div className="form-field">
              <label htmlFor="address">Endereço</label>
              <input
                id="address"
                className="input"
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="city">Cidade</label>
              <input
                id="city"
                className="input"
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="state">Estado</label>
              <input
                id="state"
                className="input"
                value={form.state}
                onChange={(e) => updateField('state', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="country">País</label>
              <input
                id="country"
                className="input"
                value={form.country}
                onChange={(e) => updateField('country', e.target.value)}
              />
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Dados clínicos</legend>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="bloodType">Tipo sanguíneo</label>
              <input
                id="bloodType"
                className="input"
                placeholder="O+, A-, AB+..."
                value={form.bloodType}
                onChange={(e) => updateField('bloodType', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="height">Altura (m)</label>
              <input
                id="height"
                type="number"
                step="0.01"
                className="input"
                value={form.height}
                onChange={(e) => updateField('height', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="weight">Peso (kg)</label>
              <input
                id="weight"
                type="number"
                step="0.1"
                className="input"
                value={form.weight}
                onChange={(e) => updateField('weight', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="immunizationStatus">Status de imunização</label>
              <input
                id="immunizationStatus"
                className="input"
                value={form.immunizationStatus}
                onChange={(e) => updateField('immunizationStatus', e.target.value)}
              />
            </div>

            <div className="form-field form-field-checkbox">
              <label htmlFor="isPregnant">
                <input
                  id="isPregnant"
                  type="checkbox"
                  checked={form.isPregnant}
                  onChange={(e) => updateField('isPregnant', e.target.checked)}
                />
                Gestante
              </label>
            </div>
          </div>

          <TagInput
            label="Doenças crônicas"
            values={form.chronicDiseases}
            onChange={(v) => updateField('chronicDiseases', v)}
            placeholder="Ex: hipertensão (Enter para adicionar)"
          />
          <TagInput
            label="Medicação contínua"
            values={form.continuousMedication}
            onChange={(v) => updateField('continuousMedication', v)}
            placeholder="Ex: losartana 50mg"
          />
          <TagInput
            label="Condições médicas"
            values={form.medicalConditions}
            onChange={(v) => updateField('medicalConditions', v)}
            placeholder="Ex: epilepsia"
          />
          <TagInput
            label="Fatores de risco"
            values={form.riskFactors}
            onChange={(v) => updateField('riskFactors', v)}
            placeholder="Ex: tabagismo"
          />
          <TagInput
            label="Deficiências"
            values={form.disabilities}
            onChange={(v) => updateField('disabilities', v)}
            placeholder="Ex: deficiência auditiva"
          />
        </fieldset>

        <fieldset>
          <legend>Alergias</legend>

          <div className="allergy-form-row">
            <input
              className="input"
              placeholder="Nome (ex: penicilina)"
              value={allergyDraft.name}
              onChange={(e) => setAllergyDraft((d) => ({ ...d, name: e.target.value }))}
            />
            <select
              className="input"
              value={allergyDraft.severity}
              onChange={(e) => setAllergyDraft((d) => ({ ...d, severity: e.target.value }))}
            >
              {Object.entries(SEVERITY).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <input
              className="input"
              placeholder="Reação (opcional)"
              value={allergyDraft.reaction}
              onChange={(e) => setAllergyDraft((d) => ({ ...d, reaction: e.target.value }))}
            />
            <button type="button" className="btn btn-secondary" onClick={addAllergy}>
              Adicionar
            </button>
          </div>

          {allergies.length > 0 && (
            <ul className="allergy-list">
              {allergies.map((allergy, index) => (
                <li key={index} className="allergy-item">
                  <strong>{allergy.name}</strong>
                  <span className={`badge severity-${allergy.severity.toLowerCase()}`}>
                    {SEVERITY[allergy.severity]}
                  </span>
                  {allergy.reaction && <span className="muted"> — {allergy.reaction}</span>}
                  <button type="button" className="link-danger" onClick={() => removeAllergy(index)}>
                    remover
                  </button>
                </li>
              ))}
            </ul>
          )}
        </fieldset>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Salvando...' : 'Salvar paciente'}
          </button>
        </div>
      </form>
    </section>
  );
}
