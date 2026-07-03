import { Link } from 'react-router-dom';

const cards = [
  {
    to: '/patients',
    title: 'Pacientes',
    description: 'Cadastrar e consultar pacientes, alergias, condições e dados clínicos.',
  },
  {
    to: '/doctors',
    title: 'Médicos',
    description: 'Gerenciar corpo clínico: especialidades, CRM, agenda e atendimento.',
  },
  {
    to: '/appointments',
    title: 'Agendamentos',
    description: 'Agendar consultas e avançar o status: chegada, triagem, consulta, alta.',
  },
  {
    to: '/triages',
    title: 'Triagem',
    description: 'Fila de triagem por prioridade (protocolo Manchester) e atendimentos de emergência.',
  },
];

export default function Dashboard() {
  return (
    <section>
      <div className="page-header">
        <h1>Vitalis</h1>
        <p className="muted">Sistema de gestão de clínica — pacientes, médicos, agendamentos e triagem.</p>
      </div>

      <div className="card-grid">
        {cards.map((card) => (
          <Link key={card.to} to={card.to} className="dashboard-card">
            <h2>{card.title}</h2>
            <p>{card.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
