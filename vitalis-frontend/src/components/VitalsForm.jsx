import { PRIORITY } from '../constants/enums';

// Reaproveitado tanto para TriageRequestDTO na criação (createFromAppointment)
// quanto na finalização (finishTriage) — os dois aceitam o mesmo shape de dados.
export default function VitalsForm({ value, onChange, onSubmit, onCancel, submitLabel, submitting }) {
  function update(field, raw, parser = (v) => v) {
    const parsedValue = raw === '' ? '' : parser(raw);
    onChange({ ...value, [field]: parsedValue });
  }

  return (
    <form
      className="vitals-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div className="form-field">
        <label>Sintomas</label>
        <textarea
          className="input"
          rows={2}
          value={value.symptoms}
          onChange={(e) => update('symptoms', e.target.value)}
        />
      </div>

      <div className="form-grid form-grid-compact">
        <div className="form-field">
          <label>Freq. cardíaca (bpm)</label>
          <input
            type="number"
            className="input"
            value={value.heartRate}
            onChange={(e) => update('heartRate', e.target.value, Number)}
          />
        </div>
        <div className="form-field">
          <label>Temperatura (°C)</label>
          <input
            type="number"
            step="0.1"
            className="input"
            value={value.temperature}
            onChange={(e) => update('temperature', e.target.value, Number)}
          />
        </div>
        <div className="form-field">
          <label>PA sistólica</label>
          <input
            type="number"
            className="input"
            value={value.systolicPressure}
            onChange={(e) => update('systolicPressure', e.target.value, Number)}
          />
        </div>
        <div className="form-field">
          <label>PA diastólica</label>
          <input
            type="number"
            className="input"
            value={value.diastolicPressure}
            onChange={(e) => update('diastolicPressure', e.target.value, Number)}
          />
        </div>
        <div className="form-field">
          <label>Saturação O₂ (%)</label>
          <input
            type="number"
            className="input"
            value={value.oxygenSaturation}
            onChange={(e) => update('oxygenSaturation', e.target.value, Number)}
          />
        </div>
        <div className="form-field">
          <label>Peso (kg)</label>
          <input
            type="number"
            step="0.1"
            className="input"
            value={value.weight}
            onChange={(e) => update('weight', e.target.value, Number)}
          />
        </div>
        <div className="form-field">
          <label>Altura (m)</label>
          <input
            type="number"
            step="0.01"
            className="input"
            value={value.height}
            onChange={(e) => update('height', e.target.value, Number)}
          />
        </div>
        <div className="form-field">
          <label>Prioridade (manual, opcional)</label>
          <select
            className="input"
            value={value.priority ?? ''}
            onChange={(e) => update('priority', e.target.value || null)}
          >
            <option value="">Calcular automaticamente</option>
            {Object.entries(PRIORITY).map(([key, p]) => (
              <option key={key} value={key}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-field">
        <label>Observações</label>
        <textarea
          className="input"
          rows={2}
          value={value.notes}
          onChange={(e) => update('notes', e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Salvando...' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
