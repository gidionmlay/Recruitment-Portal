import { EmptyState } from '../../ui/Feedback';
import type { Opportunity } from '../../../types/recruitment';
import { OpportunityListItem } from './OpportunityListItem';

interface OpportunityListProps {
  opportunities: readonly Opportunity[];
  expandedSlug: string | null;
  onTogglePreview: (slug: string) => void;
}

export function OpportunityList({
  opportunities,
  expandedSlug,
  onTogglePreview,
}: OpportunityListProps) {
  if (opportunities.length === 0) {
    return (
      <EmptyState title="No opportunities in this category">
        Try selecting All opportunities to view every open volunteer track.
      </EmptyState>
    );
  }

  return (
    <ol className="op-list" aria-label="Volunteer opportunity listings">
      {opportunities.map(role => (
        <OpportunityListItem
          key={role.id}
          role={role}
          isExpanded={expandedSlug === role.slug}
          onTogglePreview={onTogglePreview}
        />
      ))}
    </ol>
  );
}

