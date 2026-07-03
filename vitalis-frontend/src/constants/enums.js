// Espelham 1:1 os enums Java do backend. Os values (chaves) precisam bater
// exatamente com o que o Jackson serializa/desserializa (nome do enum).

export const APPOINTMENT_STATUS = {
  SCHEDULED: 'Agendado',
  ARRIVED: 'Chegou',
  TRIAGED: 'Triado',
  IN_CONSULTATION: 'Em consulta',
  DISCHARGED: 'Alta',
  CANCELLED: 'Cancelado',
};

export const PRIORITY = {
  BLUE: { label: 'Azul', level: 0 },
  GREEN: { label: 'Verde', level: 1 },
  YELLOW: { label: 'Amarelo', level: 2 },
  ORANGE: { label: 'Laranja', level: 3 },
  RED: { label: 'Vermelho', level: 4 },
};

export const TRIAGE_STATUS = {
  NOT_STARTED: 'Não iniciada',
  IN_PROGRESS: 'Em andamento',
  FINISHED: 'Finalizada',
};

export const SEVERITY = {
  LOW: 'Baixa',
  MEDIUM: 'Média',
  HIGH: 'Alta',
};

export const SERVICE_TYPE = {
  IN_PERSON: 'Presencial',
  TELEMEDICINE: 'Telemedicina',
  BOTH: 'Ambos',
};

export const SPECIALTY = [
  'CARDIOLOGY',
  'DERMATOLOGY',
  'ENDOCRINOLOGY',
  'GASTROENTEROLOGY',
  'HEMATOLOGY',
  'NEPHROLOGY',
  'NEUROLOGY',
  'ONCOLOGY',
  'OPHTHALMOLOGY',
  'ORTHOPEDICS',
  'OTORHINOLARYNGOLOGY',
  'PULMONOLOGY',
  'RHEUMATOLOGY',
  'UROLOGY',
  'PEDIATRICS',
  'OBSTETRICS_AND_GYNECOLOGY',
  'FAMILY_MEDICINE',
  'GENERAL_PRACTICE',
  'EMERGENCY_MEDICINE',
  'ANESTHESIOLOGY',
  'RADIOLOGY',
  'PATHOLOGY',
  'PSYCHIATRY',
];

export const WEEK_DAYS = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
];

export const WEEK_DAY_LABELS = {
  MONDAY: 'Seg',
  TUESDAY: 'Ter',
  WEDNESDAY: 'Qua',
  THURSDAY: 'Qui',
  FRIDAY: 'Sex',
  SATURDAY: 'Sáb',
  SUNDAY: 'Dom',
};
