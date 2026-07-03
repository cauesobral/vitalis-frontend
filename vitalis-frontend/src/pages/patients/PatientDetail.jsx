import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { patientService } from '../../api/patientService';
import Loader from '../../components/Loader';
import ErrorAlert from '../../components/ErrorAlert';

function ListField({ label, items }) {
  return (
    <div className="detail-field">
      <span className="detail-label">{label}</span>
      {items && items.length > 0 ? (
        <ul className="chip-list">
          {items.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <span className="muted">Nenhum registrado</span>
      )}
    </div>
  );
}

export default function PatientDetail() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);

    patientService
      .findById(id)
      .then((data) => {
        if (active) setPatient(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <Loader label="Carregando paciente..." />;

  return (
    <section>
      <div className="page-header">
        <div>
          <Link to="/patients" className="link">
            ← Pacientes
          </Link>
          <h1>{patient?.fullName ?? `Paciente #${id}`}</h1>
        </div>
      </div>

      <ErrorAlert message={error} />

      {patient && (
        <div className="detail-grid">
          <div className="detail-card">
            <h2>Dados pessoais</h2>
            <div className="detail-field">
              <span className="detail-label">CPF</span>
              <span>{patient.cpf}</span>
            </div>
            <div className="detail-field">
              <span className="detail-label">Nascimento</span>
              <span>{patient.birthDate}</span>
            </div>
            <div className="detail-field">
              <span className="detail-label">Gênero</span>
              <span>{patient.gender}</span>
            </div>
            <div className="detail-field">
              <span className="detail-label">E-mail</span>
              <span>{patient.email || '—'}</span>
            </div>
            <div className="detail-field">
              <span className="detail-label">Telefone</span>
              <span>{patient.cellphoneNumber || '—'}</span>
            </div>
            <div className="detail-field">
              <span className="detail-label">Endereço</span>
              <span>
                {[patient.address, patient.city, patient.state, patient.country]
                  .filter(Boolean)
                  .join(', ') || '—'}
              </span>
            </div>
          </div>

          <div className="detail-card">
            <h2>Dados clínicos</h2>
            <div className="detail-field">
              <span className="detail-label">Tipo sanguíneo</span>
              <span>{patient.bloodType || '—'}</span>
            </div>
            <div className="detail-field">
              <span className="detail-label">Altura / Peso</span>
              <span>{patient.height || '—'} m / {patient.weight || '—'} kg</span>
            </div>
            <div className="detail-field">
              <span className="detail-label">Gestante</span>
              <span>{patient.isPregnant ? 'Sim' : 'Não'}</span>
            </div>
            <div className="detail-field">
              <span className="detail-label">Status de imunização</span>
              <span>{patient.immunizationStatus || '—'}</span>
            </div>
          </div>

          <div className="detail-card">
            <h2>Alergias</h2>
            {patient.allergies && patient.allergies.length > 0 ? (
              <ul className="allergy-list">
                {patient.allergies.map((allergy, idx) => (
                  <li key={idx} className="allergy-item">
                    <strong>{allergy.name}</strong>
                    <span className={`badge severity-${allergy.severity?.toLowerCase()}`}>
                      {allergy.severity}
                    </span>
                    {allergy.reaction && <span className="muted"> — {allergy.reaction}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="muted">Nenhuma alergia registrada</span>
            )}
          </div>

          <div className="detail-card">
            <h2>Histórico médico</h2>
            <ListField label="Doenças crônicas" items={patient.chronicDiseases} />
            <ListField label="Medicação contínua" items={patient.continuousMedication} />
            <ListField label="Condições médicas" items={patient.medicalConditions} />
            <ListField label="Fatores de risco" items={patient.riskFactors} />
            <ListField label="Deficiências" items={patient.disabilities} />
          </div>
        </div>
      )}
    </section>
  );
}
