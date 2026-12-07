import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { roleDetailsCopy } from '../../../data';
import type { Opportunity } from '../../../types/recruitment';
import { Container } from '../../shared/Container';
import { Button } from '../../ui/Button';
import { RelatedOpportunities } from './RelatedOpportunities';
import { RoleBreadcrumb } from './RoleBreadcrumb';

interface OpportunityNotFoundProps {
  variant?: 'not-found' | 'unavailable' | 'error';
  roleTitle?: string;
  opportunities?: readonly Opportunity[];
  backSearch?: string;
  onRetry?: () => void;
}

export function OpportunityNotFound({
  variant = 'not-found',
  roleTitle,
  opportunities = [],
  backSearch = '',
  onRetry,
}: OpportunityNotFoundProps) {
  const copy =
    variant === 'unavailable'
      ? roleDetailsCopy.unavailable
      : variant === 'error'
        ? roleDetailsCopy.error
        : roleDetailsCopy.notFound;

  return (
    <>
      <section className="rd-state-section" aria-labelledby="role-state-heading">
        <Container>
          <RoleBreadcrumb
            currentLabel={roleTitle ?? copy.eyebrow}
            backSearch={backSearch}
          />

          <div className="rd-state-box mt-10">
            <p className="lp-eyebrow">{copy.eyebrow}</p>
            <h1 id="role-state-heading" className="lp-heading">
              {copy.heading}
            </h1>
            <p className="lp-intro">{copy.description}</p>

            <div className="rd-state-actions">
              {variant === 'error' && onRetry && (
                <Button variant="primary" onClick={onRetry}>
                  {roleDetailsCopy.error.retryLabel}
                </Button>
              )}

              <Link
                to={{ pathname: '/opportunities', search: backSearch }}
                className="lp-nav__cta"
              >
                <ArrowLeft aria-hidden="true" />
                <span>{copy.backLabel}</span>
              </Link>

              {variant === 'not-found' && (
                <Link to="/" className="text-link">
                  {roleDetailsCopy.notFound.homeLabel}
                </Link>
              )}
            </div>
          </div>
        </Container>
      </section>

      {opportunities.length > 0 && (
        <RelatedOpportunities
          currentSlug=""
          opportunities={opportunities}
          backSearch={backSearch}
        />
      )}
    </>
  );
}

