import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { patientService } from '../../api/patientService';
import Loader from '../../components/Loader';
import ErrorAlert from '../../components/ErrorAlert';

function calculateAge(birthDate) {
  if (!birthDate) return '—';
  const birth = new Date(birthDate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const hasNotHadBirthdayThisYear =
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate());
  if (hasNotHadBirthdayThisYear) age -= 1;
  return age;
}

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;

    patientService
      .findAll()
      .then((data) => {
        if (active) setPatients(data);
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
  }, []);

  const filtered = patients.filter((p) =>
    p.fullName?.toLowerCase().includes(search.toLowerCase()) || p.cpf?.includes(search)
  );

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Pacientes</h1>
          <p className="muted">{patients.length} cadastrado(s)</p>
        </div>
        <Link to="/patients/new" className="btn btn-primary">
          + Novo paciente
        </Link>
      </div>

      <ErrorAlert message={error} onDismiss={() => setError(null)} />

      <input
        type="search"
        className="input search-input"
        placeholder="Buscar por nome ou CPF..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <Loader label="Carregando pacientes..." />
      ) : filtered.length === 0 ? (
        <p className="muted empty-state">Nenhum paciente encontrado.</p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Idade</th>
                <th>CPF</th>
                <th>Tipo sanguíneo</th>
                <th>Gestante</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.fullName}</td>
                  <td>{calculateAge(patient.birthDate)}</td>
                  <td>{patient.cpf}</td>
                  <td>{patient.bloodType || '—'}</td>
                  <td>{patient.isPregnant ? 'Sim' : 'Não'}</td>
                  <td>
                    <Link to={`/patients/${patient.id}`} className="link">
                      Ver detalhes
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
