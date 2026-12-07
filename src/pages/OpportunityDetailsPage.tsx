import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useParams } from 'react-router';
import { RecruitmentProcess } from '../components/recruitment/landing/RecruitmentProcess';
import { CandidateProfile } from '../components/recruitment/role-details/CandidateProfile';
import { MobileApplicationBar } from '../components/recruitment/role-details/MobileApplicationBar';
import { OpportunityNotFound } from '../components/recruitment/role-details/OpportunityNotFound';
import { OpportunitySummary } from '../components/recruitment/role-details/OpportunitySummary';
import { RelatedOpportunities } from '../components/recruitment/role-details/RelatedOpportunities';
import { RoleApplicationCTA } from '../components/recruitment/role-details/RoleApplicationCTA';
import { RoleContributions } from '../components/recruitment/role-details/RoleContributions';
import { RoleHero } from '../components/recruitment/role-details/RoleHero';
import { RoleLearningOutcomes } from '../components/recruitment/role-details/RoleLearningOutcomes';
import { RoleOverview } from '../components/recruitment/role-details/RoleOverview';
import { RoleResponsibilities } from '../components/recruitment/role-details/RoleResponsibilities';
import { Container } from '../components/shared/Container';
import { LoadingState } from '../components/ui/Feedback';
import { roleDetailsCopy, roleRecruitmentStages } from '../data';
import {
  isOpportunityAcceptingApplications,
  mockOpportunities,
} from '../mocks/opportunities';
import type { Opportunity, RecruitmentService } from '../types/recruitment';
import { cx } from '../utils/cx';

interface OpportunityDetailsPageProps {
  service?: RecruitmentService;
}

type ResolvedState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; role: Opportunity | undefined; all: Opportunity[] };

type AsyncSnapshot =
  | { key: string; status: 'error' }
  | { key: string; status: 'ready'; role: Opportunity | undefined; all: Opportunity[] };

