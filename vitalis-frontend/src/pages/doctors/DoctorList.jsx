import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { doctorService } from '../../api/doctorService';
import Loader from '../../components/Loader';
import ErrorAlert from '../../components/ErrorAlert';
import { SERVICE_TYPE } from '../../constants/enums';

export default function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function load() {
    setLoading(true);
    doctorService
      .findAll()
      .then(setDoctors)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleDelete(id) {
    if (!window.confirm('Remover este médico?')) return;
    try {
      await doctorService.remove(id);
      setDoctors((prev) => prev.filter((d) => d.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Médicos</h1>
          <p className="muted">{doctors.length} cadastrado(s)</p>
        </div>
        <Link to="/doctors/new" className="btn btn-primary">
          + Novo médico
        </Link>
      </div>

      <ErrorAlert message={error} onDismiss={() => setError(null)} />

      {loading ? (
        <Loader label="Carregando médicos..." />
      ) : doctors.length === 0 ? (
        <p className="muted empty-state">Nenhum médico cadastrado.</p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>CRM</th>
                <th>Especialidade</th>
                <th>Atendimento</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doctor) => (
                <tr key={doctor.id}>
                  <td>{doctor.id}</td>
                  <td>{doctor.fullName}</td>
                  <td>{doctor.crm}</td>
                  <td>{doctor.specialty}</td>
                  <td>{SERVICE_TYPE[doctor.serviceType] ?? doctor.serviceType}</td>
                  <td className="table-actions">
                    <Link to={`/doctors/${doctor.id}/edit`} className="link">
                      Editar
                    </Link>
                    <button type="button" className="link-danger" onClick={() => handleDelete(doctor.id)}>
                      Remover
                    </button>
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
