export default function Loader({ label = 'Carregando...' }) {
  return (
    <div className="loader">
      <div className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
