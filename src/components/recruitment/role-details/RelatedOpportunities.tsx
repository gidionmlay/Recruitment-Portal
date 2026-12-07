import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { roleDetailsCopy } from '../../../data';
import { isOpportunityAcceptingApplications } from '../../../mocks/opportunities';
import type { Opportunity } from '../../../types/recruitment';
import { Container } from '../../shared/Container';
import { SectionHeading } from '../../shared/SectionHeading';
import { OpportunityListItem } from '../opportunities/OpportunityListItem';

interface RelatedOpportunitiesProps {
  currentSlug: string;
  opportunities: readonly Opportunity[];
  backSearch?: string;
}

export function RelatedOpportunities({
  currentSlug,
  opportunities,
  backSearch = '',
}: RelatedOpportunitiesProps) {
  const { related } = roleDetailsCopy.sections;
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const relatedRoles = opportunities
    .filter(item => item.slug !== currentSlug && isOpportunityAcceptingApplications(item))
    .sort((a, b) => a.displayOrder - b.displayOrder);

  if (relatedRoles.length === 0) return null;

  return (
    <section className="rd-related" aria-labelledby="related-opportunities-heading">
      <Container>
        <div className="rd-related__header">
          <SectionHeading
            eyebrow={related.eyebrow}
            heading={related.heading}
            headingId="related-opportunities-heading"
          />

          <Link
            to={{ pathname: '/opportunities', search: backSearch }}
            className="rd-related__back"
          >
            <span>{related.allLinkLabel}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <ol className="op-list" aria-label="Related volunteer opportunities">
          {relatedRoles.map(item => (
            <OpportunityListItem
              key={item.id}
              role={item}
              isExpanded={expandedSlug === item.slug}
              onTogglePreview={slug =>
                setExpandedSlug(current => (current === slug ? null : slug))
              }
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}

