import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import type { Opportunity } from '../../../types/recruitment';
import { cx } from '../../../utils/cx';
import { OpportunityPreview } from './OpportunityPreview';

interface OpportunityListItemProps {
  role: Opportunity;
  isExpanded: boolean;
  onTogglePreview: (slug: string) => void;
}

export function OpportunityListItem({
  role,
  isExpanded,
  onTogglePreview,
}: OpportunityListItemProps) {
  const location = useLocation();
  const preservedSearch =
    location.search ||
    (location.state as { fromOpportunitiesSearch?: string } | null)?.fromOpportunitiesSearch ||
    '';
  const titleId = `opp-title-${role.slug}`;
  const previewId = `opp-preview-${role.slug}`;

  return (
    <li className={cx('op-item', isExpanded && 'op-item--expanded')}>
      <article aria-labelledby={titleId}>
        <div className="op-item__row">
          <div className="op-item__lead">
            <span className="op-item__index">
              {String(role.displayOrder).padStart(2, '0')}
            </span>

            <div>
              <p className="op-item__category">{role.categoryLabel}</p>
              <h3 id={titleId} className="op-item__title">
                {role.title}
              </h3>
              <p className="op-item__summary">{role.summary}</p>
              <ul className="op-item__meta" aria-label="Role conditions">
                <li>{role.location}</li>
                <li>{role.arrangement}</li>
                <li>{role.durationMonths} months</li>
                <li>{role.compensation}</li>
              </ul>
            </div>
          </div>

          <div className="op-item__actions">
            <button
              type="button"
              className="op-preview-btn"
              aria-expanded={isExpanded}
              aria-controls={previewId}
              onClick={() => onTogglePreview(role.slug)}
            >
              <span>{isExpanded ? 'Close preview' : 'Role preview'}</span>
              <span className="sr-only"> for {role.title}</span>
              <ChevronDown aria-hidden="true" />
            </button>

            <Link
              to={`/opportunities/${role.slug}`}
              state={{ fromOpportunitiesSearch: preservedSearch }}
              className="op-details-link"
            >
              <span>View role details</span>
              <span className="sr-only"> for {role.title}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <OpportunityPreview
          role={role}
          isExpanded={isExpanded}
          previewId={previewId}
          labelledById={titleId}
        />
      </article>
    </li>
  );
}

