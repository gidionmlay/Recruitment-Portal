import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { programInfo } from '../../../data';
import { mockOpportunities } from '../../../mocks/opportunities';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';
import { SectionHeading } from '../../shared/SectionHeading';

export function VolunteerOpportunities() {
  const { opportunities } = programInfo;

  return (
    <section
      id="opportunities"
      className="lp-opportunities"
      aria-labelledby="opportunities-heading"
    >
      <Container>
        <div className="lp-opportunities__header">
          <div className="lp-opportunities__header-main">
            <SectionHeading
              eyebrow={opportunities.eyebrow}
              heading={opportunities.heading}
              headingId="opportunities-heading"
            />
          </div>
          <p className="lp-intro lp-opportunities__header-side">{opportunities.intro}</p>
        </div>

        <Reveal>
          <ol className="lp-opportunities__list">
            {mockOpportunities.map((role, index) => (
              <li key={role.id}>
                <Link to={`/opportunities/${role.slug}`} className="lp-opp-row">
                  <span className="lp-opp-row__index">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="lp-opp-row__main">
                    <span className="lp-opp-row__title">{role.title}</span>
                    <span className="lp-opp-row__summary">{role.summary}</span>
                    <span className="lp-opp-row__meta">
                      <span>Volunteer</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.arrangement}</span>
                    </span>
                  </span>

                  <ArrowUpRight className="lp-opp-row__arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}

