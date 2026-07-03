import { APPOINTMENT_STATUS } from '../constants/enums';

const STATUS_CLASS = {
  SCHEDULED: 'badge-neutral',
  ARRIVED: 'badge-info',
  TRIAGED: 'badge-info',
  IN_CONSULTATION: 'badge-warning',
  DISCHARGED: 'badge-success',
  CANCELLED: 'badge-danger',
};

export default function StatusBadge({ status }) {
  if (!status) return null;
  return (
    <span className={`badge ${STATUS_CLASS[status] ?? 'badge-neutral'}`}>
      {APPOINTMENT_STATUS[status] ?? status}
    </span>
  );
}
