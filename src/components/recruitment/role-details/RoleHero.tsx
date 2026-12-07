import { ArrowUpRight, Calendar, Laptop, MapPin } from 'lucide-react';
import type { RefObject } from 'react';
import { Link } from 'react-router';
import { roleDetailsCopy } from '../../../data';
import { buildRoleApplicationHref } from '../../../mocks/opportunities';
import type { Opportunity } from '../../../types/recruitment';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';
import { RoleBreadcrumb } from './RoleBreadcrumb';

interface RoleHeroProps {
  role: Opportunity;
  backSearch?: string;
  heroActionRef: RefObject<HTMLDivElement | null>;
}

export function RoleHero({ role, backSearch = '', heroActionRef }: RoleHeroProps) {
  const { hero } = roleDetailsCopy;
  const applyHref = buildRoleApplicationHref(role);
  const isClosed = role.availabilityStatus === 'closed';

  return (
    <section className="rd-hero" aria-labelledby="role-hero-heading">
      <Container>
        <RoleBreadcrumb currentLabel={role.title} backSearch={backSearch} />

        <div className="rd-hero__grid">
          <Reveal immediate className="rd-hero__main">
            <div className="rd-hero__eyebrow-row">
              <p className="lp-eyebrow lp-eyebrow--tint">
                {String(role.displayOrder).padStart(2, '0')} · {role.categoryLabel}
              </p>
              {isClosed && (
                <span className="rd-status-pill rd-status-pill--closed">{hero.closedBadge}</span>
              )}
            </div>

            <h1 id="role-hero-heading" className="rd-hero__title">
              {role.title}
            </h1>
            <p className="rd-hero__tagline">{role.tagline}</p>

            <ul className="rd-hero__meta" aria-label="Key participation terms">
              <li>
                <MapPin aria-hidden="true" />
                <span>{role.location}</span>
              </li>
              <li>
                <Calendar aria-hidden="true" />
                <span>{role.durationLabel}</span>
              </li>
              <li>
                <Laptop aria-hidden="true" />
                <span>{role.arrangement}</span>
              </li>
              <li>
                <span>· {role.compensation}</span>
              </li>
            </ul>

            <div ref={heroActionRef} className="rd-hero__actions">
              {applyHref ? (
                <Link to={applyHref} className="lp-btn-dark">
                  <span>{hero.applyLabel}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ) : (
                <p className="rd-hero__closed-note" role="status">
                  {hero.closedNote}
                </p>
              )}
            </div>
          </Reveal>

          <Reveal immediate delay={0.08} className="rd-motif-wrap">
            <div className="rd-motif" aria-hidden="true">
              <div className="rd-motif__grid-v" />
              <div className="rd-motif__grid-h" />
              <div className="rd-motif__dot" />
              {role.category === 'marketing' && (
                <>
                  <div className="rd-motif__ring-a" />
                  <div className="rd-motif__ring-b" />
                </>
              )}
              {role.category === 'finance-research' && (
                <>
                  <div className="rd-motif__bar-1" />
                  <div className="rd-motif__bar-2" />
                  <div className="rd-motif__bar-3" />
                </>
              )}
              {role.category === 'creative-media' && (
                <>
                  <div className="rd-motif__frame" />
                  <div className="rd-motif__circle" />
                </>
              )}
            </div>
            <p className="rd-motif__caption">
              <span>Track 0{role.displayOrder}</span>
              <span>Learn · Explore · Build</span>
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

