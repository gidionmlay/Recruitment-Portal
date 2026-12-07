import { communityPillars, programInfo } from '../../../data';
import { cx } from '../../../utils/cx';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';
import { SectionHeading } from '../../shared/SectionHeading';

export function CommunityPillars() {
  const { pillars } = programInfo;

  return (
    <section id="pillars" className="lp-pillars" aria-labelledby="pillars-heading">
      <Container>
        <div className="lp-pillars__header">
          <div className="lp-pillars__header-main">
            <SectionHeading
              eyebrow={pillars.eyebrow}
              heading={pillars.heading}
              headingId="pillars-heading"
              tone="dark"
            />
          </div>
          <p className="lp-intro lp-intro--dark lp-pillars__header-side">{pillars.intro}</p>
        </div>

        <ol className="lp-pillars__list">
          {communityPillars.map((pillar, index) => (
            <li key={pillar.id}>
              <Reveal delay={index * 0.06} className="lp-pillar">
                <span className="lp-pillar__index">{pillar.index}</span>
                <h3
                  className={cx(
                    'lp-pillar__title',
                    pillar.tone === 'primary' && 'lp-pillar__title--primary',
                    pillar.tone === 'accent' && 'lp-pillar__title--accent',
                    pillar.tone === 'energy' && 'lp-pillar__title--energy',
                  )}
                >
                  {pillar.title}
                </h3>
                <p className="lp-pillar__description">{pillar.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

