import Badge from '../common/Badge.jsx';
import { URGENCY_COLORS } from '../../utils/requestStatuses';

export default function UrgencyBadge({ urgency }) {
  return <Badge className={URGENCY_COLORS[urgency] || 'bg-slate-100 text-slate-600'}>{urgency}</Badge>;
}
