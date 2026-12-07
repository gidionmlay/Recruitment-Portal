import { ArrowUpRight } from 'lucide-react';
import type { RefObject } from 'react';
import { Link } from 'react-router';
import { roleDetailsCopy } from '../../../data';
import { buildRoleApplicationHref } from '../../../mocks/opportunities';
import type { Opportunity } from '../../../types/recruitment';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';

interface RoleApplicationCTAProps {
  role: Opportunity;
  sectionRef: RefObject<HTMLElement | null>;
}

export function RoleApplicationCTA({ role, sectionRef }: RoleApplicationCTAProps) {
  const { finalCta } = roleDetailsCopy.sections;
  const applyHref = buildRoleApplicationHref(role);

  return (
    <section
      ref={sectionRef}
      className="op-cta"
      aria-labelledby="role-final-cta-heading"
    >
      <Container>
        <Reveal className="op-cta__inner">
          <div className="op-cta__main">
            <p className="lp-eyebrow lp-eyebrow--dark">{finalCta.eyebrow}</p>
            <h2 id="role-final-cta-heading" className="op-cta__heading">
              {finalCta.heading}
            </h2>
          </div>

          <div className="op-cta__side">
            <p className="op-cta__description">
              {finalCta.descriptionPrefix} {role.title}.
            </p>
            {applyHref ? (
              <Link to={applyHref} className="lp-cta__button">
                <span>{finalCta.applyLabel}</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ) : (
              <p className="op-cta__note" role="status">
                {finalCta.closedNote}
              </p>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

