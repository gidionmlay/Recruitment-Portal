import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { ApplicantGuidance } from '../components/recruitment/opportunities/ApplicantGuidance';
import { OpportunitiesCTA } from '../components/recruitment/opportunities/OpportunitiesCTA';
import { OpportunitiesHero } from '../components/recruitment/opportunities/OpportunitiesHero';
import { OpportunityFilters } from '../components/recruitment/opportunities/OpportunityFilters';
import { OpportunityList } from '../components/recruitment/opportunities/OpportunityList';
import { OpportunityProgramFacts } from '../components/recruitment/opportunities/OpportunityProgramFacts';
import { Container } from '../components/shared/Container';
import {
  filterOpportunities,
  mockOpportunities,
  parseOpportunityFilter,
} from '../mocks/opportunities';
import type { OpportunityFilterId } from '../types/recruitment';

export function OpportunitiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Volunteer Opportunities — Steward Companion';
    return () => {
      document.title = 'Steward Companion — Recruitment Portal';
    };
  }, []);

  const activeFilter = parseOpportunityFilter(searchParams.get('category'));

  const filteredOpportunities = useMemo(
    () => filterOpportunities(mockOpportunities, activeFilter),
    [activeFilter],
  );

  // Guarantee expanded preview never retains an invalid slug when filtered or via browser history
  const activeExpandedSlug = useMemo(
    () =>
      expandedSlug && filteredOpportunities.some(role => role.slug === expandedSlug)
        ? expandedSlug
        : null,
    [expandedSlug, filteredOpportunities],
  );

  const handleSelectFilter = (nextFilter: OpportunityFilterId) => {
    if (nextFilter === activeFilter) return;

    const nextList = filterOpportunities(mockOpportunities, nextFilter);
    if (expandedSlug && !nextList.some(role => role.slug === expandedSlug)) {
      setExpandedSlug(null);
    }

    if (nextFilter === 'all') {
      setSearchParams({}, { preventScrollReset: true });
    } else {
      setSearchParams({ category: nextFilter }, { preventScrollReset: true });
    }
  };

  const handleTogglePreview = (slug: string) => {
    setExpandedSlug(current => (current === slug ? null : slug));
  };

  return (
    <>
      <OpportunitiesHero totalOpportunities={mockOpportunities.length} />
      <OpportunityProgramFacts />

      <section className="op-discovery" aria-labelledby="opportunity-discovery-heading">
        <Container>
          <OpportunityFilters
            allOpportunities={mockOpportunities}
            activeFilter={activeFilter}
            filteredCount={filteredOpportunities.length}
            onSelectFilter={handleSelectFilter}
          />

          <OpportunityList
            opportunities={filteredOpportunities}
            expandedSlug={activeExpandedSlug}
            onTogglePreview={handleTogglePreview}
          />
        </Container>
      </section>

      <ApplicantGuidance />
      <OpportunitiesCTA />
    </>
  );
}

