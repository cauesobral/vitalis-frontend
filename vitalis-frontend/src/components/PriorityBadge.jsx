import { PRIORITY } from '../constants/enums';

const PRIORITY_CLASS = {
  BLUE: 'priority-blue',
  GREEN: 'priority-green',
  YELLOW: 'priority-yellow',
  ORANGE: 'priority-orange',
  RED: 'priority-red',
};

export default function PriorityBadge({ priority }) {
  if (!priority) return <span className="badge badge-neutral">—</span>;
  return (
    <span className={`badge priority-badge ${PRIORITY_CLASS[priority] ?? ''}`}>
      {PRIORITY[priority]?.label ?? priority}
    </span>
  );
}
