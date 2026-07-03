import { useState } from 'react';

// Input genérico para campos List<String> do backend (doenças crônicas,
// medicação contínua, fatores de risco etc.) — digita e aperta Enter/vírgula
// para adicionar um chip.
export default function TagInput({ label, values, onChange, placeholder }) {
  const [draft, setDraft] = useState('');

  function commitDraft() {
    const value = draft.trim();
    if (!value) return;
    if (!values.includes(value)) {
      onChange([...values, value]);
    }
    setDraft('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      commitDraft();
    } else if (e.key === 'Backspace' && draft === '' && values.length > 0) {
      onChange(values.slice(0, -1));
    }
  }

  function removeAt(index) {
    onChange(values.filter((_, i) => i !== index));
  }

  return (
    <div className="form-field">
      <label>{label}</label>
      <div className="tag-input" onClick={() => document.getElementById(`tag-${label}`)?.focus()}>
        {values.map((value, index) => (
          <span key={`${value}-${index}`} className="chip chip-removable">
            {value}
            <button type="button" onClick={() => removeAt(index)} aria-label={`Remover ${value}`}>
              ×
            </button>
          </span>
        ))}
        <input
          id={`tag-${label}`}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commitDraft}
          placeholder={values.length === 0 ? placeholder : ''}
        />
      </div>
    </div>
  );
}
