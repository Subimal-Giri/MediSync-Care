import Badge from '../common/Badge.jsx';
import { STATUS_COLORS } from '../../utils/requestStatuses';

export default function RequestStatusBadge({ status }) {
  return <Badge className={STATUS_COLORS[status] || 'bg-slate-100 text-slate-600'}>{status?.replace('_', ' ')}</Badge>;
}
