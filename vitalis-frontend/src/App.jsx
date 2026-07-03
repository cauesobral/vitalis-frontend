import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { AppointmentsProvider } from './context/AppointmentsContext';

import Dashboard from './pages/Dashboard';
import PatientList from './pages/patients/PatientList';
import PatientForm from './pages/patients/PatientForm';
import PatientDetail from './pages/patients/PatientDetail';
import DoctorList from './pages/doctors/DoctorList';
import DoctorForm from './pages/doctors/DoctorForm';
import AppointmentList from './pages/appointments/AppointmentList';
import TriageQueue from './pages/triages/TriageQueue';

export default function App() {
  return (
    <AppointmentsProvider>
      <Navbar />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/patients" element={<PatientList />} />
          <Route path="/patients/new" element={<PatientForm />} />
          <Route path="/patients/:id" element={<PatientDetail />} />

          <Route path="/doctors" element={<DoctorList />} />
          <Route path="/doctors/new" element={<DoctorForm />} />
          <Route path="/doctors/:id/edit" element={<DoctorForm />} />

          <Route path="/appointments" element={<AppointmentList />} />

          <Route path="/triages" element={<TriageQueue />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </AppointmentsProvider>
  );
}

function NotFound() {
  return (
    <section>
      <h1>404</h1>
      <p className="muted">Página não encontrada.</p>
    </section>
  );
}
