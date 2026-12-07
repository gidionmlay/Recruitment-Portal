import { opportunitiesPageCopy } from '../../../data';
import { opportunityCategories } from '../../../mocks/opportunities';
import type { Opportunity, OpportunityFilterId } from '../../../types/recruitment';

interface OpportunityFiltersProps {
  allOpportunities: readonly Opportunity[];
  activeFilter: OpportunityFilterId;
  filteredCount: number;
  onSelectFilter: (next: OpportunityFilterId) => void;
}

export function OpportunityFilters({
  allOpportunities,
  activeFilter,
  filteredCount,
  onSelectFilter,
}: OpportunityFiltersProps) {
  const { discovery } = opportunitiesPageCopy;
  const totalCount = allOpportunities.length;

  const activeCategoryLabel =
    opportunityCategories.find(item => item.id === activeFilter)?.label ?? 'All opportunities';

  const countByCategory = (filterId: OpportunityFilterId) =>
    filterId === 'all'
      ? totalCount
      : allOpportunities.filter(role => role.category === filterId).length;

  const resultLabel =
    activeFilter === 'all'
      ? `Showing all ${totalCount} volunteer opportunities`
      : `Showing ${filteredCount} of ${totalCount} opportunities in ${activeCategoryLabel}`;

  return (
    <div>
      <div className="op-discovery__header">
        <div className="op-discovery__header-main">
          <p className="lp-eyebrow">{discovery.eyebrow}</p>
          <h2 id="opportunity-discovery-heading" className="lp-heading">
            {discovery.heading}
          </h2>
          <p className="lp-intro">{discovery.description}</p>
        </div>
        <div className="op-discovery__header-side">
          <p className="op-discovery__note">{discovery.filterNote}</p>
        </div>
      </div>

      <div className="op-controls">
        <div
          role="group"
          aria-label="Filter volunteer opportunities by interest area"
          className="op-filter-group"
        >
          {opportunityCategories.map(category => {
            const isSelected = activeFilter === category.id;
            const count = countByCategory(category.id);

            return (
              <button
                key={category.id}
                type="button"
                className="op-filter-btn"
                aria-pressed={isSelected}
                onClick={() => onSelectFilter(category.id)}
              >
                {isSelected && <span className="op-filter-btn__indicator" aria-hidden="true" />}
                <span>{category.label}</span>
                <span className="op-filter-btn__count">({count})</span>
              </button>
            );
          })}
        </div>

        <p className="op-result-count" role="status" aria-live="polite" aria-atomic="true">
          {resultLabel}
        </p>
      </div>
    </div>
  );
}
