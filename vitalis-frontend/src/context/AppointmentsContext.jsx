import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AppointmentsContext = createContext(null);

// Como o backend não expõe um GET de listagem para agendamentos, guardamos
// aqui — em memória, durante a sessão do navegador — todo AppointmentResponseDTO
// que já vimos (seja por schedule() ou por qualquer ação de transição).
// Isso dá uma "lista" funcional na UI sem inventar dados.
export function AppointmentsProvider({ children }) {
  const [appointments, setAppointments] = useState([]);

  const upsert = useCallback((appointmentDto) => {
    setAppointments((prev) => {
      const idx = prev.findIndex((a) => a.id === appointmentDto.id);
      if (idx === -1) return [appointmentDto, ...prev];
      const next = [...prev];
      next[idx] = appointmentDto;
      return next;
    });
  }, []);

  const value = useMemo(() => ({ appointments, upsert }), [appointments, upsert]);

  return (
    <AppointmentsContext.Provider value={value}>
      {children}
    </AppointmentsContext.Provider>
  );
}

export function useAppointments() {
  const ctx = useContext(AppointmentsContext);
  if (!ctx) {
    throw new Error('useAppointments precisa estar dentro de <AppointmentsProvider>');
  }
  return ctx;
}