export function OpportunityDetailsPage({ service }: OpportunityDetailsPageProps) {
  const { slug = '' } = useParams();
  const location = useLocation();
  const backSearch =
    (location.state as { fromOpportunitiesSearch?: string } | null)?.fromOpportunitiesSearch ?? '';

  const heroActionRef = useRef<HTMLDivElement>(null);
  const finalCtaRef = useRef<HTMLElement>(null);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);

  const requestKey = `${slug}:${reloadToken}`;
  const [asyncSnapshot, setAsyncSnapshot] = useState<AsyncSnapshot | null>(null);

  // Subscribe to async RecruitmentService resolution when injected
  useEffect(() => {
    if (!service) return;
    let cancelled = false;

    Promise.all([service.getOpportunity(slug), service.listOpportunities()])
      .then(([loadedRole, loadedAll]) => {
        if (cancelled) return;
        setAsyncSnapshot({
          key: requestKey,
          status: 'ready',
          role: loadedRole,
          all: loadedAll,
        });
      })
      .catch(() => {
        if (cancelled) return;
        setAsyncSnapshot({ key: requestKey, status: 'error' });
      });

    return () => {
      cancelled = true;
    };
  }, [service, slug, requestKey]);

  const resolvedState: ResolvedState = useMemo(() => {
    if (!service) {
      return {
        status: 'ready',
        role: mockOpportunities.find(item => item.slug === slug),
        all: mockOpportunities,
      };
    }
    if (!asyncSnapshot || asyncSnapshot.key !== requestKey) {
      return { status: 'loading' };
    }
    if (asyncSnapshot.status === 'error') {
      return { status: 'error' };
    }
    return {
      status: 'ready',
      role: asyncSnapshot.role,
      all: asyncSnapshot.all,
    };
  }, [service, asyncSnapshot, requestKey, slug]);

  // Scroll to top when navigating across dynamic role slugs
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [slug]);

  // Document title sync
  useEffect(() => {
    if (resolvedState.status === 'ready' && resolvedState.role) {
      document.title = `${resolvedState.role.title} — Steward Companion`;
    } else if (resolvedState.status === 'ready') {
      document.title = 'Opportunity Not Found — Steward Companion';
    }
    return () => {
      document.title = 'Steward Companion — Recruitment Portal';
    };
  }, [resolvedState]);

  const activeRole =
    resolvedState.status === 'ready' &&
    resolvedState.role &&
    resolvedState.role.availabilityStatus !== 'unavailable'
      ? resolvedState.role
      : undefined;

  const canApply = Boolean(activeRole && isOpportunityAcceptingApplications(activeRole));

  const evaluateMobileBarVisibility = useCallback(() => {
    if (!canApply || window.innerWidth >= 1024) {
      setShowMobileBar(false);
      return;
    }

    const heroEl = heroActionRef.current;
    const finalEl = finalCtaRef.current;
    if (!heroEl || !finalEl) {
      setShowMobileBar(false);
      return;
    }

    const heroRect = heroEl.getBoundingClientRect();
    const finalRect = finalEl.getBoundingClientRect();
    const heroScrolledPast = heroRect.bottom < 64;
    const finalInViewport = finalRect.top < window.innerHeight && finalRect.bottom > 0;

    setShowMobileBar(heroScrolledPast && !finalInViewport);
  }, [canApply]);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(evaluateMobileBarVisibility);

    const heroEl = heroActionRef.current;
    const finalEl = finalCtaRef.current;

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(() => evaluateMobileBarVisibility(), {
            threshold: [0, 0.05, 1],
          })
        : null;

    if (observer && heroEl) observer.observe(heroEl);
    if (observer && finalEl) observer.observe(finalEl);

    window.addEventListener('scroll', evaluateMobileBarVisibility, { passive: true });
    window.addEventListener('resize', evaluateMobileBarVisibility, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
      window.removeEventListener('scroll', evaluateMobileBarVisibility);
      window.removeEventListener('resize', evaluateMobileBarVisibility);
    };
  }, [evaluateMobileBarVisibility, slug]);

  if (resolvedState.status === 'loading') {
    return (
      <div className="rd-state-section">
        <Container>
          <LoadingState label="Loading volunteer opportunity details…" />
        </Container>
      </div>
    );
  }

  if (resolvedState.status === 'error') {
    return (
      <OpportunityNotFound
        variant="error"
        backSearch={backSearch}
        onRetry={() => setReloadToken(token => token + 1)}
      />
    );
  }

  const { role, all } = resolvedState;

  if (!role) {
    return (
      <OpportunityNotFound
        variant="not-found"
        opportunities={all}
        backSearch={backSearch}
      />
    );
  }

  if (role.availabilityStatus === 'unavailable') {
    return (
      <OpportunityNotFound
        variant="unavailable"
        roleTitle={role.title}
        opportunities={all.filter(item => item.slug !== role.slug)}
        backSearch={backSearch}
      />
    );
  }

  const { process } = roleDetailsCopy.sections;

  return (
    <div className={cx('rd-page', canApply && 'rd-page--has-mobile-cta')}>
      <RoleHero role={role} backSearch={backSearch} heroActionRef={heroActionRef} />

      <div className="rd-body">
        <Container>
          <div className="rd-body__grid">
            <div className="rd-main">
              <RoleOverview role={role} />
              <RoleResponsibilities role={role} />
              <CandidateProfile role={role} />
              <RoleContributions role={role} />
              <RoleLearningOutcomes role={role} />
              <RecruitmentProcess
                eyebrow={process.eyebrow}
                heading={process.heading}
                intro={process.intro}
                stages={roleRecruitmentStages}
                sectionId="role-recruitment-process"
                headingId="role-process-heading"
                embedded
              />
            </div>

            <div className="rd-sidebar">
              <div className="rd-sidebar__sticky">
                <OpportunitySummary role={role} />
              </div>
            </div>
          </div>
        </Container>
      </div>

      <RelatedOpportunities
        currentSlug={role.slug}
        opportunities={all}
        backSearch={backSearch}
      />

      <RoleApplicationCTA role={role} sectionRef={finalCtaRef} />

      <MobileApplicationBar role={role} isVisible={canApply && showMobileBar} />
    </div>
  );
}
