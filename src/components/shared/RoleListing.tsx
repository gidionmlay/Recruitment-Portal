import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import type { Opportunity } from '../../types/recruitment';

export function RoleListing({ role, index }: { role: Opportunity; index: number }) {
  return <li><Link className="role-row" to={`/opportunities/${role.slug}`}>
    <span className="role-index">{String(index + 1).padStart(2, '0')}</span>
    <span><span className="role-title">{role.title}</span><span className="block text-caption text-muted-foreground mt-2">{role.location} · {role.arrangement} · {role.compensation}</span></span>
    <ArrowUpRight aria-hidden="true" />
  </Link></li>;
}
